import { ArrayMaxSize, IsArray, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, IsUrl, Matches, MaxLength } from 'class-validator';
import { CheckValue } from '../../generated/prisma/enums';

export class CreateExampleDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    title!: string;

    @IsOptional()
    @IsString()
    @MaxLength(1000)
    description?: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(200)
    address!: string;

    @IsInt()
    categoryId!: number;

    @IsUrl()
    photoUrl!: string;

    @IsOptional()
    @IsArray()
    @ArrayMaxSize(2)
    @IsUrl({}, { each: true })
    photos?: string[];

    @IsOptional()
    @IsUrl({ require_protocol: true, protocols: ['http', 'https'] })
    @MaxLength(200)
    website?: string | null;

    @IsOptional()
    @Matches(/^(?!\.)(?!.*\.\.)(?!.*\.$)[a-zA-Z0-9._]{1,30}$/, {
        message: 'Instagram: лише латинські літери, цифри, крапка й _',
    })
    instagram?: string | null;

    @IsOptional()
    @Matches(/^\+380\d{9}$/, { message: 'Телефон має бути у форматі +380XXXXXXXXX' })
    phone?: string | null;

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
