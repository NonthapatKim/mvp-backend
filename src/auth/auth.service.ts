// auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from '../entities/users.entity';
import { LoginGoogleDto } from './dto/login-google.dto';
import admin from './firebase';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async loginWithGoogle({ id_token }: LoginGoogleDto) {
    try {
      const decoded = await admin.auth().verifyIdToken(id_token);

      const { email, name } = decoded;

      if (!email) throw new UnauthorizedException('Invalid token');

      let user = await this.userRepository.findOne({ where: { email } });

      let firstName = '';
      let lastName = '';
      if (typeof name === 'string') {
        const nameParts = name.split(' ');
        firstName = nameParts[0] || '';
        lastName = nameParts[1] || '';
      }

      if (!user) {
        user = this.userRepository.create({
          email,
          first_name: firstName,
          last_name: lastName,
          phone_number: null,
        });
        await this.userRepository.save(user);
      }

      const token = this.jwtService.sign({
        sub: user.user_id,
        email: user.email,
      });

      return { token, user };
    } catch (error) {
      console.error('Firebase verifyIdToken error:', error);
      throw new UnauthorizedException('Invalid or expired Firebase token');
    }
  }

  async getUserById(user_id: string) {
    return this.userRepository.findOne({
      where: { user_id },
    });
  }
}
