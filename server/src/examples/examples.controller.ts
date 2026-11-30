import {
    Controller,
    Delete,
    Get,
    Post,
    Body,
    Param,
    ParseIntPipe,
    Query,
    UseInterceptors,
    UploadedFile,
    ParseFilePipe,
    FileTypeValidator,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Throttle } from '@nestjs/throttler';
import { ExamplesService } from './examples.service';
import { StorageService } from '../storage/storage.service';
import { CreateExampleDto } from './dto/create-example.dto';
import { ReactionDto } from './dto/reaction.dto';
import { QueryExamplesDto } from './dto/query-examples.dto';

@Controller('examples')
export class ExamplesController {
    constructor(
        private readonly examplesService: ExamplesService,
        private readonly storageService: StorageService,
    ) {}

    @Throttle({ default: { limit: 5, ttl: 60 * 60 * 1000 } })
    @Post()
    create(@Body() dto: CreateExampleDto) {
        return this.examplesService.create(dto);
    }

    @Throttle({ default: { limit: 30, ttl: 60 * 60 * 1000 } })
    @Post('photo')
    @UseInterceptors(FileInterceptor('photo', { limits: { fileSize: 4 * 1024 * 1024 } }))
    async uploadPhoto(
        @UploadedFile(
            new ParseFilePipe({
                validators: [new FileTypeValidator({ fileType: /^image\/(jpeg|png|webp)$/ })],
            }),
        )
        file: Express.Multer.File,
    ) {
        const photoUrl = await this.storageService.uploadPhoto(file);

        return { photoUrl };
    }

    @Get()
    findAll(@Query() query: QueryExamplesDto) {
        return this.examplesService.findAll(query);
    }

    @Get(':slug')
    findOne(@Param('slug') slug: string) {
        return this.examplesService.findOne(slug);
    }

    @Post(':id/reaction')
    async addReaction(@Param('id', ParseIntPipe) id: number, @Body() data: ReactionDto) {
        return await this.examplesService.addReaction(id, data);
    }

    @Delete(':id/reaction')
    async removeReaction(@Param('id', ParseIntPipe) id: number, @Query() data: ReactionDto) {
        return await this.examplesService.removeReaction(id, data);
    }
}
