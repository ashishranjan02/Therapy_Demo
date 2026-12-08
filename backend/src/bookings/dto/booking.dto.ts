import { Transform } from 'class-transformer';
import { IsBoolean, IsIn, IsNotEmpty, IsOptional, IsString, Matches, MaxLength } from 'class-validator';
import { STATUSES } from '../../common/constants';

export class CreateBookingDto {
  @IsString() @IsNotEmpty({ message: 'Choose a consultant' }) consultantId: string;
  @IsString() @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'Choose a date' }) date: string;
  @IsString() @IsNotEmpty({ message: 'Choose a time slot' }) timeSlot: string;
  @IsOptional() @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value)) @IsString() @MaxLength(500) notes?: string;
}

export class UpdateStatusDto {
  @IsIn([...STATUSES], { message: 'Invalid status' }) status: string;
}

export class SetActiveDto {
  @IsBoolean() isActive: boolean;
}
