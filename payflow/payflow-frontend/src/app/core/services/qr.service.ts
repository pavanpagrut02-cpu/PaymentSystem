import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { QrCodeResponse, QrScanRequest, QrScanResult } from '../../shared/models/qr.models';
import { ApiResponse } from '../../shared/models/api-response.model';

@Injectable({ providedIn: 'root' })
export class QrService {
  constructor(private http: HttpClient) {}

  generateQr(userId: string): Observable<QrCodeResponse> {
    return this.http.get<ApiResponse<QrCodeResponse>>(`/api/qr/generate/${userId}`).pipe(
      map(res => res.data)
    );
  }

  scanQr(request: QrScanRequest): Observable<QrScanResult> {
    return this.http.post<ApiResponse<QrScanResult>>('/api/qr/scan', request).pipe(
      map(res => res.data)
    );
  }
}
