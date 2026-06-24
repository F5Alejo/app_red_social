import { Controller, Get, Post, Put, Patch, Delete, Body, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ReaccionesService } from './reacciones.service';
import { CreateReaccionDto } from './dto/create-reacciones-dto';
import { UpdateReaccionDto } from './dto/update-reacciones-dto';

@ApiTags('Reacciones')
@Controller('reacciones')
export class ReaccionesController {
    constructor(private readonly reaccionesService: ReaccionesService) {}

    @Post()
    create(@Body() dto: CreateReaccionDto) {
        return this.reaccionesService.create(dto);
    }

    @Get()
    findAll() {
        return this.reaccionesService.findAll();
    }

    @Get('publicacion/:publicacionId')
    findByPublicacion(@Param('publicacionId') publicacionId: string) {
        return this.reaccionesService.findByPublicacion(publicacionId);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.reaccionesService.findOne(id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() dto: UpdateReaccionDto) {
        return this.reaccionesService.update(id, dto);
    }

    @Patch(':id')
    partialUpdate(@Param('id') id: string, @Body() dto: UpdateReaccionDto) {
        return this.reaccionesService.update(id, dto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.reaccionesService.remove(id);
    }
}
