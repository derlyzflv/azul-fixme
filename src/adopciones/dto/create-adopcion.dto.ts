import { IsOptional, IsString } from 'class-validator';

export class CreateAdopcionDto {
  @IsString()
  perroId: number;

  @IsOptional()
  @IsString()
  mensaje?: string;
}
