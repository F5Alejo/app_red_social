import {PartialType} from '@nestjs/mapped-types';
import { CreateRoleDto } from './create-publicaciones-dto';

/**
 * DTO paa actualizar un rol
 * PartialType conviete todas las propiedades
 * CreateRoledDTO campos en opcionales
 */

export class UpdateRoleDto extends PartialType(
    CreateRoleDto,
){}