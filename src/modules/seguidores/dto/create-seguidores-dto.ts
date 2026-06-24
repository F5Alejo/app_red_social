import { ApiProperty } from '@nestjs/swagger';
import { IsMongoId, IsNotEmpty } from 'class-validator';

export class CreateSeguidorDto {
    @ApiProperty({
        description: 'ID del usuario que sigue (el que ejecuta la acción)',
        example: '6a2b1821d122d7dc08addc3c',
    })
    @IsNotEmpty({ message: 'El seguidor es obligatorio' })
    @IsMongoId({ message: 'seguidor_id debe ser un ObjectId válido de MongoDB' })
    seguidor_id!: string;

    @ApiProperty({
        description: 'ID del usuario que es seguido',
        example: '6a2c4ed1ae7135f4dc4aaba0',
    })
    @IsNotEmpty({ message: 'El usuario a seguir es obligatorio' })
    @IsMongoId({ message: 'seguido_id debe ser un ObjectId válido de MongoDB' })
    seguido_id!: string;
}
