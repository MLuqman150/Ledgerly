import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private usersService: UsersService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'ledgerly-secret-key-development',
    });
  }

  async validate(payload: any) {
    const user = await this.usersService.user({ id: payload.sub });
    if (!user) {
      throw new UnauthorizedException();
    }
    // Return the user without the password
    const { password, ...result } = user;
    return result;
  }
}
