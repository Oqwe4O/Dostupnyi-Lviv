import { OmitType, PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import { ArrayMaxSize, IsArray, IsOptional, IsString, IsUrl, MaxLength, ValidateNested } from 'class-validator';
import { CreateExampleDto } from '../../examples/dto/create-example.dto';

export class PhotoDto {
    @IsUrl()
    url!: string;

    @IsOptional()
    @IsString()
    @MaxLength(300)
    altText?: string | null;
}

export class UpdateExampleDto extends PartialType(OmitType(CreateExampleDto, ['photos'] as const)) {
    @IsOptional()
    @IsString()
    @MaxLength(300)
    altText?: string | null;

    @IsOptional()
    @IsArray()
    @ArrayMaxSize(2)
    @ValidateNested({ each: true })
    @Type(() => PhotoDto)
    photos?: PhotoDto[];
}
