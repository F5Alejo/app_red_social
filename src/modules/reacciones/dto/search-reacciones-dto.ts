import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsEnum, IsMongoId } from 'class-validator';
import { TipoReaccion } from './create-reacciones-dto';

export class SearchReaccionDto {
    @ApiPropertyOptional({
        description: 'Filtrar por ID de publicación',
        example: '6a2b1b65d122d7dc08addc3d',
    })
    @IsOptional()
    @IsMongoId()
    publicaciones_id?: string;

    @ApiPropertyOptional({
        description: 'Filtrar por ID de usuario',
        example: '6a2b1821d122d7dc08addc3c',
    })
    @IsOptional()
    @IsMongoId()
    usuario_id?: string;

    @ApiPropertyOptional({
        description: 'Filtrar por tipo de reacción',
        enum: TipoReaccion,
        example: TipoReaccion.LIKE,
    })
    @IsOptional()
    @IsEnum(TipoReaccion)
    tipo_reaccion?: TipoReaccion;
}
