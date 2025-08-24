import {
  S3Client,
  CreateBucketCommand,
  PutObjectCommand,
} from '@aws-sdk/client-s3';
import fs from 'fs';
import path from 'path';

// Read values from environment variables
const BUCKET_NAME = process.env.S3_BUCKET_NAME!;
const S3_ENDPOINT = process.env.S3_ENDPOINT!;
const AWS_ACCESS_KEY_ID = process.env.AWS_ACCESS_KEY_ID!;
const AWS_SECRET_ACCESS_KEY = process.env.AWS_SECRET_ACCESS_KEY!;

// LocalStack S3 client
const s3 = new S3Client({
  region: process.env.AWS_REGION || 'us-east-1',
  endpoint: S3_ENDPOINT,
  credentials: {
    accessKeyId: AWS_ACCESS_KEY_ID,
    secretAccessKey: AWS_SECRET_ACCESS_KEY,
  },
  forcePathStyle: true,
});

export async function seedBucket() {
  // Create bucket
  try {
    await s3.send(new CreateBucketCommand({ Bucket: BUCKET_NAME }));
    console.log(`Bucket ${BUCKET_NAME} created`);
  } catch (err: any) {
    if (err.name === 'BucketAlreadyOwnedByYou') {
      console.log('Bucket already exists, skipping creation');
    } else {
      throw err;
    }
  }

  // Upload file
  const filePath = './sample-test-cases/sum-of-two-numbers.txt';
  console.log(path.join(__dirname, filePath));
  const fileContent = fs.readFileSync(path.join(__dirname, filePath));

  await s3.send(
    new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: 'sum-of-two-numbers.txt',
      Body: fileContent,
    }),
  );

  console.log('File uploaded successfully');
}
