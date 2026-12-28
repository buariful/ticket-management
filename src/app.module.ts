import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { AuthenticationGuard } from './auth/guards/authentication.guard.js';
import { AuthorizationGuard } from './auth/guards/authorization.guard.js';

@Module({
  imports: [
     ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule, AuthModule],
  controllers: [AppController],
  providers: [
    AppService,
    {provide: APP_GUARD, useClass: AuthenticationGuard},
    {provide: APP_GUARD, useClass: AuthorizationGuard},
  ],
})
export class AppModule {}
