import { Global, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from '../schemas/user.schema';
import { ConsultantProfile, ConsultantProfileSchema } from '../schemas/consultant-profile.schema';
import { Booking, BookingSchema } from '../schemas/booking.schema';

// Global: every feature module can inject the three models without re-importing them
@Global()
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: ConsultantProfile.name, schema: ConsultantProfileSchema },
      { name: Booking.name, schema: BookingSchema },
    ]),
  ],
  exports: [MongooseModule],
})
export class DatabaseModule {}
