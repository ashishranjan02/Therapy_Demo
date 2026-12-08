import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AppModule } from './app.module';
import { User } from './schemas/user.schema';
import { ConsultantProfile } from './schemas/consultant-profile.schema';
import { Booking } from './schemas/booking.schema';

const day = (offset: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
};

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule, { logger: ['error'] });
  const users = app.get<Model<User>>(getModelToken(User.name));
  const profiles = app.get<Model<ConsultantProfile>>(getModelToken(ConsultantProfile.name));
  const bookings = app.get<Model<Booking>>(getModelToken(Booking.name));

  await Promise.all([users.deleteMany({}), profiles.deleteMany({}), bookings.deleteMany({})]);
  await users.syncIndexes();
  await bookings.syncIndexes();

  await users.create({ name: 'Site Admin', email: 'admin@demo.com', password: 'Admin@123', role: 'admin' });

  const data = [
    ['Dr. Anita Rao', 'anita@demo.com', 'Anxiety and stress', 12, 'Helps people who feel overwhelmed find steadier ground, with practical CBT techniques.'],
    ['Dr. Kabir Mehta', 'kabir@demo.com', 'Relationships and family', 9, 'Works with couples and families on communication and trust.'],
    ['Dr. Sara Thomas', 'sara@demo.com', 'Depression and grief', 15, 'A calm, patient approach for low mood, loss and life transitions.'],
    ['Dr. Vikram Nair', 'vikram@demo.com', 'Career and burnout', 7, 'Supports professionals dealing with burnout, pressure and big career decisions.'],
  ] as const;

  const consultants = [];
  for (const [name, email, specialization, experience, bio] of data) {
    const user = await users.create({ name, email, password: 'Consult@123', role: 'consultant', phone: '9800000000' });
    await profiles.create({ user: user._id, specialization, experience, bio });
    consultants.push(user);
  }

  const customers = [];
  for (const [name, email, phone] of [
    ['Riya Sharma', 'riya@demo.com', '9811111111'],
    ['Aman Verma', 'aman@demo.com', '9822222222'],
    ['Neha Gupta', 'neha@demo.com', '9833333333'],
  ]) {
    customers.push(await users.create({ name, email, phone, password: 'Customer@123', role: 'customer' }));
  }

  await bookings.create([
    { customer: customers[0]._id, consultant: consultants[0]._id, date: day(1), timeSlot: '10:00', status: 'confirmed', notes: 'Trouble sleeping before deadlines.' },
    { customer: customers[1]._id, consultant: consultants[0]._id, date: day(1), timeSlot: '11:00', status: 'pending' },
    { customer: customers[0]._id, consultant: consultants[0]._id, date: day(-7), timeSlot: '15:00', status: 'completed' },
    { customer: customers[2]._id, consultant: consultants[1]._id, date: day(2), timeSlot: '14:00', status: 'pending' },
    { customer: customers[1]._id, consultant: consultants[2]._id, date: day(0), timeSlot: '16:00', status: 'in-progress' },
  ]);

  console.log('Seeded. Logins:\n admin@demo.com / Admin@123\n anita@demo.com / Consult@123 (also kabir, sara, vikram)\n riya@demo.com / Customer@123 (also aman, neha)');
  await app.close();
}
seed();
