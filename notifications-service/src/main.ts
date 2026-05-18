import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { AppModule } from './app.module';

function loadEnv() {
  const overridePath = process.env.NOTIFY_ENV_PATH;
  if (overridePath) {
    dotenv.config({ path: overridePath });
    return;
  }

  const sharedEnvPath = path.resolve(process.cwd(), '..', 'server', '.env');
  if (fs.existsSync(sharedEnvPath)) {
    dotenv.config({ path: sharedEnvPath });
    return;
  }

  dotenv.config();
}

async function bootstrap() {
  loadEnv();
  const app = await NestFactory.create(AppModule);
  const port = parseInt(process.env.NOTIFICATION_PORT || '8090', 10);
  await app.listen(port);
  Logger.log(`Notification service listening on port ${port}`);
}

bootstrap();
