import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { registerDto } from './dto/register.dto.js';
import { AuthService } from './auth.service.js';
import { loginDto } from './dto/login.dto.js';
import { ResponseMessage } from '../common/response/response.interceptor.js';

@Controller('auth')
export class AuthController {
constructor(
    private readonly authservice: AuthService
){}


@Post("/register")
register(@Body() payload:registerDto){
    return this.authservice.register(payload);
}


@Post("/login")
@HttpCode(HttpStatus.OK)
@ResponseMessage("Login successfully")
login(@Body() payload: loginDto){
    return this.authservice.login(payload);
}

}
