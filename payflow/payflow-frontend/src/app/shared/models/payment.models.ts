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
