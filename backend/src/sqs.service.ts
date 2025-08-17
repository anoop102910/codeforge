import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SQSClient, SendMessageCommand } from '@aws-sdk/client-sqs';

@Injectable()
export class SqsService {
  private readonly sqs: SQSClient;
  private readonly queueUrl: string;

  constructor(private configService: ConfigService) {
    const region = this.configService.get<string>('AWS_REGION');
    const accessKeyId = this.configService.get<string>('AWS_ACCESS_KEY_ID');
    const secretAccessKey = this.configService.get<string>(
      'AWS_SECRET_ACCESS_KEY',
    );
    const queueUrl = this.configService.get<string>('SQS_QUEUE_URL');

    if (!region || !accessKeyId || !secretAccessKey || !queueUrl) {
      throw new Error(
        'AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, and SQS_QUEUE_URL must all be defined',
      );
    }

    this.sqs = new SQSClient({
      region,
      endpoint: queueUrl,
      credentials: { accessKeyId, secretAccessKey },
    });

    this.queueUrl = queueUrl;
  }

  async sendMessage(message: string | object) {
    const body =
      typeof message === 'string' ? message : JSON.stringify(message);
    const command = new SendMessageCommand({
      QueueUrl: this.queueUrl,
      MessageBody: body,
    });

    try {
      const response = await this.sqs.send(command);
      return response;
    } catch (error) {
      console.error('Error sending message to SQS:', error);
      throw error;
    }
  }
}
