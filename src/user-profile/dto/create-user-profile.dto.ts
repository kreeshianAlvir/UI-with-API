import {
  IsString,
  IsNumber,
  IsArray,
  IsOptional,
  IsNotEmpty,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateUserProfileDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  email: string;

  @IsNumber()
  @Type(() => Number)
  @IsNotEmpty()
  age: number;

  @IsArray()
  @IsOptional()
  @IsString({ each: true })
  hobbies: string[];

  @IsString()
  @IsNotEmpty()
  departmentId: string;
}
