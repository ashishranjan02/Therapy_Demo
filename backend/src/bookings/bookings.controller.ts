import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto, UpdateStatusDto } from './dto/booking.dto';
import { Auth } from '../common/roles.decorator';
import { CurrentUser } from '../common/current-user.decorator';
import { UserDocument } from '../schemas/user.schema';

@Controller('bookings')
export class BookingsController {
  constructor(private service: BookingsService) {}

  @Auth('customer') @Post()
  create(@CurrentUser() u: UserDocument, @Body() dto: CreateBookingDto) { return this.service.create(u, dto); }

  @Auth('customer') @Get('my')
  mine(@CurrentUser() u: UserDocument) { return this.service.mine(u); }

  @Auth('customer') @Patch(':id/cancel')
  cancel(@CurrentUser() u: UserDocument, @Param('id') id: string) { return this.service.cancel(u, id); }

  @Auth('consultant') @Patch(':id/status')
  status(@CurrentUser() u: UserDocument, @Param('id') id: string, @Body() dto: UpdateStatusDto) {
    return this.service.setStatus(u, id, dto.status);
  }
}
