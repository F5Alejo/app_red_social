import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Reaccion, ReaccionDocument } from './schemas/reacciones.schema';
import { CreateReaccionDto } from './dto/create-reacciones-dto';
import { UpdateReaccionDto } from './dto/update-reacciones-dto';
import { ResponseHelper } from 'src/common/helpers/response.helper';

@Injectable()
export class ReaccionesService {
    constructor(
        @InjectModel(Reaccion.name)
        private readonly reaccionModel: Model<ReaccionDocument>,
    ) {}

    async create(dto: CreateReaccionDto) {
        const existe = await this.reaccionModel.findOne({
            publicaciones_id: dto.publicaciones_id,
            usuario_id: dto.usuario_id,
            activo: true,
        });
        if (existe) {
            throw new ConflictException('El usuario ya reaccionó a esta publicación');
        }
        const reaccion = await this.reaccionModel.create(dto);
        return ResponseHelper.success(reaccion, 201);
    }

    async findAll() {
        const reacciones = await this.reaccionModel
            .find({ activo: true })
            .populate('usuario_id')
            .populate('publicaciones_id');
        return ResponseHelper.success(reacciones, 200);
    }

    async findByPublicacion(publicacionId: string) {
        const reacciones = await this.reaccionModel
            .find({ publicaciones_id: publicacionId, activo: true })
            .populate('usuario_id');
        return ResponseHelper.success(reacciones, 200);
    }

    async findOne(id: string) {
        const reaccion = await this.reaccionModel
            .findById(id)
            .populate('usuario_id')
            .populate('publicaciones_id');
        if (!reaccion) {
            throw new NotFoundException('Reacción no encontrada');
        }
        return ResponseHelper.success(reaccion, 200);
    }

    async update(id: string, dto: UpdateReaccionDto) {
        const reaccion = await this.reaccionModel.findById(id);
        if (!reaccion) {
            throw new NotFoundException('Reacción no encontrada');
        }
        const updated = await this.reaccionModel.findByIdAndUpdate(
            id,
            { $set: dto },
            { new: true },
        );
        return ResponseHelper.success(updated, 200);
    }

    async remove(id: string) {
        const reaccion = await this.reaccionModel.findById(id);
        if (!reaccion) {
            throw new NotFoundException('Reacción no encontrada');
        }
        const deleted = await this.reaccionModel.findByIdAndUpdate(
            id,
            { activo: false },
            { new: true },
        );
        return ResponseHelper.success(deleted, 200);
    }
}
