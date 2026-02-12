import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('users')
export class User {
  @ApiProperty({ description: 'ID único del usuario', example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Nombre del usuario', example: 'Andrey' })
  @Column({ length: 100 })
  name: string;

  @ApiProperty({
    description: 'Correo electrónico',
    example: 'andrey@example.com',
  })
  @Column({ unique: true, length: 255 })
  email: string;

  @ApiProperty({ description: 'Edad del usuario', example: 25 })
  @Column({ type: 'int', nullable: true })
  age: number;

  @ApiProperty({ description: 'Fecha de creación' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de actualización' })
  @UpdateDateColumn()
  updatedAt: Date;
}
