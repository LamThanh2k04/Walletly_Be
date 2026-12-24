import { WalletType } from "@prisma/client"
import { Transform, Type } from "class-transformer"
import { IsDecimal, IsEnum, IsNotEmpty, IsNumber, IsString, Min } from "class-validator"

export class CreateWalletDto {

    @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    @IsNotEmpty({ message: 'Tên ví không được để trống' })
    @IsString({ message: "Tên ví phải là một chuỗi" })
    name!: string

    @IsEnum(WalletType, { message: 'Chỉ chấp nhận các enum: CASH, BANK, E_WALLET' })
    walletType!: WalletType

    @Type(() => Number)
    @IsNumber(
        {maxDecimalPlaces: 2},
        {message: 'Số dư không hợp lệ'}
    )
    @Min(0, {message: 'Số tiền không được nhỏ hơn 0'})
    balance!: number
    
    @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    @IsNotEmpty({ message: 'Tên ví không được để trống' })
    @IsString({ message: "Tên ví phải là một chuỗi" })
    color!: string


}
