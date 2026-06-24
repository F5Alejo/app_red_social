import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SeguidorDocument = Seguidor & Document;

@Schema({ collection: 'seguidores', timestamps: true })
export class Seguidor {
    @Prop({ type: Types.ObjectId, ref: 'User', required: true })
    seguidor_id!: Types.ObjectId;

    @Prop({ type: Types.ObjectId, ref: 'User', required: true })
    seguido_id!: Types.ObjectId;

    @Prop({ default: true })
    activo!: boolean;
}

export const SeguidorSchema = SchemaFactory.createForClass(Seguidor);

// Un usuario no puede seguir dos veces al mismo
SeguidorSchema.index({ seguidor_id: 1, seguido_id: 1 }, { unique: true });
