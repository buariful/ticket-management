import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

@Injectable()
export class PrismaService 
    extends PrismaClient
    implements OnModuleInit, OnModuleDestroy
{
    constructor (){
        const adapter = new PrismaPg({
            connectionString: process.env.DATABASE_URL! || "postgresql://postgres:postgres@localhost:5432/task-management?schema=public",
        })
        super({adapter})
    
    }

    async onModuleInit() {
        await this.$connect()
    }

    async onModuleDestroy() {
    await this.$disconnect();
  }
}
