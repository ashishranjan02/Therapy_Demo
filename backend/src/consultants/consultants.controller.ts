import { Controller, Get, Param, Query } from '@nestjs/common';
import { IsString, Matches } from 'class-validator';
import { ConsultantsService } from './consultants.service';

class AvailabilityQuery {
  @IsString() @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'Invalid date' }) date: string;
}

// Public: no @Auth() here
@Controller('consultants')
export class ConsultantsController {
  constructor(private service: ConsultantsService) {}

  @Get() list() { return this.service.list(); }
  @Get(':id') one(@Param('id') id: string) { return this.service.one(id); }
  @Get(':id/availability') availability(@Param('id') id: string, @Query() q: AvailabilityQuery) {
    return this.service.availability(id, q.date);
  }
}
