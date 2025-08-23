import * as child_process from 'child_process';
import { randomUUID } from 'crypto';
import { dockerImage } from '../contants';
import Dockerode from 'dockerode';
import { buildImage, imageExists } from '../utils/dockerode';

interface LanguageWorkerPoolConfig {
  lang: string;
  workers: number;
}

export class DockerPool {
  private static instance: DockerPool;
  private dockerode!: Dockerode;
  private containerIdsForLang: Record<string, string[]> = {
    python: [],
    js: [],
    cpp: [],
    java: [],
  };

  constructor() {
    this.dockerode = new Dockerode({ host: '127.0.0.1', port: 2375 });
  }

  // static getInstance(): DockerPool {
  //   if (!DockerPool.instance) {
  //     DockerPool.instance = new DockerPool();
  //   }
  //   return DockerPool.instance;
  // }

  async initializeDockerPool(args: LanguageWorkerPoolConfig[]): Promise<void> {
    await this.createDockerPool(args);
    DockerPool.instance = this;
    console.log('Dockerpool initialized');
  }

  private async createDockerPool(args: LanguageWorkerPoolConfig[]): Promise<void> {
    console.log('creating docker pool');
    args.map(async ({ lang, workers }) => {
      // check if images exsits for this coding lang if not then build one
      if (!(await imageExists(this.dockerode, dockerImage[lang]))) {
        console.log(`Image ${dockerImage[lang]} does not exist`);
        const dockerFilePath = `${process.cwd()}/src/docker_images/${lang}`;

        await buildImage(this.dockerode, dockerFilePath, dockerImage[lang]);

        console.log(`Image ${dockerImage[lang]} built successfully`);
      } else {
        console.log(`Image ${dockerImage[lang]} already exists`);
      }

      for (let i = 0; i < workers; i++) {
        const id = randomUUID();
        const container = await this.dockerode.createContainer({
          Image: dockerImage[lang],
          name: id,
          Tty: true,
          Cmd: ['sleep', 'infinity'],
          HostConfig: {
            Binds: [`${process.cwd()}/codes/:/app/codes/`],
          },
        });

        this.containerIdsForLang[lang].push(container.id);

        await container.start();
        console.log('Container started for image', dockerImage[lang], 'having id', id);
      }
    });
  }

  getContainerId(lang: string) {
    return this.containerIdsForLang[lang].length > 0 ? this.containerIdsForLang[lang].pop() : null;
  }

  async releaseDockerContainer({ lang, containerId }: { lang: string; containerId: string }) {
    const container = this.dockerode.getContainer(containerId);
    try {
      await container.inspect();
      this.containerIdsForLang[lang].push(containerId);
      console.log('Container released for image', dockerImage[lang], 'having id', containerId);
    } catch (error) {
      console.error('Container not found:', error);
      return;
    }
  }

  async removeAllContainers() {
    Object.values(this.containerIdsForLang)
      .flat()
      .map((containerId: string) => {
        this.dockerode.getContainer(containerId).remove({ force: true });
      });
  }
}
