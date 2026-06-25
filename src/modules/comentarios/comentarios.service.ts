import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Comentario, ComentarioDocument } from './schemas/comentarios.schema';
import { CreateComentarioDto } from './dto/create-comentarios-dto';
import { UpdateComentarioDto } from './dto/update-comentarios-dto';
import { ResponseHelper } from 'src/common/helpers/response.helper';

@Injectable()
export class ComentariosService {
    constructor(
        @InjectModel(Comentario.name)
        private readonly comentarioModel: Model<ComentarioDocument>,
    ) {}

    async create(dto: CreateComentarioDto) {
        const comentario = await this.comentarioModel.create(dto);
        return ResponseHelper.success(comentario, 201);
    }

    async findAll() {
        const comentarios = await this.comentarioModel
            .find({ activo: true })
            .populate('usuario_id')
            .populate('publicacion_id');
        return ResponseHelper.success(comentarios, 200);
    }

    async findByPublicacion(publicacionId: string) {
        const comentarios = await this.comentarioModel
            .find({ publicacion_id: publicacionId, activo: true })
            .populate('usuario_id');
        return ResponseHelper.success(comentarios, 200);
    }

    async findOne(id: string) {
        const comentario = await this.comentarioModel
            .findById(id)
            .populate('usuario_id')
            .populate('publicacion_id');
        if (!comentario) {
            throw new NotFoundException('Comentario no encontrado');
        }
        return ResponseHelper.success(comentario, 200);
    }

    async update(id: string, dto: UpdateComentarioDto) {
        const comentario = await this.comentarioModel.findById(id);
        if (!comentario) {
            throw new NotFoundException('Comentario no encontrado');
        }
        const updated = await this.comentarioModel.findByIdAndUpdate(
            id,
            { $set: dto },
            { new: true },
        );
        return ResponseHelper.success(updated, 200);
    }

    async remove(id: string) {
        const comentario = await this.comentarioModel.findById(id);
        if (!comentario) {
            throw new NotFoundException('Comentario no encontrado');
        }
        const deleted = await this.comentarioModel.findByIdAndUpdate(
            id,
            { activo: false },
            { new: true },
        );
        return ResponseHelper.success(deleted, 200);
    }
}
