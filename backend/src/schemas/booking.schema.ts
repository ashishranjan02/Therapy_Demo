import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MSchema, Types } from 'mongoose';
import { SLOT_TAKEN, STATUSES, Status } from '../common/constants';

@Schema({ timestamps: true })
export class Booking {
  @Prop({ type: MSchema.Types.ObjectId, ref: 'User', required: true }) customer: Types.ObjectId;
  @Prop({ type: MSchema.Types.ObjectId, ref: 'User', required: true }) consultant: Types.ObjectId;
  @Prop({ required: true }) date: string; // YYYY-MM-DD
  @Prop({ required: true }) timeSlot: string; // HH:mm
  @Prop({ type: String, enum: [...STATUSES], default: 'pending' }) status: Status;
  @Prop({ default: '', maxlength: 500 }) notes: string;
}

export type BookingDocument = HydratedDocument<Booking>;
export const BookingSchema = SchemaFactory.createForClass(Booking);

// Prevents double booking, even if two people click at the same moment
BookingSchema.index(
  { consultant: 1, date: 1, timeSlot: 1 },
  { unique: true, partialFilterExpression: { status: { $in: SLOT_TAKEN } } },
);
