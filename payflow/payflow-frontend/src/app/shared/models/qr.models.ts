export interface QrCodeResponse {
  id: string;
  userId: string;
  qrData: string;
  qrImageBase64: string;
}

export interface QrScanRequest {
  qrData: string;
}

export interface QrScanResult {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
}
