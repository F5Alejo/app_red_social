import { ApiProperty } from '@nestjs/swagger';
import { IsMongoId, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class CreatePublicacionDto {
    @ApiProperty({
        description: 'ID del usuario que crea la publicación',
        example: '6a2b1821d122d7dc08addc3c',
    })
    @IsNotEmpty({ message: 'El usuario es obligatorio' })
    @IsMongoId({ message: 'usuario_id debe ser un ObjectId válido de MongoDB' })
    usuario_id!: string;

    @ApiProperty({
        description: 'Contenido de la publicación',
        example: 'Mi primera publicación en la red social',
        minLength: 1,
        maxLength: 500,
    })
    @IsNotEmpty({ message: 'El contenido es obligatorio' })
    @IsString()
    @MinLength(1, { message: 'El contenido no puede estar vacío' })
    @MaxLength(500, { message: 'El contenido no puede exceder 500 caracteres' })
    contenido!: string;
}
