import { PartialType } from '@nestjs/swagger';
import { CreateComentarioDto } from './create-comentarios-dto';

/**
 * Para editar un comentario solo debería cambiar el texto (comentario).
 * publicacion_id y usuario_id quedan opcionales por herencia pero
 * el service no debe permitir cambiarlos.
 */
export class UpdateComentarioDto extends PartialType(CreateComentarioDto) {}
