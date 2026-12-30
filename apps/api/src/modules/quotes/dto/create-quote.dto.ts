import { IsEmail, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateQuoteDto {
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  fullName!: string;

  @IsEmail()
  @MaxLength(180)
  email!: string;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  companyName?: string;

  @IsString()
  @MinLength(2)
  @MaxLength(120)
  serviceType!: string;

  @IsOptional()
  @IsString()
  @MaxLength(80)
  budget?: string;

  @IsString()
  @MinLength(20)
  @MaxLength(6000)
  description!: string;
}
