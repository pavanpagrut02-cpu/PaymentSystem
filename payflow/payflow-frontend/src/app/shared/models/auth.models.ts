export interface RegisterRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  tokenType: string;
  expiresIn: number;
  email: string;
  name: string;
  role: string;
}

export interface WalletInfo {
  id: string;
  userId: string;
  balance: number;
  currency: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  createdAt?: string;
  wallet?: WalletInfo;
}
