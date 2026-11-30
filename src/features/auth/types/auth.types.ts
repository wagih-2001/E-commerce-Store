export type Gender = 'MALE' | 'FEMALE';

export interface SignupDto {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  gender?: Gender;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface VerifyEmailDto {
  email: string;
  confirmEmailOTP: string;
}

export interface ResendOtpDto {
  email: string;
}

export interface GoogleLoginDto {
  idToken: string;
}

export interface ForgotPasswordDto {
  email: string;
}

export interface ResetPasswordDto {
  email: string;
  otp: string;
  newPassword: string;
}

export interface AuthResponse {
  accessToken: string;
}

export interface AuthUser {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  gender?: Gender;
  confirmEmail?: Date | string;
  profilePic?: {
    secure_url: string;
    public_id: string;
  };
  googleProfilePic?: string;
  provider?: string;
}

export interface AuthSession {
  sessionId: string;
  userAgent?: string;
  ipAddress?: string;
  createdAt: string;
  expiresAt: string;
  lastUsedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message?: string;
  data?: T;
}
