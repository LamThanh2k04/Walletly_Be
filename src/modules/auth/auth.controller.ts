import { Controller } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { successResponse } from 'src/common/helpers/response.helpers';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  register(registerDto : RegisterDto) {
    const data = this.authService.register(registerDto)
    return successResponse(data, 'Đăng kí người dùng thành công',201)
  }
  login(loginDto: LoginDto) {
    const data = this.authService.login(loginDto)
    return successResponse(data,'Đăng nhập thành công',200)
  }
}
