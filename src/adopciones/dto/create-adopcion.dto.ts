import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateAdopcionDto {
  @IsNumber()
  perroId: number;

  @IsOptional()
  @IsString()
  mensaje?: string;
}
