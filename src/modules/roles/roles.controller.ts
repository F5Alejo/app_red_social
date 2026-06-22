import { Controller, Post, Body, Get, Param,Put,Patch,Delete } from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role-dto';
import { UpdateRoleDto } from './dto/update-role-dto';

@Controller('roles')
export class RolesController {
    constructor(
        private readonly rolesService: 
        RolesService,
    ){}
    /**
     * Crear Rol
     */
    @Post()
    create(
        @Body()
        dto: CreateRoleDto,
    ){
        return this.rolesService.create(dto);
}
/**
 * 
 *  Consultar roles 
 */
    @Get()
    findAll(){
        return this.rolesService.findAll();
    }
/**
 * consultar errores eliminados logicamente
 */
    @Get('inactivos')
    findInactive(){
        return this.rolesService.findInactive();
    }
/**
 * Consultar un rol por su id
 * 
 */
    @Get(':id')
    findOne(
        @Param('id') id: string
    ){
        return this.rolesService.findOne(id);
    }
/**
 * Actualizar un rol
 * 
 */
    @Put(':id')
    update(
        @Param('id') id: string,
        @Body() dto: UpdateRoleDto,
    ){
        return this.rolesService.update(id, dto);
    }
/**
 * Actualizacion parcial de un rol
 */
    @Patch(':id')
    partialUpdate(
        @Param('id') id: string,
        @Body() dto: UpdateRoleDto,
    ){
        return this.rolesService.partialUpdate(id, dto);
    }
/**
 * Restaurar un rol eliminado logicamente
 * 
 */
    @Patch(':id/restaurar')
    restore(
        @Param('id') id: string,
    ){
        return this.rolesService.restore(id);
    }

/**
 * Eliminar un rol
 * 
 */
    @Delete(':id')
    remove(
        @Param('id') 
        id: string
    ){
        return this.rolesService.remove(id);
    }

}
