import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { StorageService } from '../storage/storage.service';
import { State } from '../generated/prisma/enums';
import { UpdateExampleDto } from './dto/update-example.dto';
import { Prisma } from '../generated/prisma/client';
import { getStatus } from './status';
import { slugify } from './slug';

const EXAMPLE_INCLUDE = {
    category: true,
    photos: { orderBy: { order: 'asc' } },
} satisfies Prisma.ExampleInclude;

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
        const example = await this.findExampleOrThrow(id);
        const { photos, ...data } = dto;

        if (dto.categoryId) {
            const category = await this.prisma.category.findUnique({
                where: { id: dto.categoryId },
            });

            if (!category) {
                throw new BadRequestException('Такої категорії не існує');
            }
        }

        const oldUrls = example.photos.map((photo) => photo.url);

        if (photos && !photos.every((photo) => oldUrls.includes(photo.url))) {
            throw new BadRequestException('Можна лише прибрати або підписати фото із заявки');
        }

        const updated = await this.prisma.example.update({
            where: { id },
            data: {
                ...data,
                photos: photos && {
                    deleteMany: {},
                    create: photos.map((photo, index) => ({ url: photo.url, altText: photo.altText ?? null, order: index })),
                },
            },
            include: EXAMPLE_INCLUDE,
        });

        if (photos) {
            const newUrls = photos.map((photo) => photo.url);

            for (const url of oldUrls.filter((url) => !newUrls.includes(url))) {
                await this.storageService.removePhoto(url);
            }
        }

        if (updated.state !== 'published') {
            return updated;
        }

        return await this.prisma.example.update({
            where: { id },
            data: { status: getStatus(updated) },
            include: EXAMPLE_INCLUDE,
        });
    }

    async removeExample(id: number) {
        const example = await this.findExampleOrThrow(id);

        await this.prisma.example.delete({ where: { id } });

        for (const url of [example.photoUrl, ...example.photos.map((photo) => photo.url)]) {
            await this.storageService.removePhoto(url);
        }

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

        if (example.photos.some((photo) => !photo.altText)) {
            throw new BadRequestException('Додайте опис до кожного фото перед публікацією');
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
            include: EXAMPLE_INCLUDE,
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
