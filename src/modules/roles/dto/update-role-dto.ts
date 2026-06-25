import { PartialType } from '@nestjs/swagger';
import { CreateRoleDto } from './create-role-dto';

/**
 * Todos los campos de CreateRoleDto se vuelven opcionales.
 * Sirve tanto para PUT (actualización completa) como para PATCH (parcial).
 */
export class UpdateRoleDto extends PartialType(CreateRoleDto) {}
