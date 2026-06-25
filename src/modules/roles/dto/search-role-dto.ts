import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsBoolean } from 'class-validator';
import { Transform } from 'class-transformer';

export class SearchRoleDto {
    @ApiPropertyOptional({
        description: 'Filtrar por nombre del rol (búsqueda parcial)',
        example: 'Admin',
    })
    @IsOptional()
    @IsString()
    nombre?: string;

    @ApiPropertyOptional({
        description: 'Filtrar por estado: true = activos, false = inactivos',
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
