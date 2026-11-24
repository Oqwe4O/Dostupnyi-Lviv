import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExampleDto } from './dto/create-example.dto';

@Injectable()
export class ExamplesService {
    constructor(private readonly prisma: PrismaService) {}

    async create(dto: CreateExampleDto) {
        const category = await this.prisma.category.findUnique({
            where: { id: dto.categoryId },
        });

        if (!category) {
            throw new BadRequestException('Такої категорії не існує');
        }

        const example = await this.prisma.example.create({
            data: { ...dto, state: 'pending' },
        });

        return { id: example.id, state: example.state };
    }

    async findAll() {
        return await this.prisma.example.findMany({
            where: { state: 'published' },
            orderBy: { publishedAt: 'desc' },
            include: { category: true },
        });
    }

    async findOne(slug: string) {
        const example = await this.prisma.example.findFirst({
            where: { slug, state: 'published' },
            include: { category: true },
        });

        if (!example) {
            throw new NotFoundException('Такого прикладу не існує');
        }

        return example;
    }
}
