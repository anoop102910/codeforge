import child_process from 'child_process';
import { ExecutionError, TimeLimitExceeded } from '../utils/error.js';
import { DockerPool } from './dockerpool.js';
import { getCommand } from '../utils/command.js';
import Dockerode from 'dockerode';

export const supportedLangs = ['python', 'js', 'cpp', 'java'];

interface TestCase {
  input: string;
  output: string;
}

interface CodeResponse {
  c: number;
  w: number;
}

export class RunCodeService {
  dockerpool;
  dockerode;
  constructor(dockerpool: DockerPool) {
    console.log('RunCodeService registered');
    this.dockerpool = dockerpool;
    this.dockerode = new Dockerode();
  }

  private result(data: string, testCases: TestCase[]) {
    const exp_outputs = data
      .trim()
      .split('\n')
      .filter((output) => output.length > 0);
    console.log(exp_outputs);
    if (exp_outputs.length != testCases.length) {
      return { c: 0, w: testCases.length };
    }

    let c = 0,
      w = 0;
    exp_outputs.forEach((exp_output, index) => {
      if (exp_output.trim() != testCases[index]?.output.trim()) {
        w++;
      } else {
        c++;
      }
    });
    return { c, w };
  }

  async execCode(testCases: TestCase[], fileName: string, lang: string): Promise<CodeResponse> {
    new Promise((resolve, reject) => {
      const containerId = this.dockerpool.getContainerId(lang);
      if (!containerId) return;

      const command = ['exec', '-i', containerId, ...getCommand(fileName)[lang]];
      console.log(command);

      const child = child_process.spawn('docker', command);

      let fullOutput = '';

      child.stdout.on('data', (chunk) => {
        fullOutput += chunk.toString('utf-8');
      });

      child.stderr.on('data', (data) => {
        console.log('Code Execution error: ', data.toString('utf-8'));
        reject(new ExecutionError(data.toString('utf-8')));
      });

      child.on('exit', (code, signal) => {
        if (signal == 'SIGTERM') return reject(new TimeLimitExceeded('TIME LIMIT EXCEEDED'));
        /* if (code !== 0) {
          return reject(new ExecutionError(stderrData || "Unknown Execution Error"));
        } */

        this.dockerpool.releaseDockerContainer({ lang, containerId });
        resolve(this.result(fullOutput, testCases));
      });

      child.stdin.write(`${testCases.length}\n`);

      const combinedInputs = testCases.map((testCase) => testCase.input).join('');
      child.stdin.write(combinedInputs);

      child.stdin.end();
    });
  }
}
