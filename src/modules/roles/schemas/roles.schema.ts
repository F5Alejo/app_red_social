import {
    Prop,
    Schema,
    SchemaFactory,
}   from '@nestjs/mongoose';

import { Document } from 'mongoose';

export type RoleDocument = Role & Document;

@Schema({
    collection: 'roles',
    timestamps: true,
})
export class Role {
    
    @Prop({
        required: true,/* Campo obligatorio */
        unique: true,
    })
    nombre!: string;
    
    
    @Prop({
        default: true,/* Valor por defecto */
    })
    activo!: boolean;
}
export const RoleSchema = SchemaFactory.createForClass(Role);
