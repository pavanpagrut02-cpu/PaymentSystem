# PayFlow API Endpoints

## Service Ports

| Service | Port |
|---|---|
| API Gateway | 8080 |
| User Service | 8081 |
| Payment Service | 8082 |
| Transaction Service | 8083 |
| Notification Service | 8084 |

> **Use `http://localhost:8080` (API Gateway) for all public requests.**

---

## Typical Test Flow in Postman

1. **Register** a user → creates user + wallet
2. **Login** → copy the `token` from the response
3. Set `Authorization: Bearer <token>` in Postman Collection headers
4. **Get Profile** → copy your `id` (UUID)
5. Register a second user, get their `id`
6. **Send Money** → use second user's `id` as `receiverId` — the Gateway injects your `X-User-Id` automatically from the token
7. **Get Transaction History** → pass your user id in the URL

> **Note:** `X-User-Id` is no longer required in Postman. The API Gateway reads your user ID from the JWT and forwards it to services automatically.

---

## USER SERVICE

### 1. Register
```
POST http://localhost:8080/api/auth/register
Content-Type: application/json
```
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "password123"
}
```

| Field | Type | Required | Notes |
|---|---|---|---|
| `name` | String | Yes | 2–100 characters |
| `email` | String | Yes | Valid email address |
| `phone` | String | Yes | 10-digit Indian mobile (starts with 6–9) |
| `password` | String | Yes | Minimum 8 characters |

---

### 2. Login
```
POST http://localhost:8080/api/auth/login
Content-Type: application/json
```
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "tokenType": "Bearer",
  "expiresIn": 86400000,
  "email": "john@example.com",
  "name": "John Doe",
  "role": "USER"
}
```

---

### 3. Get My Profile
```
GET http://localhost:8080/api/users/profile
Authorization: Bearer <token>
```

---

### 4. Get User by ID
```
GET http://localhost:8080/api/users/{userId}
Authorization: Bearer <token>
```

---

## PAYMENT SERVICE

### 5. Send Money
```
POST http://localhost:8080/api/payment/send
Authorization: Bearer <token>
Content-Type: application/json
```
> The `X-User-Id` header is injected automatically by the API Gateway from your JWT — do **not** add it manually in Postman.
```json
{
  "receiverId": "550e8400-e29b-41d4-a716-446655440000",
  "amount": 100.00,
  "description": "Lunch split"
}
```

| Field | Type | Required | Notes |
|---|---|---|---|
| `receiverId` | UUID | Yes | Recipient's user ID |
| `amount` | BigDecimal | Yes | Minimum ₹1.00 |
| `description` | String | No | Payment note |

**Response:**
```json
{
  "transactionId": "...",
  "senderId": "...",
  "receiverId": "...",
  "receiverName": "Jane Smith",
  "amount": 100.00,
  "currency": "INR",
  "status": "SUCCESS",
  "description": "Lunch split",
  "timestamp": "2026-05-07T10:30:00"
}
```

---

### 6. Generate QR Code
```
GET http://localhost:8080/api/qr/generate/{userId}
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": "...",
  "userId": "...",
  "qrData": "550e8400-e29b-41d4-a716-446655440000",
  "qrImageBase64": "iVBORw0KGgoAAAANS..."
}
```

---

### 7. Scan QR Code
```
POST http://localhost:8080/api/qr/scan
Authorization: Bearer <token>
Content-Type: application/json
```
```json
{
  "qrData": "550e8400-e29b-41d4-a716-446655440000"
}
```

| Field | Type | Required | Notes |
|---|---|---|---|
| `qrData` | String | Yes | Raw string decoded from a QR image |

---

## TRANSACTION SERVICE

### 8. Get Transaction History
```
GET http://localhost:8080/api/transactions/history/{userId}?page=0&size=20
Authorization: Bearer <token>
```

| Query Param | Type | Default | Notes |
|---|---|---|---|
| `page` | Integer | 0 | Page number (0-indexed) |
| `size` | Integer | 20 | Records per page |

---

### 9. Get Transaction by ID
```
GET http://localhost:8080/api/transactions/{transactionId}
Authorization: Bearer <token>
```

---

### 10. Create Transaction *(internal — called by payment-service)*
```
POST http://localhost:8083/api/transactions
Content-Type: application/json
```
```json
{
  "senderId": "550e8400-e29b-41d4-a716-446655440000",
  "receiverId": "660e8400-e29b-41d4-a716-446655440001",
  "amount": 100.00,
  "description": "Payment",
  "type": "SEND",
  "status": "SUCCESS",
  "referenceId": null
}
```

| Field | Type | Required | Allowed Values |
|---|---|---|---|
| `senderId` | UUID | Yes | — |
| `receiverId` | UUID | Yes | — |
| `amount` | BigDecimal | Yes | Minimum 0.01 |
| `description` | String | No | — |
| `type` | String | Yes | `SEND`, `RECEIVE`, `REFUND`, `TOP_UP` |
| `status` | String | Yes | `SUCCESS`, `FAILED`, `PENDING` |
| `referenceId` | UUID | No | Related transaction ID |

---

## NOTIFICATION SERVICE

### 11. Send Notification *(internal — called by payment-service)*
```
POST http://localhost:8084/api/notifications/send
Content-Type: application/json
```
```json
{
  "recipientEmail": "john@example.com",
  "recipientName": "John Doe",
  "type": "PAYMENT_SUCCESS",
  "amount": 100.00,
  "transactionId": "550e8400-e29b-41d4-a716-446655440000",
  "senderName": "Jane Smith",
  "receiverName": "John Doe"
}
```

| Field | Type | Required | Allowed Values |
|---|---|---|---|
| `recipientEmail` | String | Yes | Valid email |
| `recipientName` | String | Yes | — |
| `type` | String | Yes | `PAYMENT_SUCCESS`, `PAYMENT_FAILED` |
| `amount` | BigDecimal | No | — |
| `transactionId` | UUID | No | — |
| `senderName` | String | No | — |
| `receiverName` | String | No | — |

---

## WALLET (Internal — not exposed via Gateway)

### 12. Get Wallet by User ID
```
GET http://localhost:8081/api/internal/wallet/{userId}
```

### 13. Credit Wallet
```
POST http://localhost:8081/api/internal/wallet/credit
Content-Type: application/json
```
```json
{
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "amount": 500.00
}
```

### 14. Debit Wallet
```
POST http://localhost:8081/api/internal/wallet/debit
Content-Type: application/json
```
```json
{
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "amount": 100.00
}
```

---

## Endpoint Summary

| # | Method | URL | Auth Required |
|---|---|---|---|
| 1 | POST | `/api/auth/register` | No |
| 2 | POST | `/api/auth/login` | No |
| 3 | GET | `/api/users/profile` | Yes |
| 4 | GET | `/api/users/{userId}` | Yes |
| 5 | POST | `/api/payment/send` | Yes |
| 6 | GET | `/api/qr/generate/{userId}` | Yes |
| 7 | POST | `/api/qr/scan` | Yes |
| 8 | GET | `/api/transactions/history/{userId}` | Yes |
| 9 | GET | `/api/transactions/{transactionId}` | Yes |
| 10 | POST | `/api/transactions` *(internal)* | No |
| 11 | POST | `/api/notifications/send` *(internal)* | No |
| 12 | GET | `/api/internal/wallet/{userId}` *(internal)* | No |
| 13 | POST | `/api/internal/wallet/credit` *(internal)* | No |
| 14 | POST | `/api/internal/wallet/debit` *(internal)* | No |
