import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { AddMoneyRequest, AddMoneyResponse, PaymentResponse, SendMoneyRequest, WalletResponse } from '../../shared/models/payment.models';
import { ApiResponse } from '../../shared/models/api-response.model';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  constructor(private http: HttpClient) {}

  sendMoney(request: SendMoneyRequest): Observable<PaymentResponse> {
    return this.http.post<ApiResponse<PaymentResponse>>('/api/payment/send', request).pipe(
      map(res => res.data)
    );
  }

  addMoney(request: AddMoneyRequest): Observable<AddMoneyResponse> {
    return this.http.post<ApiResponse<AddMoneyResponse>>('/api/payment/add-money', request).pipe(
      map(res => res.data)
    );
  }

  getWalletByUserId(userId: string): Observable<WalletResponse> {
    return this.http.get<ApiResponse<WalletResponse>>(`/api/internal/wallet/${userId}`).pipe(
      map(res => res.data)
    );
  }
}
