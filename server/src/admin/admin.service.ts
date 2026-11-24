import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateExampleDto } from './dto/update-example.dto';

@Injectable()
export class AdminService {
    constructor(private readonly prisma: PrismaService) {}

    async updateExample(id: number, dto: UpdateExampleDto) {
        await this.findExampleOrThrow(id);

        if (dto.categoryId) {
            const category = await this.prisma.category.findUnique({
                where: { id: dto.categoryId },
            });

            if (!category) {
                throw new BadRequestException('Такої категорії не існує');
            }
        }

        return await this.prisma.example.update({
            where: { id },
            data: dto,
        });
    }

    async removeExample(id: number) {
        await this.findExampleOrThrow(id);

        return await this.prisma.example.delete({ where: { id } });
    }

    private async findExampleOrThrow(id: number) {
        const example = await this.prisma.example.findUnique({ where: { id } });

        if (!example) {
            throw new NotFoundException('Такого прикладу не існує');
        }

        return example;
    }
}
