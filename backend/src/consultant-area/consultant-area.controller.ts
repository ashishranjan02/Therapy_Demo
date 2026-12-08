import { Controller, Get } from '@nestjs/common';
import { ConsultantAreaService } from './consultant-area.service';
import { Auth } from '../common/roles.decorator';
import { CurrentUser } from '../common/current-user.decorator';
import { UserDocument } from '../schemas/user.schema';

@Auth('consultant') // whole controller is consultant-only
@Controller('consultant')
export class ConsultantAreaController {
  constructor(private service: ConsultantAreaService) {}

  @Get('bookings') bookings(@CurrentUser() u: UserDocument) { return this.service.schedule(u); }
  @Get('patients') patients(@CurrentUser() u: UserDocument) { return this.service.patients(u); }
}
