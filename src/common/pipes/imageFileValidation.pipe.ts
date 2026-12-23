import {BadRequestException, PipeTransform } from "@nestjs/common";
import { UploadedFileType } from "../types/uploadedFile.type";

export class ImageFileValidation implements PipeTransform {
    constructor(
        private readonly options : {
            maxSize: number,
            allowedTypes: string[]
        }
    ) {}

    transform(file: UploadedFileType) {

        if(!file) {
            return file
        }
        if(file.size > this.options.maxSize) {
            throw new BadRequestException(`Ảnh vượt quá kích thước tối đa cho phép là ${(this.options.maxSize / (1024 * 1024)).toFixed()} MB`)
        }

        if(!this.options.allowedTypes.includes(file.mimetype)) {
            throw new BadRequestException(`Định dạng ảnh không hợp lệ. Chỉ chấp nhận các định dạng: ${this.options.allowedTypes.join(', ')}`)
        }
        return file;
    }
}