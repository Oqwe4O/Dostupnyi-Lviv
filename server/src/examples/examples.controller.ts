import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ExamplesService } from './examples.service';
import { CreateExampleDto } from './dto/create-example.dto';

@Controller('examples')
export class ExamplesController {
    constructor(private readonly examplesService: ExamplesService) {}

    @Post()
    create(@Body() dto: CreateExampleDto) {
        return this.examplesService.create(dto);
    }

    @Get()
    findAll() {
        return this.examplesService.findAll();
    }

    @Get(':slug')
    findOne(@Param('slug') slug: string) {
        return this.examplesService.findOne(slug);
    }
}
