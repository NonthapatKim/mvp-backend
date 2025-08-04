import { IsString } from 'class-validator';

export class LoginGoogleDto {
  @IsString()
  id_token: string; // จาก frontend
}
