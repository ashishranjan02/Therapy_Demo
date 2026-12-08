import { Transform, Type } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';

const clean = ({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value);
const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);

export class RegisterDto {
  @Transform(trim) @IsString() @MinLength(2, { message: 'Name is too short' }) name: string;
  @Transform(clean) @IsEmail({}, { message: 'Enter a valid email' }) email: string;
  @IsString() @MinLength(6, { message: 'Password needs at least 6 characters' }) password: string;
  @IsOptional() @Transform(trim) @IsString() phone?: string;
}

export class LoginDto {
  @Transform(clean) @IsEmail({}, { message: 'Enter a valid email' }) email: string;
  @IsString() @IsNotEmpty({ message: 'Enter your password' }) password: string;
}

export class UpdateProfileDto {
  @IsOptional() @Transform(trim) @IsString() @MinLength(2, { message: 'Name is too short' }) name?: string;
  @IsOptional() @Transform(trim) @IsString() phone?: string;
  @IsOptional() @Transform(trim) @IsString() @MinLength(2, { message: 'Specialization is too short' }) specialization?: string;
  @IsOptional() @Transform(trim) @IsString() @MaxLength(600, { message: 'Bio is too long' }) bio?: string;
  @IsOptional() @Type(() => Number) @IsNumber() @Min(0) @Max(60) experience?: number;
  @IsOptional() @IsString() currentPassword?: string;
  @IsOptional() @IsString() @MinLength(6, { message: 'New password needs at least 6 characters' }) newPassword?: string;
}
