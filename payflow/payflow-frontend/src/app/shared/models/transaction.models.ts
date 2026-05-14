export type TransactionType = 'SEND' | 'RECEIVE' | 'REFUND' | 'TOP_UP';
export type TransactionStatus = 'SUCCESS' | 'FAILED' | 'PENDING';

export interface Transaction {
  id: string;
  senderId: string;
  receiverId: string;
  senderName?: string;
  receiverName?: string;
  amount: number;
  description: string;
  type: TransactionType;
  status: TransactionStatus;
  referenceId?: string;
  createdAt: string;
}

export interface TransactionPage {
  content: Transaction[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
}
