import { PartialType } from '@nestjs/mapped-types';
import { IsOptional, IsString, MaxLength } from 'class-validator';
import { CreateExampleDto } from '../../examples/dto/create-example.dto';

export class UpdateExampleDto extends PartialType(CreateExampleDto) {
    @IsOptional()
    @IsString()
    @MaxLength(300)
    altText?: string | null;
}
