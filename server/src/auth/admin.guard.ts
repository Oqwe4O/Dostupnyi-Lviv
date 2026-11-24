import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import { ADMIN_COOKIE } from './auth.constants';

@Injectable()
export class AdminGuard implements CanActivate {
    constructor(private readonly jwtService: JwtService) {}

    async canActivate(context: ExecutionContext) {
        const request = context.switchToHttp().getRequest<Request>();
        const cookies = request.cookies as Record<string, string | undefined>;
        const token = cookies[ADMIN_COOKIE];

        if (!token) {
            throw new UnauthorizedException();
        }

        try {
            await this.jwtService.verifyAsync(token);
            return true;
        } catch {
            throw new UnauthorizedException();
        }
    }
}