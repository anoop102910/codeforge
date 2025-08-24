import { seedDb } from './seed-db';
import { seedBucket } from './seed-s3';
import dotenv from 'dotenv';
import { seedQueues } from './seed-sqs';
dotenv.config();

async function seed() {
  try {
    // await seedDb();
    await seedBucket();
    await seedQueues();
  } catch (error) {
    console.log(error);
  }
}

seed();
