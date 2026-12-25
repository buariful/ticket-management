import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { HttpExceptionFilter } from './common/filters/http-exception.filter.js';
import { ResponseInterceptor } from './common/interceptors/response.interceptor.js';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
  .setTitle("Task-management")
  .setDescription("A sample description")
  .setVersion('0.1')
  .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document);

  app.setGlobalPrefix("api")

  app.useGlobalPipes(new ValidationPipe({
    whitelist:true,
    transform:true,
  }))

  app.useGlobalFilters(new HttpExceptionFilter)
  app.useGlobalInterceptors(new ResponseInterceptor)

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
