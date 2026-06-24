import { PartialType } from '@nestjs/swagger';
import { CreatePublicacionDto } from './create-publicaciones-dto';

/**
 * Para editar una publicación solo se permite cambiar el contenido.
 * usuario_id queda opcional por herencia pero el service no debe permitir cambiarlo.
 */
export class UpdatePublicacionDto extends PartialType(CreatePublicacionDto) {}
