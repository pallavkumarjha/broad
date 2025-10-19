import { ApiService } from './api';
import type { AuthVerificationData } from '../store';
import {
  PHONE_VERIFICATION_ENDPOINT,
  OTP_VERIFY_ENDPOINT,
} from '../constants/auth';

type PhoneVerificationResponse = {
  message: string;
  isNewUser: boolean;
};

export class AuthService {
  static async requestPhoneVerification(phone: string): Promise<PhoneVerificationResponse> {
    return ApiService.post<PhoneVerificationResponse>(PHONE_VERIFICATION_ENDPOINT, { phone });
  }

  static async verifyOtp(phone: string, token: string): Promise<AuthVerificationData> {
    return ApiService.post<AuthVerificationData>(OTP_VERIFY_ENDPOINT, { phone, token });
  }
}
