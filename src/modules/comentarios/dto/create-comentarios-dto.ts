import { ApiProperty } from '@nestjs/swagger';
import { IsMongoId, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateComentarioDto {
    @ApiProperty({
        description: 'ID de la publicación que se está comentando',
        example: '6a2b1b65d122d7dc08addc3d',
    })
    @IsNotEmpty({ message: 'La publicación es obligatoria' })
    @IsMongoId({ message: 'publicacion_id debe ser un ObjectId válido de MongoDB' })
    publicacion_id!: string;

    @ApiProperty({
        description: 'ID del usuario que comenta',
        example: '6a2b1821d122d7dc08addc3c',
    })
    @IsNotEmpty({ message: 'El usuario es obligatorio' })
    @IsMongoId({ message: 'usuario_id debe ser un ObjectId válido de MongoDB' })
    usuario_id!: string;

    @ApiProperty({
        description: 'Texto del comentario',
        example: 'Excelente publicación!',
        minLength: 1,
        maxLength: 300,
    })
    @IsNotEmpty({ message: 'El comentario no puede estar vacío' })
    @IsString()
    @MinLength(1)
    @MaxLength(300, { message: 'El comentario no puede exceder 300 caracteres' })
    comentario!: string;
}
