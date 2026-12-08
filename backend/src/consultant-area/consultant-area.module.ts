import { Module } from '@nestjs/common';
import { ConsultantAreaController } from './consultant-area.controller';
import { ConsultantAreaService } from './consultant-area.service';

@Module({ controllers: [ConsultantAreaController], providers: [ConsultantAreaService] })
export class ConsultantAreaModule {}
