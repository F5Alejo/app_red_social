import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { SeguidoresService } from './seguidores.service';
import { CreateSeguidorDto } from './dto/create-seguidores-dto';
import { UpdateSeguidorDto } from './dto/update-seguidores-dto';

@ApiTags('Seguidores')
@Controller('seguidores')
export class SeguidoresController {
    constructor(private readonly seguidoresService: SeguidoresService) {}

    @Post()
    seguir(@Body() dto: CreateSeguidorDto) {
        return this.seguidoresService.seguir(dto);
    }

    @Get()
    findAll() {
        return this.seguidoresService.findAll();
    }

    @Get('seguidores/:usuarioId')
    findSeguidores(@Param('usuarioId') usuarioId: string) {
        return this.seguidoresService.findSeguidores(usuarioId);
    }

    @Get('siguiendo/:usuarioId')
    findSeguidos(@Param('usuarioId') usuarioId: string) {
        return this.seguidoresService.findSeguidos(usuarioId);
    }

    @Patch(':id')
    partialUpdate(@Param('id') id: string, @Body() dto: UpdateSeguidorDto) {
        return this.seguidoresService.update(id, dto);
    }

    @Delete(':seguidorId/dejar/:seguidoId')
    dejarDeSeguir(
        @Param('seguidorId') seguidorId: string,
        @Param('seguidoId') seguidoId: string,
    ) {
        return this.seguidoresService.dejarDeSeguir(seguidorId, seguidoId);
    }
}
