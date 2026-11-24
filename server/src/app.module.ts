import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ExamplesModule } from './examples/examples.module';
import { AdminModule } from './admin/admin.module';
import { CategoriesModule } from './categories/categories.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
    imports: [ExamplesModule, AdminModule, CategoriesModule, PrismaModule],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
