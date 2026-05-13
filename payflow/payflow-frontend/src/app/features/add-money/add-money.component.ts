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
import { PaymentService } from '../../core/services/payment.service';
import { ToastService } from '../../core/services/toast.service';
import { AddMoneyResponse } from '../../shared/models/payment.models';

const PRESET_AMOUNTS = [100, 500, 1000, 2000, 5000, 10000];

@Component({
  selector: 'app-add-money',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './add-money.component.html',
  styleUrls: ['./add-money.component.scss']
})
export class AddMoneyComponent implements OnInit {
  addMoneyForm!: FormGroup;
  loading = false;
  result: AddMoneyResponse | null = null;
  errorMessage = '';
  presetAmounts = PRESET_AMOUNTS;

  constructor(
    private fb: FormBuilder,
    private paymentService: PaymentService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.addMoneyForm = this.fb.group({
      amount: [null, [Validators.required, Validators.min(1), Validators.max(100000)]],
      description: ['']
    });
  }

  get f(): { [key: string]: AbstractControl } {
    return this.addMoneyForm.controls;
  }

  selectPreset(amount: number): void {
    this.addMoneyForm.patchValue({ amount });
    this.addMoneyForm.get('amount')?.markAsTouched();
  }

  onSubmit(): void {
    if (this.addMoneyForm.invalid) {
      this.addMoneyForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.result = null;

    const { amount, description } = this.addMoneyForm.value;

    this.paymentService.addMoney({ amount, description: description || undefined }).subscribe({
      next: (response) => {
        this.result = response;
        this.loading = false;
        this.toastService.show('Money added to wallet successfully!', 'success');
      },
      error: (err) => {
        this.errorMessage = err?.error?.message ?? 'Failed to add money. Please try again.';
        this.loading = false;
        this.toastService.show(this.errorMessage, 'error');
      }
    });
  }

  resetResult(): void {
    this.result = null;
    this.errorMessage = '';
    this.addMoneyForm.reset();
  }

  formatAmount(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(amount);
  }
}
