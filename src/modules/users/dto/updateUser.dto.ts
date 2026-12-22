import { Optional } from "@nestjs/common";
import { Gender } from "@prisma/client";
import { Transform } from "class-transformer";
import { IsEnum, IsNotEmpty, IsString, Matches } from "class-validator";

export class UpdateUserDto {
    @Optional()
    @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    @IsNotEmpty({ message: 'Tên người dùng không được để trống' })
    @IsString({ message: "Tên người dùng phải là một chuỗi" })
    name?: string
    
    @Optional()
    @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    @IsNotEmpty({ message: 'Số điện thoại không được để trống' })
    @IsString({ message: "Số điện thoại phải là một chuỗ" })
    @Matches(/^0\d{9}$/, { message: 'Số điện thoại phải bắt đầu bằng 0 và có đúng 10 chữ số' })
    phone?: string;

    @Optional()
    @IsEnum(Gender, { message: 'Chỉ cho phép theo enum MALE HOẶC FEMALE' })
    gender?: Gender
}