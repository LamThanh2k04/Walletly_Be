import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt'
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly jwt: JwtService,
        private readonly configService: ConfigService
    ) { }

    async register(registerDto: RegisterDto) {
        const { name, email, password } = registerDto

        const existingEmail = await this.prisma.user.findUnique({
            where: {
                email
            }
        })
        if (existingEmail) {
            throw new ConflictException('Email đã tồn tại')
        }
        const hashedPassword = await bcrypt.hash(password, Number(this.configService.get('BCRYPT_SALT_ROUND', 10)))
        const user = await this.prisma.user.create({
            data: {
                ...registerDto,
                password: hashedPassword
            }
        })
        return user

    }
    async login(loginDto: LoginDto) {
        const { email, password } = loginDto

        const user = await this.prisma.user.findUnique({
            where: {
                email
            }
        })
        if (!user) {
            throw new UnauthorizedException('Email hoặc mật khẩu không đúng')
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            throw new UnauthorizedException('Email hoặc mật khẩu không đúng')
        }

        const payload = {
            sub: user.id
        }
        const { password: _, ...safeUser } = user
        const accessToken = await this.jwt.signAsync(payload)
        return {
            accessToken,
            safeUser
        }
    }
}
