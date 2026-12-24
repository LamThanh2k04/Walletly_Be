import { Injectable, NotAcceptableException, NotFoundException } from '@nestjs/common';
import { CreateWalletDto } from './dto/createWallet.dto';
import { UpdateWalletDto } from './dto/updateWallet.dto';
import { PrismaService } from 'src/database/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class WalletsService {

  constructor(private readonly prisma: PrismaService) { }
  async createWallet(userId: number, createWalletDto: CreateWalletDto) {
    const wallet = await this.prisma.wallet.create({
      data: {
        userId,
        ...createWalletDto
      }
    })
    return wallet
  }

  async updateWallet(userId: number, walletId: number, updateWalletDto: UpdateWalletDto) {
    const { name, walletType, balance, color } = updateWalletDto
    const updateData: Prisma.WalletUpdateInput = {
      ...updateWalletDto
    }

    if (name) {
      updateData.name = name
    }

    if (walletType) {
      updateData.walletType = walletType
    }

    if (balance) {
      updateData.balance = balance
    }

    if (color) {
      updateData.color = color
    }

    await this.prisma.$transaction(async (prisma) => {
      const wallet = await prisma.wallet.findUnique({
        where: {
          id: walletId,
          userId: userId
        }
      })
      if (!wallet) {
        throw new NotFoundException('Ví không tồn tại')
      }

      await prisma.wallet.update({
        where: {
          id: walletId,
          userId: userId
        },
        data: updateData
      })
    })
  }

  async updateStatusWallet(userId: number, walletId: number) {
    await this.prisma.$transaction(async (prisma) => {
      const wallet = await prisma.wallet.findUnique({
        where: {
          id: walletId,
          userId: userId
        }
      })
      if (!wallet) {
        throw new NotFoundException('Ví không tồn tại')
      }
      await this.prisma.wallet.update({
        where: {
          id: walletId,
          userId: userId
        },
        data: {
          isActive: !wallet.isActive
        }
      })
    })
  }

  async getWalletsUser(userId: number) {
    const wallets = await this.prisma.wallet.findMany({
      where: { userId: userId },
      select: {
        id: true,
        name: true,
        balance: true,
        walletType: true,
        color: true,
        isActive: true
      }
    })
    return wallets
  }
}
