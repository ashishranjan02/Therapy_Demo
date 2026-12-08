import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { ConsultantsModule } from './consultants/consultants.module';
import { BookingsModule } from './bookings/bookings.module';
import { ConsultantAreaModule } from './consultant-area/consultant-area.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({ uri: config.get<string>('MONGO_URI') }),
    }),
    DatabaseModule,
    AuthModule,
    ConsultantsModule,
    BookingsModule,
    ConsultantAreaModule,
    AdminModule,
  ],
})
export class AppModule {}
