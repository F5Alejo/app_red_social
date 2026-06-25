import { Controller, Get, Post, Put, Patch, Delete, Body, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ComentariosService } from './comentarios.service';
import { CreateComentarioDto } from './dto/create-comentarios-dto';
import { UpdateComentarioDto } from './dto/update-comentarios-dto';

@ApiTags('Comentarios')
@Controller('comentarios')
export class ComentariosController {
    constructor(private readonly comentariosService: ComentariosService) {}

    @Post()
    create(@Body() dto: CreateComentarioDto) {
        return this.comentariosService.create(dto);
    }

    @Get()
    findAll() {
        return this.comentariosService.findAll();
    }

    @Get('publicacion/:publicacionId')
    findByPublicacion(@Param('publicacionId') publicacionId: string) {
        return this.comentariosService.findByPublicacion(publicacionId);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.comentariosService.findOne(id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() dto: UpdateComentarioDto) {
        return this.comentariosService.update(id, dto);
    }

    @Patch(':id')
    partialUpdate(@Param('id') id: string, @Body() dto: UpdateComentarioDto) {
        return this.comentariosService.update(id, dto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.comentariosService.remove(id);
    }
}
