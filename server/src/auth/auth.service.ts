import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(private readonly jwtService: JwtService) {}

    async login(dto: LoginDto) {
        const adminPassword = process.env.ADMIN_PASSWORD;

        if (!adminPassword || dto.password !== adminPassword) {
            throw new UnauthorizedException('Невірний пароль');
        }

        return await this.jwtService.signAsync({ role: 'admin' });
    }
}
