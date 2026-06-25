import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Publicacion, PublicacionDocument } from './schemas/publicaciones.schema';
import { CreatePublicacionDto } from './dto/create-publicaciones-dto';
import { UpdatePublicacionDto } from './dto/update-publicaciones-dto';
import { ResponseHelper } from 'src/common/helpers/response.helper';

@Injectable()
export class PublicacionesService {
    constructor(
        @InjectModel(Publicacion.name)
        private readonly publicacionModel: Model<PublicacionDocument>,
    ) {}

    async create(dto: CreatePublicacionDto) {
        const publicacion = await this.publicacionModel.create(dto);
        return ResponseHelper.success(publicacion, 201);
    }

    async findAll() {
        const publicaciones = await this.publicacionModel
            .find({ activo: true })
            .populate('usuario_id');
        return ResponseHelper.success(publicaciones, 200);
    }

    async findByUsuario(usuarioId: string) {
        const publicaciones = await this.publicacionModel
            .find({ usuario_id: usuarioId, activo: true })
            .populate('usuario_id');
        return ResponseHelper.success(publicaciones, 200);
    }

    async findOne(id: string) {
        const publicacion = await this.publicacionModel
            .findById(id)
            .populate('usuario_id');
        if (!publicacion) {
            throw new NotFoundException('Publicación no encontrada');
        }
        return ResponseHelper.success(publicacion, 200);
    }

    async update(id: string, dto: UpdatePublicacionDto) {
        const publicacion = await this.publicacionModel.findById(id);
        if (!publicacion) {
            throw new NotFoundException('Publicación no encontrada');
        }
        const updated = await this.publicacionModel.findByIdAndUpdate(
            id,
            { $set: dto },
            { new: true },
        );
        return ResponseHelper.success(updated, 200);
    }

    async remove(id: string) {
        const publicacion = await this.publicacionModel.findById(id);
        if (!publicacion) {
            throw new NotFoundException('Publicación no encontrada');
        }
        const deleted = await this.publicacionModel.findByIdAndUpdate(
            id,
            { activo: false },
            { new: true },
        );
        return ResponseHelper.success(deleted, 200);
    }
    async partialUpdate(id:string, dto:UpdatePublicacionDto){
        const role=   await this.publicacionModel.findById(id);
        if(!role){
            throw new NotFoundException('Rol no encontrado');
        }       
        const updatedRole= await this.publicacionModel.findByIdAndUpdate(id, { $set: dto }, { new: true });
        return ResponseHelper.success(updatedRole, 200);
    }
    async restore(id:string){
    const role=   await this.publicacionModel.findById(id);
    if (!role){
        throw new NotFoundException('Publicacion no encontrado');
    }   
    const restoredPublicacion= await this.publicacionModel.findByIdAndUpdate(id, { activo: true }, { new: true });
    return ResponseHelper.success(restoredPublicacion, 200);
}

}
