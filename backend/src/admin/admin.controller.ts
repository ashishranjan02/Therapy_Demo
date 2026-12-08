import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import { AdminService } from './admin.service';
import { SetActiveDto } from '../bookings/dto/booking.dto';
import { Auth } from '../common/roles.decorator';

@Auth('admin') // whole controller is admin-only
@Controller('admin')
export class AdminController {
  constructor(private service: AdminService) {}

  @Get('stats') stats() { return this.service.stats(); }
  @Get('consultants') consultants() { return this.service.consultants(); }
  @Get('patients') patients() { return this.service.patients(); }
  @Get('bookings') bookings() { return this.service.allBookings(); }

  @Patch('users/:id/active')
  setActive(@Param('id') id: string, @Body() dto: SetActiveDto) { return this.service.setActive(id, dto.isActive); }
}
