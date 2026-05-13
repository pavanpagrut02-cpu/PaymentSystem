import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { QrService } from '../../core/services/qr.service';
import { UserService } from '../../core/services/user.service';
import { ToastService } from '../../core/services/toast.service';
import { QrCodeResponse } from '../../shared/models/qr.models';
import { UserProfile } from '../../shared/models/auth.models';

type QrTab = 'my-qr' | 'scan';

@Component({
  selector: 'app-qr-code',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './qr-code.component.html',
  styleUrls: ['./qr-code.component.scss']
})
export class QrCodeComponent implements OnInit {
  activeTab: QrTab = 'my-qr';

  qrData: QrCodeResponse | null = null;
  qrLoading = false;
  qrError = '';

  scanForm!: FormGroup;
  scannedUser: UserProfile | null = null;
  scanLoading = false;
  scanError = '';
  scanDone = false;

  currentUser: UserProfile | null = null;

  constructor(
    private authService: AuthService,
    private qrService: QrService,
    private userService: UserService,
    private toastService: ToastService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();

    this.scanForm = this.fb.group({
      qrData: ['', [Validators.required]]
    });

    // Auto-load the QR code
    this.loadMyQr();
  }

  setTab(tab: QrTab): void {
    this.activeTab = tab;
    this.scannedUser = null;
    this.scanError = '';
    this.scanDone = false;
  }

  loadMyQr(): void {
    if (!this.currentUser?.id) return;
    this.qrLoading = true;
    this.qrError = '';

    this.qrService.generateQr(this.currentUser.id).subscribe({
      next: data => {
        this.qrData = data;
        this.qrLoading = false;
      },
      error: err => {
        this.qrError = err.error?.message || 'Failed to generate QR code.';
        this.qrLoading = false;
      }
    });
  }

  copyUserId(): void {
    if (this.currentUser?.id) {
      navigator.clipboard.writeText(this.currentUser.id).then(() => {
        this.toastService.success('User ID copied to clipboard!');
      });
    }
  }

  copyQrData(): void {
    if (this.qrData?.qrData) {
      navigator.clipboard.writeText(this.qrData.qrData).then(() => {
        this.toastService.success('QR data copied!');
      });
    }
  }

  onScanQr(): void {
    if (this.scanForm.invalid) {
      this.scanForm.markAllAsTouched();
      return;
    }

    this.scanLoading = true;
    this.scannedUser = null;
    this.scanError = '';
    this.scanDone = false;

    const qrData = this.scanForm.get('qrData')?.value?.trim();

    this.qrService.scanQr({ qrData }).subscribe({
      next: result => {
        this.scanLoading = false;
        this.scanDone = true;

        if (result?.id) {
          this.userService.getUserById(result.id).subscribe({
            next: user => {
              this.scannedUser = user;
              this.toastService.info(`Found user: ${user.name}`);
            },
            error: () => {
              this.scannedUser = {
                id: result.id,
                name: result.name ?? 'Unknown User',
                email: result.email ?? '',
                phone: '',
                role: ''
              };
            }
          });
        }
      },
      error: err => {
        this.scanLoading = false;
        this.scanError = err.error?.message || 'Invalid QR data. Please try again.';
      }
    });
  }

  get qrImageSrc(): string {
    if (!this.qrData?.qrImageBase64) return '';
    const base64 = this.qrData.qrImageBase64;
    return base64.startsWith('data:') ? base64 : `data:image/png;base64,${base64}`;
  }

  getInitial(name?: string): string {
    return (name ?? '').charAt(0).toUpperCase() || '?';
  }
}
