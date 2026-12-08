import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MSchema, Types } from 'mongoose';
import { DEFAULT_SLOTS } from '../common/constants';

@Schema({ timestamps: true })
export class ConsultantProfile {
  @Prop({ type: MSchema.Types.ObjectId, ref: 'User', required: true, unique: true }) user: Types.ObjectId;
  @Prop({ required: true }) specialization: string;
  @Prop({ default: '' }) bio: string;
  @Prop({ default: 0 }) experience: number; // years
  @Prop({ type: [String], default: DEFAULT_SLOTS }) slots: string[];
}

export type ConsultantProfileDocument = HydratedDocument<ConsultantProfile>;
export const ConsultantProfileSchema = SchemaFactory.createForClass(ConsultantProfile);
