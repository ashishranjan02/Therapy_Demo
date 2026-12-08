import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../schemas/user.schema';

// Verifies the JWT, loads the user and attaches it to req.user
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwt: JwtService, @InjectModel(User.name) private users: Model<User>) {}

  async canActivate(ctx: ExecutionContext) {
    const req = ctx.switchToHttp().getRequest();
    const header: string = req.headers.authorization || '';
    if (!header.startsWith('Bearer ')) throw new UnauthorizedException('Please log in to continue');

    let payload: { id: string };
    try {
      payload = await this.jwt.verifyAsync(header.slice(7));
    } catch {
      throw new UnauthorizedException('Session expired. Please log in again');
    }
    const user = await this.users.findById(payload.id);
    if (!user || !user.isActive) throw new UnauthorizedException('Account not found or deactivated');
    req.user = user;
    return true;
  }
}
