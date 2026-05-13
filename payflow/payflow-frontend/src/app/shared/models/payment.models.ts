export interface SendMoneyRequest {
  receiverId: string;
  amount: number;
  description?: string;
}

export interface PaymentResponse {
  transactionId: string;
  senderId: string;
  receiverId: string;
  receiverName: string;
  amount: number;
  currency: string;
  status: string;
  description: string;
  timestamp: string;
}

export interface WalletResponse {
  userId: string;
  balance: number;
  currency: string;
}

export interface AddMoneyRequest {
  amount: number;
  description?: string;
}

export interface AddMoneyResponse {
  transactionId: string;
  userId: string;
  amountAdded: number;
  newBalance: number;
  currency: string;
  status: string;
  description: string;
  timestamp: string;
}
