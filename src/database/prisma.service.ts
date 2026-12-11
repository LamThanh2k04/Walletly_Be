import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client'

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
    private readonly logger = new Logger(PrismaService.name);

    async onModuleInit() {
        try {
            await this.$connect();
            this.logger.log('Prisma: Đã kết nối thành công')
        } catch (error) {
            this.logger.error('Prisma: Kết nối thất bại', error)
        }
    }
    async onModuleDestroy() {
        try {
            await this.$disconnect();
            this.logger.log('Prisma: Đã ngắt kết nối thành công')
        } catch (error) {
            this.logger.error('Prisma: Ngắt kết nối thất bại', error)
        }
    }
}
