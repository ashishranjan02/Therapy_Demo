import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ConsultantProfile } from '../schemas/consultant-profile.schema';
import { Booking } from '../schemas/booking.schema';
import { SLOT_TAKEN } from '../common/constants';

const card = (p: any) => ({
  id: p.user._id,
  name: p.user.name,
  specialization: p.specialization,
  bio: p.bio,
  experience: p.experience,
  slots: p.slots,
});

@Injectable()
export class ConsultantsService {
  constructor(
    @InjectModel(ConsultantProfile.name) private profiles: Model<ConsultantProfile>,
    @InjectModel(Booking.name) private bookings: Model<Booking>,
  ) {}

  async list() {
    const all: any[] = await this.profiles.find().populate('user', 'name isActive').lean();
    return all.filter((p) => p.user?.isActive).map(card);
  }

  async one(id: string) {
    const p: any = await this.profiles.findOne({ user: id }).populate('user', 'name isActive').lean();
    if (!p || !p.user?.isActive) throw new NotFoundException('Consultant not found');
    return card(p);
  }

  async availability(id: string, date: string) {
    const taken = await this.bookings.find({ consultant: id, date, status: { $in: SLOT_TAKEN } }).select('timeSlot');
    return { date, booked: taken.map((b) => b.timeSlot) };
  }
}
