import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Booking } from '../schemas/booking.schema';
import { ConsultantProfile } from '../schemas/consultant-profile.schema';
import { UserDocument } from '../schemas/user.schema';
import { CreateBookingDto } from './dto/booking.dto';

@Injectable()
export class BookingsService {
  constructor(
    @InjectModel(Booking.name) private bookings: Model<Booking>,
    @InjectModel(ConsultantProfile.name) private profiles: Model<ConsultantProfile>,
  ) {}

  async create(user: UserDocument, dto: CreateBookingDto) {
    const today = new Date().toISOString().slice(0, 10);
    if (dto.date < today) throw new BadRequestException('Choose a date that is not in the past');

    const profile = await this.profiles.findOne({ user: dto.consultantId });
    if (!profile) throw new NotFoundException('Consultant not found');
    if (!profile.slots.includes(dto.timeSlot)) throw new BadRequestException('That time is not offered');

    // The unique index rejects double bookings (turned into a 409 by the exception filter)
    return this.bookings.create({
      customer: user._id,
      consultant: dto.consultantId,
      date: dto.date,
      timeSlot: dto.timeSlot,
      notes: dto.notes || '',
    });
  }

  // Customer sees only their own bookings
  async mine(user: UserDocument) {
    const list: any[] = await this.bookings
      .find({ customer: user._id })
      .populate('consultant', 'name email')
      .sort({ date: -1, timeSlot: -1 })
      .lean();

    const ids = [...new Set(list.map((b) => String(b.consultant?._id)).filter(Boolean))];
    const profiles = await this.profiles.find({ user: { $in: ids } });
    const spec = Object.fromEntries(profiles.map((p) => [String(p.user), p.specialization]));
    return list.map((b) => ({ ...b, specialization: spec[String(b.consultant?._id)] || '' }));
  }

  async cancel(user: UserDocument, id: string) {
    const booking = await this.bookings.findOne({ _id: id, customer: user._id });
    if (!booking) throw new NotFoundException('Booking not found');
    if (['completed', 'cancelled', 'in-progress'].includes(booking.status)) {
      throw new BadRequestException(`A ${booking.status} booking cannot be cancelled`);
    }
    booking.status = 'cancelled';
    return booking.save();
  }

  // Consultant updates only THEIR OWN bookings. Admin sees it because it is the same document.
  async setStatus(user: UserDocument, id: string, status: string) {
    const booking = await this.bookings.findOne({ _id: id, consultant: user._id });
    if (!booking) throw new NotFoundException('Booking not found');
    booking.status = status as Booking['status'];
    return booking.save();
  }
}
