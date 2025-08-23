import * as child_process from 'child_process';

export class Docker {
  async createContainer({
    id,
    image,
    vpath,
    cmds,
  }: {
    id: string;
    image: string;
    vpath: string;
    cmds: string[];
  }) {
    return new Promise((res, rej) => {
      const container = child_process.spawn('docker', [
        'run',
        '-d',
        '-v',
        vpath,
        '--name',
        id,
        image,
        'sleep',
        'infinity',
        ...cmds,
      ]);

      container.stdout.on('data', (data) => {
        const containerId = data.toString().trim();
        res(containerId);
      });

      container.stderr.on('data', (data) => {
        console.error(`Docker stderr: ${data}`);
      });

      container.on('error', (err) => {
        rej(err);
      });

      container.on('close', (code) => {
        //   code 0 means success
        if (code !== 0) {
          rej(new Error(`Docker container creation failed with code ${code}`));
        }
      });
    });
  }
}
