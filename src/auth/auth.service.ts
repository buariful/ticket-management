import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { registerDto } from './dto/register.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import * as bcrypt from "bcrypt";
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { loginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly config: ConfigService,
        private readonly jwt: JwtService
    ){};

    async register(payload:registerDto){
        const {email, password} = payload;
        
        //duplicate check
        const isUserExist = await this.prisma.user.findUnique({where: {email}});
        if(isUserExist) throw new ConflictException("User already exists");
        
        // create user.
        const passwordHash = await bcrypt.hashSync(password,  this.config.get<number>('SALT_ROUNDS', 10))
        const newUser = await this.prisma.user.create({
            data:{...payload, password: passwordHash}, 
            omit:{password: true}
        });

        // generate token.
        const token = await this.jwt.signAsync({
            sub: newUser.id,
            email
        })

       return {
        id: newUser?.id,
        token
       };
    }

    async login(payload: loginDto){
        const user = await this.prisma.user.findUnique({
            where:{
                email: payload.email
            }
        });
        if(!user) throw new NotFoundException("User not found");

        const isPasswordValid = await bcrypt.compare(payload.password, user.password);
        if(!isPasswordValid) throw new BadRequestException("Email or password doesn't match");

        const token = await this.jwt.signAsync({
            sub: user.id,
            email: user.email,
        });

        return {
            userId: user.id,
            token
        }
    }
}
