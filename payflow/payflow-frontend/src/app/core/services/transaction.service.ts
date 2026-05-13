import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Transaction, TransactionPage } from '../../shared/models/transaction.models';
import { ApiResponse } from '../../shared/models/api-response.model';

@Injectable({ providedIn: 'root' })
export class TransactionService {
  constructor(private http: HttpClient) {}

  getHistory(userId: string, page = 0, size = 20): Observable<TransactionPage> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<ApiResponse<TransactionPage>>(`/api/transactions/history/${userId}`, { params }).pipe(
      map(res => res.data)
    );
  }

  getById(transactionId: string): Observable<Transaction> {
    return this.http.get<ApiResponse<Transaction>>(`/api/transactions/${transactionId}`).pipe(
      map(res => res.data)
    );
  }
}
