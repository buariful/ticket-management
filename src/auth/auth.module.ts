import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import {ConfigService, ConfigModule} from "@nestjs/config";
import {JwtModule} from "@nestjs/jwt"

@Module({
     imports:[
    JwtModule.registerAsync({
      imports:[ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService)=>({
        secret: config.getOrThrow<string>("JWT_SECRET"),
        signOptions: {expiresIn: "15min"}
      })
    })
  ],

  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule {
    
}
