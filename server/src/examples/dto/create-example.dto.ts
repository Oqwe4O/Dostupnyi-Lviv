import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';
import { CheckValue } from '../../generated/prisma/enums';

export class CreateExampleDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    title!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(1000)
    description!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(200)
    address!: string;

    @IsInt()
    categoryId!: number;

    @IsUrl()
    photoUrl!: string;

    @IsOptional()
    @IsUrl()
    website?: string;

    @IsOptional()
    @IsString()
    @MaxLength(50)
    instagram?: string;

    @IsOptional()
    @IsString()
    @MaxLength(30)
    phone?: string;

    @IsEnum(CheckValue)
    entrance!: CheckValue;

    @IsEnum(CheckValue)
    handrails!: CheckValue;

    @IsEnum(CheckValue)
    width!: CheckValue;

    @IsEnum(CheckValue)
    threshold!: CheckValue;

    @IsEnum(CheckValue)
    door!: CheckValue;

    @IsEnum(CheckValue)
    callButton!: CheckValue;
}
