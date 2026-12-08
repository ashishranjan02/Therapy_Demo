import { BadRequestException, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { User, UserDocument } from '../schemas/user.schema';
import { ConsultantProfile } from '../schemas/consultant-profile.schema';
import { toPublicUser } from '../common/user.util';
import { LoginDto, RegisterDto, UpdateProfileDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private users: Model<User>,
    @InjectModel(ConsultantProfile.name) private profiles: Model<ConsultantProfile>,
    private jwt: JwtService,
  ) {}

  private sign(user: UserDocument) {
    return this.jwt.sign({ id: String(user._id) });
  }

  async withProfile(user: UserDocument) {
    const profile = user.role === 'consultant' ? await this.profiles.findOne({ user: user._id }) : null;
    return toPublicUser(user, profile);
  }

  // Public sign-up always creates a customer. Consultants and admin come from the seed script.
  async register(dto: RegisterDto) {
    const user = await this.users.create({ ...dto, role: 'customer' }); // duplicate email -> 409 via the filter
    return { token: this.sign(user), user: await this.withProfile(user) };
  }

  async login(dto: LoginDto) {
    const user = await this.users.findOne({ email: dto.email }).select('+password');
    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException('Email or password is incorrect');
    }
    if (!user.isActive) throw new ForbiddenException('This account has been deactivated');
    return { token: this.sign(user), user: await this.withProfile(user) };
  }

  async updateMe(current: UserDocument, dto: UpdateProfileDto) {
    const user = await this.users.findById(current._id).select('+password');

    if (dto.name !== undefined) user.name = dto.name;
    if (dto.phone !== undefined) user.phone = dto.phone;

    if (dto.newPassword) {
      if (!dto.currentPassword || !(await bcrypt.compare(dto.currentPassword, user.password))) {
        throw new BadRequestException('Current password is incorrect');
      }
      user.password = dto.newPassword; // hashed by the pre-save hook
    }
    await user.save();

    if (user.role === 'consultant') {
      const { specialization, bio, experience } = dto;
      const changes = Object.fromEntries(
        Object.entries({ specialization, bio, experience }).filter(([, v]) => v !== undefined),
      );
      if (Object.keys(changes).length) await this.profiles.updateOne({ user: user._id }, { $set: changes });
    }
    return this.withProfile(user);
  }
}
