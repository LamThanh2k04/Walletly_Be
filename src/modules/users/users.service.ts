import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { UpdateUserDto } from './dto/updateUser.dto';
import { PrismaService } from 'src/database/prisma.service';
import { CloudinaryService } from 'src/infrastructure/cloudinary/cloudinary.service';
import { UploadedFileType } from 'src/common/types/uploadedFile.type';
import { Prisma } from '@prisma/client';
import { UpdatePasswordUserDto } from './dto/updatePasswordUser.dto';
import * as bcrypt from 'bcrypt'
import { ConfigService } from '@nestjs/config';
@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cloudinary: CloudinaryService,
    private readonly configService: ConfigService
  ) { }
  async getInfoUser(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: {
        id: userId
      }
    })

    if (!user) {
      throw new NotFoundException('Người dùng không tồn tại')
    }
    return user
  }
  async updateUser(userId: number, updateUserDto: UpdateUserDto, file?: UploadedFileType) {
    const { name, phone, gender } = updateUserDto
    const updatedData: Prisma.UserUpdateInput = {
      ...updateUserDto
    }
    if (name) {
      updatedData.name = name
    }
    if (phone) {
      updatedData.phone = phone
    }
    if (gender) {
      updatedData.gender = gender
    }
    if (file) {
      const uploaded = await this.cloudinary.uploadImage(file, 'avatars', 'image')
      updatedData.avatar = uploaded.secure_url
    }

    await this.prisma.$transaction(async (prisma) => {
      const user = await prisma.user.findUnique({
        where: {
          id: userId
        }
      })
      if (!user) {
        throw new NotFoundException('Người dùng không tồn tại')
      }
      await prisma.user.update({
        where: {
          id: user.id
        },
        data: updatedData
      })
    })
  }

  async updatePasswordUser(userId: number, UpdatePasswordUserDto: UpdatePasswordUserDto) {
    const { oldPassword, newPassword, confirmPassword } = UpdatePasswordUserDto

    if (newPassword !== confirmPassword) {
      throw new BadRequestException('Mật khẩu mới không giống mật khẩu xác nhận')
    }
    await this.prisma.$transaction(async (prisma) => {
      const user = await prisma.user.findUnique({
        where: {
          id: userId
        }
      })
      if (!user) {
        throw new NotFoundException('Người dùng không tồn tại')
      }
      const isMatch = await bcrypt.compare(oldPassword, user.password)
      if (!isMatch) {
        throw new BadRequestException("Mật khẩu cũ không đúng");
      }
      const hashedPassword = await bcrypt.hash(newPassword, Number(this.configService.get('BCRYPT_SALT_ROUND', 10)))

      await prisma.user.update({
        where: {
          id: userId
        },
        data: {
          password: hashedPassword
        }
      })
    })
  }
}
