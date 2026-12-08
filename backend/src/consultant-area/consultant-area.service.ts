import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Booking } from '../schemas/booking.schema';
import { UserDocument } from '../schemas/user.schema';

@Injectable()
export class ConsultantAreaService {
  constructor(@InjectModel(Booking.name) private bookings: Model<Booking>) {}

  private forConsultant(user: UserDocument): Promise<any[]> {
    return this.bookings
      .find({ consultant: user._id })
      .populate('customer', 'name email phone')
      .sort({ date: -1, timeSlot: -1 }) // newest first
      .lean();
  }

  schedule(user: UserDocument) {
    return this.forConsultant(user);
  }

  // Patients grouped, each with latest status + full history
  async patients(user: UserDocument) {
    const list = await this.forConsultant(user);
    const map = new Map<string, any>();
    for (const b of list) {
      if (!b.customer) continue;
      const key = String(b.customer._id);
      if (!map.has(key)) {
        map.set(key, {
          id: key,
          name: b.customer.name,
          email: b.customer.email,
          phone: b.customer.phone,
          status: b.status, // first one seen = latest
          lastDate: b.date,
          bookings: [],
        });
      }
      map.get(key).bookings.push(b);
    }
    return [...map.values()];
  }
}
