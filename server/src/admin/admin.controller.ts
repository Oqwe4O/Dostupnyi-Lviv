import {
    Body,
    Controller,
    DefaultValuePipe,
    Delete,
    Get,
    Param,
    ParseEnumPipe,
    ParseIntPipe,
    Patch,
    Post,
    Query,
    UseGuards,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminGuard } from '../auth/admin.guard';
import { State } from '../generated/prisma/enums';
import { UpdateExampleDto } from './dto/update-example.dto';

@UseGuards(AdminGuard)
@Controller('admin/examples')
export class AdminController {
    constructor(private readonly adminService: AdminService) {}

    @Get()
    getExamples(@Query('state', new DefaultValuePipe('pending'), new ParseEnumPipe(State)) state: State) {
        return this.adminService.getExamples(state);
    }

    @Get(':id')
    getExample(@Param('id', ParseIntPipe) id: number) {
        return this.adminService.getExample(id);
    }

    @Patch(':id')
    updateExample(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateExampleDto) {
        return this.adminService.updateExample(id, dto);
    }

    @Delete(':id')
    removeExample(@Param('id', ParseIntPipe) id: number) {
        return this.adminService.removeExample(id);
    }

    @Post(':id/publish')
    publish(@Param('id', ParseIntPipe) id: number) {
        return this.adminService.publish(id);
    }

    @Post(':id/reject')
    reject(@Param('id', ParseIntPipe) id: number) {
        return this.adminService.reject(id);
    }
}