import { IsString } from 'class-validator';

export class UserDto {
  @IsString({ message: 'Le nom est obligatoire et doit être une chaîne de caractères' })
  name: string;

  @IsString({ message: 'La photo est obligatoire et doit être une chaîne de caractères' })
  photo: string;
}