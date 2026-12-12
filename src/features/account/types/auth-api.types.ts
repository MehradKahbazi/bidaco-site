export interface AuthUser {
  id: number;
  mobile: string | null;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  role: UserRole;
}

export interface AuthResult {
  user: AuthUser;
}

export interface AuthMethods {
  passwordLoginEnabled: boolean;
  passwordRegisterEnabled: boolean;
  otpLoginEnabled: boolean;
  otpRegisterEnabled: boolean;
  googleLoginEnabled: boolean;
  googleRegisterEnabled: boolean;
}

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  meta: unknown | null;
}

export interface LoginPasswordInput {
  email: string;
  password: string;
}

export interface RegisterPasswordInput {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface RequestOtpInput {
  mobile: string;
}

export interface VerifyOtpInput {
  mobile: string;
  code: string;
}

export interface GoogleLoginInput {
  credential: string;
}

export enum UserRole {
  CUSTOMER = "CUSTOMER",
  ADMIN = "ADMIN",
  STAFF = "STAFF",
}

/**
 * Defines the credentials required to change an account password.
 */
export interface ChangePasswordInput {
  currentPassword: string;
  newPassword: string;
}

/**
 * Represents the result of a successful password change.
 */
export interface ChangePasswordResult {
  changed: boolean;
}

/**
 * Represents the authenticated user's password configuration status.
 */
export interface PasswordStatus {
  hasPassword: boolean;
}

/**
 * Defines the new password required to enable password authentication.
 */
export interface SetPasswordInput {
  newPassword: string;
}

/**
 * Represents the result of successfully configuring a password.
 */
export interface SetPasswordResult {
  configured: boolean;
}
