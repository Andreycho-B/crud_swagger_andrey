import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsEmail,
  IsOptional,
  IsInt,
  Min,
  MaxLength,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ description: 'Nombre del usuario', example: 'Andrey' })
  @IsString()
  @MaxLength(100)
  name: string;

  @ApiProperty({
    description: 'Correo electrónico',
    example: 'andrey@example.com',
  })
  @IsEmail()
  @MaxLength(255)
  email: string;

  @ApiProperty({
    description: 'Edad del usuario',
    example: 25,
    required: false,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  age?: number;
}
