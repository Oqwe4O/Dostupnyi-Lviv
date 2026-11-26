import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { StorageService } from '../storage/storage.service';
import { State } from '../generated/prisma/enums';
import { UpdateExampleDto } from './dto/update-example.dto';
import { getStatus } from './status';
import { slugify } from './slug';

@Injectable()
export class AdminService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly storageService: StorageService,
    ) {}

    async getExamples(state: State) {
        return await this.prisma.example.findMany({
            where: { state },
            orderBy: { createdAt: 'desc' },
            include: { category: true },
        });
    }

    async getExample(id: number) {
        return await this.findExampleOrThrow(id);
    }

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

        const updated = await this.prisma.example.update({
            where: { id },
            data: dto,
        });

        if (updated.state !== 'published') {
            return updated;
        }

        return await this.prisma.example.update({
            where: { id },
            data: { status: getStatus(updated) },
        });
    }

    async removeExample(id: number) {
        const example = await this.findExampleOrThrow(id);

        await this.prisma.example.delete({ where: { id } });
        await this.storageService.removePhoto(example.photoUrl);

        return { ok: true };
    }

    async publish(id: number) {
        const example = await this.findExampleOrThrow(id);

        if (example.state === 'published') {
            throw new BadRequestException('Приклад уже опублікований');
        }

        if (!example.altText) {
            throw new BadRequestException('Додайте опис фото перед публікацією');
        }

        const status = getStatus(example);
        const slug = example.slug ?? (await this.createUniqueSlug(example.title));

        return await this.prisma.example.update({
            where: { id },
            data: {
                state: 'published',
                status,
                slug,
                publishedAt: example.publishedAt ?? new Date(),
            },
        });
    }

    async reject(id: number) {
        await this.findExampleOrThrow(id);

        return await this.prisma.example.update({
            where: { id },
            data: { state: 'rejected' },
        });
    }

    private async findExampleOrThrow(id: number) {
        const example = await this.prisma.example.findUnique({
            where: { id },
            include: { category: true },
        });

        if (!example) {
            throw new NotFoundException('Такого прикладу не існує');
        }

        return example;
    }

    private async createUniqueSlug(title: string) {
        const base = slugify(title) || 'example';
        let slug = base;
        let number = 2;

        while (await this.prisma.example.findUnique({ where: { slug } })) {
            slug = `${base}-${number}`;
            number++;
        }

        return slug;
    }
}
