import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { CreateExampleDto } from './dto/create-example.dto';
import { ReactionDto } from './dto/reaction.dto';
import { QueryExamplesDto } from './dto/query-examples.dto';

const PAGE_SIZE = 12;

const EXAMPLE_INCLUDE = {
    category: true,
    _count: { select: { reactions: true } },
} satisfies Prisma.ExampleInclude;

type ExampleWithRelations = Prisma.ExampleGetPayload<{ include: typeof EXAMPLE_INCLUDE }>;

function toPublicExample(example: ExampleWithRelations) {
    const { _count, ...rest } = example;
    const query = encodeURIComponent(`${example.address}, Львів`);

    return {
        ...rest,
        reactions: _count.reactions,
        mapsUrl: `https://www.google.com/maps/search/?api=1&query=${query}`,
    };
}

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

        const photosUrl = `${process.env.SUPABASE_URL}/storage/v1/object/public/photos/`;

        if (!dto.photoUrl.startsWith(photosUrl)) {
            throw new BadRequestException('Фото має бути завантажене через форму');
        }

        const example = await this.prisma.example.create({
            data: { ...dto, state: 'pending' },
        });

        return { id: example.id, state: example.state };
    }

    async findAll(query: QueryExamplesDto) {
        const where: Prisma.ExampleWhereInput = { state: 'published' };

        if (query.status) {
            where.status = query.status;
        }

        if (query.category) {
            where.category = { slug: query.category };
        }

        if (query.q) {
            where.OR = [
                { title: { contains: query.q, mode: 'insensitive' } },
                { address: { contains: query.q, mode: 'insensitive' } },
                { description: { contains: query.q, mode: 'insensitive' } },
            ];
        }

        const [examples, total, stats] = await Promise.all([
            this.prisma.example.findMany({
                where,
                orderBy: { publishedAt: 'desc' },
                skip: (query.page - 1) * PAGE_SIZE,
                take: PAGE_SIZE,
                include: EXAMPLE_INCLUDE,
            }),
            this.prisma.example.count({ where }),
            this.getStats(),
        ]);

        return {
            items: examples.map(toPublicExample),
            total,
            page: query.page,
            hasMore: query.page * PAGE_SIZE < total,
            stats,
        };
    }

    async findOne(slug: string) {
        const example = await this.prisma.example.findFirst({
            where: { slug, state: 'published' },
            include: EXAMPLE_INCLUDE,
        });

        if (!example) {
            throw new NotFoundException('Такого прикладу не існує');
        }

        return toPublicExample(example);
    }

    private async getStats() {
        const groups = await this.prisma.example.groupBy({
            by: ['status'],
            where: { state: 'published' },
            _count: true,
        });

        const stats = { total: 0, good: 0, partial: 0, bad: 0 };

        for (const group of groups) {
            if (group.status) {
                stats[group.status] = group._count;
                stats.total += group._count;
            }
        }

        return stats;
    }

    async addReaction(id: number, dto: ReactionDto) {
        const example = await this.prisma.example.findFirst({
            where: { id, state: 'published' },
        });

        if (!example) {
            throw new NotFoundException('Такого прикладу не існує');
        }

        try {
            await this.prisma.reaction.create({
                data: { exampleId: id, deviceId: dto.deviceId },
            });
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
                throw new ConflictException('Ви вже залишили реакцію на цей приклад');
            }

            throw error;
        }

        const reactions = await this.prisma.reaction.count({ where: { exampleId: id } });

        return { reactions };
    }
}
