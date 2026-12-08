import { applyDecorators, SetMetadata, UseGuards } from '@nestjs/common';
import { AuthGuard } from './auth.guard';
import { RolesGuard } from './roles.guard';
import { Role } from './constants';

export const ROLES_KEY = 'roles';

/** @Auth() = must be logged in. @Auth('admin') = must be logged in AND have that role. Works on a class or a method. */
export const Auth = (...roles: Role[]) =>
  applyDecorators(SetMetadata(ROLES_KEY, roles), UseGuards(AuthGuard, RolesGuard));
