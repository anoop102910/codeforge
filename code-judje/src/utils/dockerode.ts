import type Dockerode from 'dockerode';

export async function imageExists(dockerRode: Dockerode, imageName: string): Promise<boolean> {
  try {
    const image = dockerRode.getImage(imageName);
    await image.inspect();
    return true;
  } catch (error) {
    console.error('Error checking image existence:', error);
    return false;
  }
}

export async function buildImage(dockerode: Dockerode, path: string, imageName: string) {
  return new Promise((resolve, reject) => {
    dockerode.buildImage(
      {
        context: path,
        src: ['Dockerfile'],
      },
      { t: imageName },
      (err, response) => {
        if (err) {
          return reject(err);
        }
        response?.on('data', (chunk) => {
          try {
            const data = chunk.toString().trim();
            if (!data) return;

            try {
              const parsedData = JSON.parse(data);
              if (parsedData.stream) {
                process.stdout.write(parsedData.stream);
              } else if (parsedData.error) {
                process.stderr.write(`Docker build error: ${parsedData.error}\n`);
              }
            } catch (jsonError) {
              process.stdout.write(`${data}\n`);
            }
          } catch (error) {
            console.error('Error processing build output:', error);
          }
        });
        response?.on('end', () => {
          resolve(true);
        });
        response?.on('error', (error) => {
          reject(error);
        });
      }
    );
  });
}
