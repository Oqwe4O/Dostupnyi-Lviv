import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CategoriesService {
    constructor(private readonly prisma: PrismaService) {}

    async getCategories() {
        return await this.prisma.category.findMany({
            orderBy: { id: 'asc' },
            select: { id: true, slug: true, name: true },
        });
    }
}
