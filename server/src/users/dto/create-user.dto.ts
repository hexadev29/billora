import {
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
  IsDateString,
} from 'class-validator';

export const createUserDtoExample: CreateUserDto = {
  name: 'Sarah Al Maktoum',
  email: 'sarah@billora.ae',
  phone: '+971501234567',
  dob: '1992-04-18',
  documentType: 'emirates_id',
  documentId: '784198765432109',
  role: 'SHOP_USER',
  status: 'Active',
  perms: 13,
};

export class CreateUserDto {
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsDateString()
  dob?: string;

  @IsOptional()
  @IsString()
  documentType?: string;

  @IsOptional()
  @IsString()
  documentId?: string;

  @IsString()
  role: string;

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsInt()
  perms?: number;
}
