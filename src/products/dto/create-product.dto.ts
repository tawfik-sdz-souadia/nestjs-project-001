import { Type } from 'class-transformer';
import { IsString, IsNumber, IsOptional, IsBoolean, MinLength, Min, IsNotEmpty } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @MinLength(3, { message: 'Name must be at least 3 characters long' })
  @IsNotEmpty()
  name: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'Price must be a number with maximum 2 decimal places' })
  @Min(0, { message: 'Price must be greater than or equal to 0' })
  price: number;

  @IsString()
  @IsNotEmpty()
  sku: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @Min(0, { message: 'Stock must be greater than or equal to 0' })
  @IsOptional()
  stock?: number;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
