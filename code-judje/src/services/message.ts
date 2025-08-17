import { ReceiveMessageCommand, DeleteMessageCommand } from '@aws-sdk/client-sqs';
import { sqsClient } from '../config/sqs.js';

const queueUrl = 'http://local-sqs:9324/queue/test';

export class MessageService {
  private limit!: number;
  private timeout!: number;

  constructor() {
    console.log('MessageService registered');
  }

  initialize({ limit, timeout }: { limit: number; timeout: number }) {
    this.limit = limit;
    this.timeout = timeout;
  }

  async receiveMessages() {
    const params = {
      QueueUrl: queueUrl,
      MaxNumberOfMessages: this.limit,
      WaitTimeSeconds: this.timeout,
    };

    try {
      const data = await sqsClient.send(new ReceiveMessageCommand(params));
      return data?.Messages;
    } catch (err) {
      console.error('Receive Error:', err);
      throw err;
    }
  }

  async deleteMessage(receiptHandle: string) {
    const params = {
      QueueUrl: queueUrl,
      ReceiptHandle: receiptHandle,
    };

    try {
      await sqsClient.send(new DeleteMessageCommand(params));
      console.log('Message Deleted!');
    } catch (err) {
      console.error('Delete Error:', err);
    }
  }
}
