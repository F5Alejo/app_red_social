import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PublicacionesService } from './publicaciones.service';
import { CreatePublicacionDto } from './dto/create-publicaciones-dto';
import { UpdatePublicacionDto } from './dto/update-publicaciones-dto';

@ApiTags('Publicaciones')
@Controller('publicaciones')
export class PublicacionesController {
    constructor(private readonly publicacionesService: PublicacionesService) {}

    @Post()
    create(@Body() dto: CreatePublicacionDto) {
        return this.publicacionesService.create(dto);
    }

    @Get()
    findAll() {
        return this.publicacionesService.findAll();
    }

    @Get('usuario/:usuarioId')
    findByUsuario(@Param('usuarioId') usuarioId: string) {
        return this.publicacionesService.findByUsuario(usuarioId);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.publicacionesService.findOne(id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() dto: UpdatePublicacionDto) {
        return this.publicacionesService.update(id, dto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.publicacionesService.remove(id);
    }
}
