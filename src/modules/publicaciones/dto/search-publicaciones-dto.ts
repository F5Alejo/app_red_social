import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsMongoId, IsBoolean } from 'class-validator';
import { Transform } from 'class-transformer';

export class SearchPublicacionDto {
    @ApiPropertyOptional({
        description: 'Filtrar por ID de usuario',
        example: '6a2b1821d122d7dc08addc3c',
    })
    @IsOptional()
    @IsMongoId()
    usuario_id?: string;

    @ApiPropertyOptional({
        description: 'Búsqueda por texto en el contenido',
        example: 'primera',
    })
    @IsOptional()
    @IsString()
    contenido?: string;

    @ApiPropertyOptional({
        description: 'Filtrar por estado: true = activas, false = eliminadas',
        example: true,
    })
    @IsOptional()
    @Transform(({ value }) => value === 'true' || value === true)
    @IsBoolean()
    activo?: boolean;

    @ApiPropertyOptional({ description: 'Página (empieza en 1)', example: 1 })
    @IsOptional()
    @Transform(({ value }) => Number(value))
    page?: number;

    @ApiPropertyOptional({ description: 'Resultados por página', example: 10 })
    @IsOptional()
    @Transform(({ value }) => Number(value))
    limit?: number;
}
