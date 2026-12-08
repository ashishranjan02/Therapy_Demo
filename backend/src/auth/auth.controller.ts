import { Body, Controller, Get, Patch, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto, UpdateProfileDto } from './dto/auth.dto';
import { Auth } from '../common/roles.decorator';
import { CurrentUser } from '../common/current-user.decorator';
import { UserDocument } from '../schemas/user.schema';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('register') register(@Body() dto: RegisterDto) { return this.auth.register(dto); }
  @Post('login') login(@Body() dto: LoginDto) { return this.auth.login(dto); }

  @Auth() @Get('me') me(@CurrentUser() user: UserDocument) { return this.auth.withProfile(user); }
  @Auth() @Patch('me') update(@CurrentUser() user: UserDocument, @Body() dto: UpdateProfileDto) {
    return this.auth.updateMe(user, dto);
  }
}
