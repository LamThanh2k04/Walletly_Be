import { Controller, Get, Post, Body, Patch, Param, UseGuards, ParseIntPipe } from '@nestjs/common';
import { WalletsService } from './wallets.service';
import { CreateWalletDto } from './dto/createWallet.dto';
import { UpdateWalletDto } from './dto/updateWallet.dto';
import { JwtAuthGuard } from 'src/common/guards/jwtAuth.guard';
import { CurrentUser } from 'src/common/decorators/currentUser.decorators';
import { successResponse } from 'src/common/helpers/response.helpers';

@Controller('wallets')
export class WalletsController {
  constructor(private readonly walletsService: WalletsService) { }

  @Post()
  @UseGuards(JwtAuthGuard)
  async createWallet(
    @CurrentUser('id') userId: number,
    @Body() createWalletDto: CreateWalletDto
  ) {
    const data = await this.walletsService.createWallet(userId, createWalletDto)
    return successResponse(data, 'Tạo ví thành công', 201)
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  async getWalletsUser(@CurrentUser('id') userId: number) {
    const data = await this.walletsService.getWalletsUser(userId)
    return successResponse(data, 'Lấy danh sách ví thành công', 200)
  }


  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  async updateWallet(
    @CurrentUser('id') userId: number,
    @Param('id', ParseIntPipe) walletId: number,
    @Body() updateWalletDto: UpdateWalletDto) {
    await this.walletsService.updateWallet(userId, walletId, updateWalletDto);
    return successResponse({}, 'Cập nhật thông tin ví thành công', 200)
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard)
  async updateStatusWallet(
    @CurrentUser('id') userId: number,
    @Param('id', ParseIntPipe) walletId: number) {
    await this.walletsService.updateStatusWallet(userId, walletId)
    return successResponse({}, 'Cập nhật trạng thái ví thành công', 200)
  }

}
