import { PartialType } from '@nestjs/mapped-types';
import { CreateWalletDto } from './createWallet.dto';

export class UpdateWalletDto extends PartialType(CreateWalletDto) {}
