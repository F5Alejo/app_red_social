import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Seguidor, SeguidorDocument } from './schemas/seguidores.schema';
import { CreateSeguidorDto } from './dto/create-seguidores-dto';
import { UpdateSeguidorDto } from './dto/update-seguidores-dto';
import { ResponseHelper } from 'src/common/helpers/response.helper';

@Injectable()
export class SeguidoresService {
    constructor(
        @InjectModel(Seguidor.name)
        private readonly seguidorModel: Model<SeguidorDocument>,
    ) {}

    async seguir(dto: CreateSeguidorDto) {
        const existe = await this.seguidorModel.findOne({
            seguidor_id: dto.seguidor_id,
            seguido_id: dto.seguido_id,
        });
        if (existe && existe.activo) {
            throw new ConflictException('Ya sigues a este usuario');
        }
        if (existe && !existe.activo) {
            // Re-activar si lo había dejado de seguir
            const reactivado = await this.seguidorModel.findByIdAndUpdate(
                existe._id,
                { activo: true },
                { new: true },
            );
            return ResponseHelper.success(reactivado, 200);
        }
        const seguidor = await this.seguidorModel.create(dto);
        return ResponseHelper.success(seguidor, 201);
    }

    async findAll() {
        const relaciones = await this.seguidorModel
            .find({ activo: true })
            .populate('seguidor_id')
            .populate('seguido_id');
        return ResponseHelper.success(relaciones, 200);
    }

    async findSeguidores(usuarioId: string) {
        // Usuarios que siguen a usuarioId
        const seguidores = await this.seguidorModel
            .find({ seguido_id: usuarioId, activo: true })
            .populate('seguidor_id');
        return ResponseHelper.success(seguidores, 200);
    }

    async findSeguidos(usuarioId: string) {
        // Usuarios a los que sigue usuarioId
        const seguidos = await this.seguidorModel
            .find({ seguidor_id: usuarioId, activo: true })
            .populate('seguido_id');
        return ResponseHelper.success(seguidos, 200);
    }

    async update(id: string, dto: UpdateSeguidorDto) {
        const seguidor = await this.seguidorModel.findById(id);
        if (!seguidor) {
            throw new NotFoundException('Relación de seguimiento no encontrada');
        }
        const updated = await this.seguidorModel.findByIdAndUpdate(id, { $set: dto }, { new: true });
        return ResponseHelper.success(updated, 200);
    }

    async dejarDeSeguir(seguidorId: string, seguidoId: string) {
        const relacion = await this.seguidorModel.findOne({
            seguidor_id: seguidorId,
            seguido_id: seguidoId,
            activo: true,
        });
        if (!relacion) {
            throw new NotFoundException('No sigues a este usuario');
        }
        const updated = await this.seguidorModel.findByIdAndUpdate(
            relacion._id,
            { activo: false },
            { new: true },
        );
        return ResponseHelper.success(updated, 200);
    }
}
