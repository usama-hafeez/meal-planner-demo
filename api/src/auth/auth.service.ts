import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities';

/**
 * Demo auth: the seeded admin signs in with the demo password, then confirms a
 * one-time code. This is a portfolio demo — the OTP is not actually sent
 * anywhere and any 6-digit code is accepted.
 */
@Injectable()
export class AuthService {
  /** Fixed demo credential — clearly not a production secret. */
  static readonly DEMO_PASSWORD = 'demo1234';

  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    private readonly jwt: JwtService,
  ) {}

  async login(email: string, password: string) {
    const user = await this.users.findOne({ where: { email, role: 'admin', active: true } });
    if (!user || password !== AuthService.DEMO_PASSWORD) {
      throw new UnauthorizedException('Invalid credentials (demo hint: admin@mealplan.demo / demo1234)');
    }
    return {
      otpRequired: true,
      otpToken: await this.jwt.signAsync({ sub: user.id, stage: 'otp' }, { expiresIn: '10m' }),
    };
  }

  async verifyOtp(otpToken: string, code: string) {
    let payload: { sub: number; stage: string };
    try {
      payload = await this.jwt.verifyAsync(otpToken);
    } catch {
      throw new UnauthorizedException('OTP session expired — sign in again');
    }
    if (payload.stage !== 'otp' || !/^\d{6}$/.test(code)) {
      throw new UnauthorizedException('Enter any 6-digit code (demo mode)');
    }
    const user = await this.users.findOneByOrFail({ id: payload.sub });
    return {
      accessToken: await this.jwt.signAsync({ sub: user.id, email: user.email, role: user.role }),
      user: { id: user.id, firstName: user.firstName, lastName: user.lastName, email: user.email },
    };
  }
}
