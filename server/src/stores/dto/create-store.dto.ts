import {
  IsString,
  IsOptional,
  IsBoolean,
  IsEmail,
  IsNotEmpty,
} from 'class-validator';

export class CreateStoreDto {
  // Store Identity

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  code: string;

  @IsString()
  type: string;

  @IsString()
  status: string;

  @IsString()
  currency: string;

  // Location

  @IsString()
  @IsNotEmpty()
  addressLine1: string;

  @IsOptional()
  @IsString()
  addressLine2?: string;

  @IsString()
  city: string;

  @IsString()
  country: string;

  @IsOptional()
  @IsString()
  poBox?: string;

  @IsOptional()
  @IsString()
  mapsLink?: string;

  // Contact Info

  @IsString()
  storePhone: string;

  @IsOptional()
  @IsEmail()
  storeEmail?: string;

  @IsOptional()
  @IsString()
  managerName?: string;

  @IsOptional()
  @IsString()
  managerPhone?: string;

  // Operating Hours

  @IsString()
  openingTime: string;

  @IsString()
  closingTime: string;

  @IsString()
  workingDays: string;

  // Billing

  @IsBoolean()
  vatRegistered: boolean;

  @IsOptional()
  @IsString()
  vatNumber?: string;

  // Internal Notes

  @IsOptional()
  @IsString()
  notes?: string;
}
