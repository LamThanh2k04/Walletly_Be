import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { envConfig } from './config/env.config';
import { CloudinaryModule } from './infrastructure/cloudinary/cloudinary.module';
import { RedisModule } from './infrastructure/redis.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';

@Module({
  imports: [envConfig, DatabaseModule, CloudinaryModule, AuthModule, UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
