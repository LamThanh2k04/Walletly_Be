import { Transform } from "class-transformer";
import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class UpdatePasswordUserDto {
    @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    @IsNotEmpty({ message: 'Mật khẩu cũ không được để trống' })
    @IsString({ message: "Mật khẩu cũ phải là một chuỗi" })
    @MinLength(6, { message: 'Mật khẩu cũ phải có ít nhất 6 ký tự' })
    oldPassword!: string

    @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    @IsNotEmpty({ message: 'Mật khẩu mới không được để trống' })
    @IsString({ message: "Mật khẩu mới phải là một chuỗi" })
    @MinLength(6, { message: 'Mật khẩu mới phải có ít nhất 6 ký tự' })
    newPassword!: string

    @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    @IsNotEmpty({ message: 'Mật khẩu xác nhận không được để trống' })
    @IsString({ message: "Mật khẩu xác nhận phải là một chuỗi" })
    @MinLength(6, { message: 'Mật khẩu xác nhận phải có ít nhất 6 ký tự' })
    confirmPassword!: string
}