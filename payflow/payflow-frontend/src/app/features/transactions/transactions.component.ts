import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { TransactionService } from '../../core/services/transaction.service';
import { Transaction, TransactionPage } from '../../shared/models/transaction.models';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.scss']
})
export class TransactionsComponent implements OnInit {
  transactions: Transaction[] = [];
  page = 0;
  pageSize = 20;
  totalPages = 0;
  totalElements = 0;
  loading = true;
  errorMessage = '';
  filterType = '';

  private userId = '';

  constructor(
    private authService: AuthService,
    private transactionService: TransactionService
  ) {}

  ngOnInit(): void {
    this.userId = this.authService.getCurrentUser()?.id ?? '';
    if (this.userId) {
      this.loadTransactions();
    }
  }

  loadTransactions(): void {
    this.loading = true;
    this.errorMessage = '';

    this.transactionService.getHistory(this.userId, this.page, this.pageSize).subscribe({
      next: (data: TransactionPage) => {
        this.transactions = data.content ?? [];
        this.totalPages = data.totalPages ?? 0;
        this.totalElements = data.totalElements ?? 0;
        this.loading = false;
      },
      error: err => {
        this.errorMessage = err.error?.message || 'Failed to load transactions.';
        this.loading = false;
      }
    });
  }

  goToPage(p: number): void {
    if (p < 0 || p >= this.totalPages) return;
    this.page = p;
    this.loadTransactions();
  }

  /** Returns the transaction type from the current user's perspective.
   *  A SEND recorded by the backend appears as RECEIVE for the recipient. */
  effectiveType(tx: Transaction): string {
    if (tx.type === 'TOP_UP' || (tx.type as string) === 'TOPUP') return 'TOP_UP';
    if (tx.senderId === this.userId && tx.receiverId === this.userId) return 'TOP_UP';
    if (tx.receiverId === this.userId && tx.type === 'SEND') return 'RECEIVE';
    return tx.type;
  }

  get filteredTransactions(): Transaction[] {
    if (!this.filterType) return this.transactions;
    return this.transactions.filter(t => this.effectiveType(t) === this.filterType);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i);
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
    return type === 'SEND' ? '−' : '+';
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

  isDebitForUser(tx: Transaction): boolean {
    return this.effectiveType(tx) === 'SEND';
  }
}
