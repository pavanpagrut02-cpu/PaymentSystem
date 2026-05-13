import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { PaymentService } from '../../core/services/payment.service';
import { TransactionService } from '../../core/services/transaction.service';
import { WalletResponse } from '../../shared/models/payment.models';
import { Transaction } from '../../shared/models/transaction.models';
import { UserProfile } from '../../shared/models/auth.models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  currentUser: UserProfile | null = null;
  wallet: WalletResponse | null = null;
  recentTransactions: Transaction[] = [];
  walletLoading = true;
  txLoading = true;
  walletError = '';

  constructor(
    private authService: AuthService,
    private paymentService: PaymentService,
    private transactionService: TransactionService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    if (this.currentUser?.id) {
      this.loadWallet(this.currentUser.id);
      this.loadRecentTransactions(this.currentUser.id);
    }
  }

  private loadWallet(userId: string): void {
    this.paymentService.getWalletByUserId(userId).subscribe({
      next: wallet => {
        this.wallet = wallet;
        this.walletLoading = false;
      },
      error: () => {
        this.walletError = 'Could not load wallet';
        this.walletLoading = false;
      }
    });
  }

  private loadRecentTransactions(userId: string): void {
    this.transactionService.getHistory(userId, 0, 5).subscribe({
      next: page => {
        this.recentTransactions = page.content ?? [];
        this.txLoading = false;
      },
      error: () => {
        this.txLoading = false;
      }
    });
  }

  get greeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }

  get firstName(): string {
    return this.currentUser?.name?.split(' ')?.[0] ?? '';
  }

  get formattedDate(): string {
    return new Date().toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  txIcon(type: string): string {
    const icons: Record<string, string> = {
      SEND: 'bi-arrow-up-right',
      RECEIVE: 'bi-arrow-down-left',
      REFUND: 'bi-arrow-counterclockwise',
      TOP_UP: 'bi-plus-circle',
      TOPUP: 'bi-plus-circle'
    };
    return icons[type] ?? 'bi-arrow-left-right';
  }

  txClass(type: string): string {
    if (type === 'RECEIVE') return 'receive';
    if (type === 'TOP_UP' || type === 'TOPUP') return 'top_up';
    return type === 'SEND' ? 'send' : 'receive';
  }

  txAmountClass(type: string, status?: string): string {
    if (status === 'FAILED') return 'neutral';
    return type === 'SEND' ? 'debit' : 'credit';
  }

  txAmountPrefix(type: string, status?: string): string {
    if (status === 'FAILED') return '';
    return type === 'SEND' ? '-' : '+';
  }

  effectiveType(tx: Transaction): string {
    if (tx.type === 'TOP_UP' || (tx.type as string) === 'TOPUP') return 'TOP_UP';
    if (tx.senderId === this.currentUser?.id && tx.receiverId === this.currentUser?.id) return 'TOP_UP';
    if (tx.receiverId === this.currentUser?.id && tx.type === 'SEND') return 'RECEIVE';
    return tx.type;
  }

  formatAmount(amount: number): string {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
