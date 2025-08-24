import {
  SQSClient,
  CreateQueueCommand,
  ListQueuesCommand,
} from '@aws-sdk/client-sqs';

// Read from environment variables
const SQS_QUEUE_NAME = process.env.SQS_QUEUE_NAME || 'test';
const SQS_ENDPOINT = process.env.SQS_ENDPOINT || 'http://localhost:4566';
const AWS_ACCESS_KEY_ID = process.env.AWS_ACCESS_KEY_ID!;
const AWS_SECRET_ACCESS_KEY = process.env.AWS_SECRET_ACCESS_KEY!;
const QUEUE_URL = process.env.SQS_QUEUE_URL!;

// LocalStack SQS client

// async function listQueues() {
//   const result = await sqs.send(new ListQueuesCommand({}));
//   console.log(result.QueueUrls);
// }

export async function seedQueues() {
  try {
    console.log('first');
    console.log(QUEUE_URL);
    const sqs = new SQSClient({
      region: process.env.AWS_REGION || 'us-east-1',
      endpoint: QUEUE_URL,
      credentials: {
        accessKeyId: AWS_ACCESS_KEY_ID,
        secretAccessKey: AWS_SECRET_ACCESS_KEY,
      },
    });
    console.log('se`cond');

    await sqs.send(
      new CreateQueueCommand({
        QueueName: SQS_QUEUE_NAME,
        Attributes: {
          VisibilityTimeout: '10', // seconds
          DelaySeconds: '0',
          ReceiveMessageWaitTimeSeconds: '0',
          FifoQueue: 'false',
        },
      }),
    );
    console.log('third');
    console.log(`Queue "${SQS_QUEUE_NAME}" created successfully`);
  } catch (err: any) {
    console.log('fourth');
    if (err.name === 'QueueNameExists') {
      console.log(`Queue "${SQS_QUEUE_NAME}" already exists, skipping`);
    } else {
      throw err;
    }
  }
}
