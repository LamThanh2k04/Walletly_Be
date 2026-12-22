import { Injectable, NotFoundException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { JwtPayLoad } from "src/common/types/jwtPayLoad.type";
import { PrismaService } from "src/database/prisma.service";



// Đây là nơi xác thực 
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(configService: ConfigService, private prisma: PrismaService) {

        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), 
            ignoreExpiration: false,
            secretOrKey: configService.get('JWT_SECRET')!

        })
    }

    async validate(payload: JwtPayLoad) {
        const user = await this.prisma.user.findUnique({
            where: {
                id: payload.sub
            }
        })
        if (!user) {
            throw new NotFoundException('Người dùng không tồn tại')
        }
        return {
            id: user.id
        }
    }
}