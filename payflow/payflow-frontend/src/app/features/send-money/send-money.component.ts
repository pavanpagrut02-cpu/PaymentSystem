import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  AbstractControl
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { PaymentService } from '../../core/services/payment.service';
import { QrService } from '../../core/services/qr.service';
import { UserService } from '../../core/services/user.service';
import { ToastService } from '../../core/services/toast.service';
import { PaymentResponse } from '../../shared/models/payment.models';
import { UserProfile } from '../../shared/models/auth.models';

type SendTab = 'manual' | 'qr';

@Component({
  selector: 'app-send-money',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './send-money.component.html',
  styleUrls: ['./send-money.component.scss']
})
export class SendMoneyComponent implements OnInit {
  activeTab: SendTab = 'manual';

  sendForm!: FormGroup;
  qrScanForm!: FormGroup;

  loading = false;
  qrLoading = false;
  lookupLoading = false;

  result: PaymentResponse | null = null;
  errorMessage = '';

  scannedUser: UserProfile | null = null;
  qrError = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private paymentService: PaymentService,
    private qrService: QrService,
    private userService: UserService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.sendForm = this.fb.group({
      receiverId: ['', [Validators.required, Validators.pattern(
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
      )]],
      amount: [null, [Validators.required, Validators.min(1)]],
      description: ['']
    });

    this.qrScanForm = this.fb.group({
      qrData: ['', [Validators.required]],
      amount: [null, [Validators.required, Validators.min(1)]],
      description: ['']
    });
  }

  get f(): { [key: string]: AbstractControl } {
    return this.sendForm.controls;
  }

  get qf(): { [key: string]: AbstractControl } {
    return this.qrScanForm.controls;
  }

  setTab(tab: SendTab): void {
    this.activeTab = tab;
    this.result = null;
    this.errorMessage = '';
    this.scannedUser = null;
    this.qrError = '';
  }

  lookupReceiver(): void {
    const id = this.sendForm.get('receiverId')?.value;
    if (!id || this.sendForm.get('receiverId')?.invalid) return;
    // Could add a lookup display — kept simple here
  }

  onSendManual(): void {
    if (this.sendForm.invalid) {
      this.sendForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.result = null;

    this.paymentService.sendMoney(this.sendForm.value).subscribe({
      next: res => {
        this.result = res;
        this.loading = false;
        this.toastService.success(`₹${res.amount} sent to ${res.receiverName} successfully!`);
        this.sendForm.reset();
      },
      error: err => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Payment failed. Please try again.';
        this.toastService.error(this.errorMessage);
      }
    });
  }

  onScanQr(): void {
    const qrData = this.qrScanForm.get('qrData')?.value?.trim();
    if (!qrData) return;

    this.qrLoading = true;
    this.scannedUser = null;
    this.qrError = '';

    this.qrService.scanQr({ qrData }).subscribe({
      next: result => {
        this.qrLoading = false;
        if (result?.id) {
          this.userService.getUserById(result.id).subscribe({
            next: user => {
              this.scannedUser = user;
              this.qrScanForm.patchValue({ qrData: result.id });
            },
            error: () => {
              this.scannedUser = { id: result.id, name: result.name ?? 'User', email: result.email ?? '', phone: '', role: '' };
            }
          });
        }
      },
      error: err => {
        this.qrLoading = false;
        this.qrError = err.error?.message || 'Invalid QR code. Please try again.';
      }
    });
  }

  onSendViaQr(): void {
    if (this.qrScanForm.invalid) {
      this.qrScanForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.result = null;

    const payload = {
      receiverId: this.qrScanForm.get('qrData')?.value,
      amount: this.qrScanForm.get('amount')?.value,
      description: this.qrScanForm.get('description')?.value
    };

    this.paymentService.sendMoney(payload).subscribe({
      next: res => {
        this.result = res;
        this.loading = false;
        this.toastService.success(`₹${res.amount} sent to ${res.receiverName} successfully!`);
        this.qrScanForm.reset();
        this.scannedUser = null;
      },
      error: err => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Payment failed. Please try again.';
        this.toastService.error(this.errorMessage);
      }
    });
  }

  formatAmount(amount: number): string {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  }

  getInitial(name?: string): string {
    return (name ?? '').charAt(0).toUpperCase() || '?';
  }

  resetResult(): void {
    this.result = null;
    this.scannedUser = null;
    this.errorMessage = '';
  }
}
