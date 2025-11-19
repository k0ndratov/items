import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Request, Response, NextFunction } from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Add response time header
  app.use((_req: Request, res: Response, next: NextFunction) => {
    const start = process.hrtime();
    const originalSend = res.send.bind(res) as typeof res.send;
    res.send = function (body) {
      const diff = process.hrtime(start);
      const time = (diff[0] * 1e3 + diff[1] / 1e6).toFixed(2);
      res.setHeader('X-Response-Time', time);
      return originalSend(body);
    } as typeof res.send;
    next();
  });

  app.enableCors({
    origin: true,
    credentials: true,
    exposedHeaders: ['X-Response-Time'],
  });
  await app.listen(3000);
}
void bootstrap();
