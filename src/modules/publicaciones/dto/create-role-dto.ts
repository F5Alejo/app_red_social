import {
    IsDateString,
    IsNotEmpty,
    IsString,
    MaxLength,
    MinLength,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';
export class CreateRoleDto {
    @ApiProperty({
        example: 'Administrador',
    })
    @IsString()
    @IsNotEmpty()
    nombre!: string;

}
    