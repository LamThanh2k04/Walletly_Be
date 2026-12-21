import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import Redis from "ioredis";


@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
    private readonly logger = new Logger(RedisService.name)
    private readonly redis: Redis

    constructor(private readonly configService: ConfigService) {
        this.redis = new Redis({
            host: this.configService.get('REDIS_HOST', 'localhost'),
            port: this.configService.get('REDIS_PORT', 6379),
            maxRetriesPerRequest: 1
        })
        this.redis.on('error', (error) => {
            this.logger.error(`Redis: Kết nối thất bại: ${error.message}`)
        })
    }

    async onModuleInit() {
        await this.redis.ping()
        this.logger.log('Redis: Kết nối thành công')
    }

    async onModuleDestroy() {
        await this.redis.quit()
        this.logger.log('Redis: Ngắt kết nối thành công')
    }

    async get(key: string) {
        const value = await this.redis.get(key)
        return value ? JSON.parse(value) : null
    }

    async set(key: string, value: object, ttl?: number) {
        if (ttl) {
            return await this.redis.set(key, JSON.stringify(value), 'EX', ttl)
        }
        return await this.redis.set(key, JSON.stringify(value))
    }

  
    async delKeysByPattern(pattern: string) {
        let cursor = '0' 
        let deletedCount = 0 

        do { 
            const [nextCursor, keys] = await this.redis.scan(
                cursor, 
                'MATCH', 
                pattern, 
                'COUNT', 
                100
            )
           
            cursor = nextCursor
       
            for (let i = 0; i < keys.length; i += 100) {
                const batch = keys.slice(i, i + 100)
                deletedCount += await this.redis.unlink(...batch)
            }
        } while (cursor !== '0') 

        return deletedCount
    }
    async deleteKey(key: string) {
        return await this.redis.del(key)
    }

}