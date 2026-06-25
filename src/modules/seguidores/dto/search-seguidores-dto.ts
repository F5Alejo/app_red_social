import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsMongoId, IsBoolean } from 'class-validator';
import { Transform } from 'class-transformer';

export class SearchSeguidorDto {
    @ApiPropertyOptional({
        description: 'Filtrar por ID del usuario que sigue',
        example: '6a2b1821d122d7dc08addc3c',
    })
    @IsOptional()
    @IsMongoId()
    seguidor_id?: string;

    @ApiPropertyOptional({
        description: 'Filtrar por ID del usuario que es seguido',
        example: '6a2c4ed1ae7135f4dc4aaba0',
    })
    @IsOptional()
    @IsMongoId()
    seguido_id?: string;

    @ApiPropertyOptional({
        description: 'Filtrar por estado: true = activos, false = relaciones canceladas',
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
