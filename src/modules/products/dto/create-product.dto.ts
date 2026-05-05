/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @MaxLength(20)
  title: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsString()
  @IsOptional()
  description: string;
  @IsBoolean()
  inStock: boolean;
}
