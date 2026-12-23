import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Put, UseInterceptors, UploadedFile } from '@nestjs/common';

import { UpdateUserDto } from './dto/updateUser.dto';
import { UsersService } from './users.service';
import { JwtAuthGuard } from 'src/common/guards/jwtAuth.guard';
import { CurrentUser } from 'src/common/decorators/currentUser.decorators';
import { successResponse } from 'src/common/helpers/response.helpers';
import { FileInterceptor } from '@nestjs/platform-express';
import { ImageFileValidation } from 'src/common/pipes/imageFileValidation.pipe';
import { UploadedFileType } from 'src/common/types/uploadedFile.type';
import { UpdatePasswordUserDto } from './dto/updatePasswordUser.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getInfoUser(
    @CurrentUser('id') userId: number
  ) {
    const data = await this.usersService.getInfoUser(userId);
    return successResponse(data, 'Lấy thông tin người dùng thành công', 200)
  }

  @Patch('me')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('avatar'))
  async updateUser(
    @CurrentUser('id') userId: number,
    @Body() updateUserDto: UpdateUserDto,
    @UploadedFile(
      new ImageFileValidation({
        maxSize: 5 * 1024 * 1024,
        allowedTypes: ['image/jpeg', 'image/png', 'image/jpg', 'image/webp']
      })
    ) file?: UploadedFileType
  ) {
    await this.usersService.updateUser(userId, updateUserDto, file);
    return successResponse({}, 'Cập nhật thông tin người dùng thành công', 200)
  }

  @Patch('me/password')
  @UseGuards(JwtAuthGuard)
  async updatePasswordUser(
    @CurrentUser('id') userId: number,
    @Body() updatePasswordUserDto: UpdatePasswordUserDto
  ) {
    await this.usersService.updatePasswordUser(userId, updatePasswordUserDto)
    return successResponse({}, 'Cập nhật mật khẩu người dùng thành công', 200)
  }


}
