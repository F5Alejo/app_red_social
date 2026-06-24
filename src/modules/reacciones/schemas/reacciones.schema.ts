import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ReaccionDocument = Reaccion & Document;

export enum TipoReaccion {
    LIKE = 'LIKE',
    LOVE = 'LOVE',
    HAHA = 'HAHA',
    SAD = 'SAD',
    ANGRY = 'ANGRY',
}

@Schema({ collection: 'reacciones', timestamps: true })
export class Reaccion {
    @Prop({ type: Types.ObjectId, ref: 'Publicacion', required: true })
    publicaciones_id!: Types.ObjectId;

    @Prop({ type: Types.ObjectId, ref: 'User', required: true })
    usuario_id!: Types.ObjectId;

    @Prop({ required: true, enum: TipoReaccion })
    tipo_reaccion!: TipoReaccion;

    @Prop({ default: true })
    activo!: boolean;
}

export const ReaccionSchema = SchemaFactory.createForClass(Reaccion);

// Un usuario solo puede reaccionar una vez por publicación
ReaccionSchema.index({ publicaciones_id: 1, usuario_id: 1 }, { unique: true });
