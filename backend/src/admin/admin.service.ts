import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../schemas/user.schema';
import { ConsultantProfile } from '../schemas/consultant-profile.schema';
import { Booking } from '../schemas/booking.schema';
import { OPEN_STATUSES } from '../common/constants';

@Injectable()
export class AdminService {
  constructor(
    @InjectModel(User.name) private users: Model<User>,
    @InjectModel(ConsultantProfile.name) private profiles: Model<ConsultantProfile>,
    @InjectModel(Booking.name) private bookings: Model<Booking>,
  ) {}

  async stats() {
    const [activeConsultants, registeredPatients, activePatientIds, totalBookings, byStatus] = await Promise.all([
      this.users.countDocuments({ role: 'consultant', isActive: true }),
      this.users.countDocuments({ role: 'customer', isActive: true }),
      this.bookings.distinct('customer', { status: { $in: OPEN_STATUSES } }),
      this.bookings.countDocuments(),
      this.bookings.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    ]);
    return {
      activeConsultants,
      registeredPatients,
      activePatients: activePatientIds.length, // patients with an open booking
      totalBookings,
      byStatus: Object.fromEntries(byStatus.map((s: any) => [s._id, s.count])),
    };
  }

  async consultants() {
    const [profiles, bookings] = await Promise.all([
      this.profiles.find().populate('user', 'name email phone isActive').lean() as Promise<any[]>,
      this.bookings.find().select('consultant customer').lean(),
    ]);
    const stats: Record<string, { patients: Set<string>; bookings: number }> = {};
    for (const b of bookings) {
      const k = String(b.consultant);
      stats[k] ??= { patients: new Set(), bookings: 0 };
      stats[k].patients.add(String(b.customer));
      stats[k].bookings++;
    }
    return profiles
      .filter((p) => p.user)
      .map((p) => ({
        id: p.user._id,
        name: p.user.name,
        email: p.user.email,
        phone: p.user.phone,
        isActive: p.user.isActive,
        specialization: p.specialization,
        patients: stats[String(p.user._id)]?.patients.size || 0,
        bookings: stats[String(p.user._id)]?.bookings || 0,
      }));
  }

  async patients() {
    const [customers, bookings] = await Promise.all([
      this.users.find({ role: 'customer' }).sort({ createdAt: -1 }).lean(),
      this.bookings.find().populate('consultant', 'name').sort({ date: -1, timeSlot: -1 }).lean() as Promise<any[]>,
    ]);
    const latest = new Map<string, any>();
    const counts: Record<string, number> = {};
    for (const b of bookings) {
      const k = String(b.customer);
      counts[k] = (counts[k] || 0) + 1;
      if (!latest.has(k)) latest.set(k, b); // newest first
    }
    return customers.map((c: any) => {
      const b = latest.get(String(c._id));
      return {
        id: c._id,
        name: c.name,
        email: c.email,
        phone: c.phone,
        isActive: c.isActive,
        bookings: counts[String(c._id)] || 0,
        status: b?.status || null,
        consultant: b?.consultant?.name || null,
        lastDate: b?.date || null,
      };
    });
  }

  allBookings() {
    return this.bookings
      .find()
      .populate('customer', 'name email')
      .populate('consultant', 'name')
      .sort({ date: -1, timeSlot: -1 })
      .lean();
  }

  async setActive(id: string, isActive: boolean) {
    const user = await this.users.findById(id);
    if (!user) throw new NotFoundException('User not found');
    if (user.role === 'admin') throw new BadRequestException('Admin accounts cannot be deactivated');
    user.isActive = isActive;
    await user.save();
    return { id: user._id, isActive: user.isActive };
  }
}
