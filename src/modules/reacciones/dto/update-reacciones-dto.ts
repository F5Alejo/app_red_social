import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';
import { TipoReaccion } from './create-reacciones-dto';

/**
 * Para actualizar una reacción solo se permite cambiar el tipo.
 * publicaciones_id y usuario_id no deben cambiar nunca.
 */
export class UpdateReaccionDto {
    @ApiPropertyOptional({
        description: 'Nuevo tipo de reacción',
        enum: TipoReaccion,
        example: TipoReaccion.LOVE,
    })
    @IsOptional()
    @IsEnum(TipoReaccion, {
        message: `tipo_reaccion debe ser uno de: ${Object.values(TipoReaccion).join(', ')}`,
    })
    tipo_reaccion?: TipoReaccion;
}
