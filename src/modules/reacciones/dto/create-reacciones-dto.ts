import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsMongoId, IsNotEmpty } from 'class-validator';

export enum TipoReaccion {
    LIKE  = 'LIKE',
    LOVE  = 'LOVE',
    HAHA  = 'HAHA',
    SAD   = 'SAD',
    ANGRY = 'ANGRY',
}

export class CreateReaccionDto {
    @ApiProperty({
        description: 'ID de la publicación a la que se reacciona',
        example: '6a2b1b65d122d7dc08addc3d',
    })
    @IsNotEmpty({ message: 'La publicación es obligatoria' })
    @IsMongoId({ message: 'publicaciones_id debe ser un ObjectId válido de MongoDB' })
    publicaciones_id!: string;

    @ApiProperty({
        description: 'ID del usuario que reacciona',
        example: '6a2b1821d122d7dc08addc3c',
    })
    @IsNotEmpty({ message: 'El usuario es obligatorio' })
    @IsMongoId({ message: 'usuario_id debe ser un ObjectId válido de MongoDB' })
    usuario_id!: string;

    @ApiProperty({
        description: 'Tipo de reacción',
        enum: TipoReaccion,
        example: TipoReaccion.LIKE,
    })
    @IsNotEmpty({ message: 'El tipo de reacción es obligatorio' })
    @IsEnum(TipoReaccion, {
        message: `tipo_reaccion debe ser uno de: ${Object.values(TipoReaccion).join(', ')}`,
    })
    tipo_reaccion!: TipoReaccion;
}
