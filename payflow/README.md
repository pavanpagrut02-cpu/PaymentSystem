# PayFlow – Scalable QR-Based Payment System

A production-ready microservices payment platform built with **Java 17**, **Spring Boot 3.2**, and **PostgreSQL**.  
Users can register, generate QR codes, scan QR codes to send money, and receive email notifications for every transaction.

---

## Architecture Overview

```
                          ┌─────────────┐
          Client          │  API Gateway │  :8080  (JWT validation, routing)
         ─────────►       └──────┬───────┘
                                 │
              ┌──────────────────┼───────────────────┐
              ▼                  ▼                   ▼                   ▼
      ┌──────────────┐  ┌───────────────┐  ┌──────────────────┐  ┌────────────────────┐
      │ User Service │  │Payment Service│  │Transaction Service│  │Notification Service│
      │    :8081     │  │    :8082      │  │      :8083        │  │      :8084         │
      └──────┬───────┘  └───────┬───────┘  └────────┬──────────┘  └────────────────────┘
             │                  │                   │
             ▼                  ▼                   ▼
      ┌──────────────────────────────────────────────────┐
      │               PostgreSQL  :5432                  │
      │  payflow_users | payflow_payments |               │
      │  payflow_transactions | payflow_notifications     │
      └──────────────────────────────────────────────────┘

      ┌────────────────────┐
      │   Eureka Server    │  :8761  (Service Registry)
      └────────────────────┘
```

### Service Responsibilities

| Service              | Port | Description                                        |
|----------------------|------|----------------------------------------------------|
| `eureka-server`      | 8761 | Netflix Eureka service registry                    |
| `api-gateway`        | 8080 | JWT validation, routing, load balancing            |
| `user-service`       | 8081 | Registration, login, wallet management             |
| `payment-service`    | 8082 | Send money, QR code generation/scanning            |
| `transaction-service`| 8083 | Transaction history & status tracking              |
| `notification-service`| 8084 | Email notifications (SMTP)                        |

---

## Tech Stack

| Layer              | Technology                            |
|--------------------|---------------------------------------|
| Language           | Java 17                               |
| Framework          | Spring Boot 3.2                       |
| Microservices      | Spring Cloud 2023.0 (Eureka, Gateway, OpenFeign) |
| Database           | PostgreSQL 16                         |
| Auth               | Spring Security 6 + JWT (jjwt 0.12)  |
| Circuit Breaker    | Resilience4j                          |
| QR Code            | ZXing 3.5                             |
| API Docs           | SpringDoc OpenAPI (Swagger UI)        |
| Build              | Maven                                 |
| Containerisation   | Docker + Docker Compose               |

---

## Prerequisites

- Java 17+
- Maven 3.9+
- PostgreSQL 14+ **or** Docker Desktop

---

## Running Locally (Without Docker)

### 1 – Start PostgreSQL and create databases

```sql
CREATE DATABASE payflow_users;
CREATE DATABASE payflow_payments;
CREATE DATABASE payflow_transactions;
CREATE DATABASE payflow_notifications;

CREATE USER payflow WITH PASSWORD 'payflow123';
GRANT ALL PRIVILEGES ON DATABASE payflow_users        TO payflow;
GRANT ALL PRIVILEGES ON DATABASE payflow_payments     TO payflow;
GRANT ALL PRIVILEGES ON DATABASE payflow_transactions TO payflow;
GRANT ALL PRIVILEGES ON DATABASE payflow_notifications TO payflow;
```

### 2 – Build all modules

```bash
cd payflow
mvn clean install -DskipTests
```

### 3 – Start services in order

Open a separate terminal for each service:

```bash
# Terminal 1 – Service Registry (start first)
cd eureka-server && mvn spring-boot:run

# Terminal 2 – API Gateway
cd api-gateway && mvn spring-boot:run

# Terminal 3 – User Service
cd user-service && mvn spring-boot:run

# Terminal 4 – Payment Service
cd payment-service && mvn spring-boot:run

# Terminal 5 – Transaction Service
cd transaction-service && mvn spring-boot:run

# Terminal 6 – Notification Service
MAIL_USERNAME=your@gmail.com MAIL_PASSWORD=app-password \
  cd notification-service && mvn spring-boot:run
```

---

## Running with Docker Compose

```bash
# Set mail credentials (optional – notifications still log to console on failure)
export MAIL_USERNAME=your@gmail.com
export MAIL_PASSWORD=your-gmail-app-password

# Build and start all containers
docker-compose up --build -d

# Tail logs
docker-compose logs -f

# Stop
docker-compose down
```

---

## API Reference

All requests (except `/api/auth/**`) require the header:

```
Authorization: Bearer <token>
```

### Authentication – `/api/auth`

#### Register
```http
POST http://localhost:8080/api/auth/register
Content-Type: application/json

{
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "phone": "9876543210",
  "password": "SecurePass@123"
}
```

**Response `201`**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "550e8400-...",
    "name": "Priya Sharma",
    "email": "priya@example.com",
    "phone": "9876543210",
    "role": "USER",
    "wallet": { "id": "...", "balance": 0.00, "currency": "INR" }
  }
}
```

#### Login
```http
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "email": "priya@example.com",
  "password": "SecurePass@123"
}
```

**Response `200`**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGci...",
    "tokenType": "Bearer",
    "expiresIn": 86400000,
    "email": "priya@example.com",
    "role": "USER"
  }
}
```

---

### User – `/api/users`

```http
GET http://localhost:8080/api/users/profile
Authorization: Bearer <token>
```

---

### QR Code – `/api/qr`

#### Generate QR code for a user
```http
GET http://localhost:8080/api/qr/generate/{userId}
Authorization: Bearer <token>
```

**Response** – includes `qrImageBase64` (a PNG image encoded as Base64).  
Render it in an `<img>` tag:
```html
<img src="data:image/png;base64,{qrImageBase64}" />
```

#### Scan a QR code
```http
POST http://localhost:8080/api/qr/scan
Authorization: Bearer <token>
Content-Type: application/json

{
  "qrData": "payflow://pay/550e8400-e29b-41d4-a716-446655440000"
}
```

Returns the receiver's user profile so the sender can confirm before paying.

---

### Payment – `/api/payment`

#### Send money
```http
POST http://localhost:8080/api/payment/send
Authorization: Bearer <token>
X-User-Id: <sender-uuid>
Content-Type: application/json

{
  "receiverId": "550e8400-e29b-41d4-a716-446655440000",
  "amount": 250.00,
  "description": "Split bill – dinner"
}
```

**Response `200`**
```json
{
  "success": true,
  "data": {
    "transactionId": "...",
    "senderId": "...",
    "receiverId": "...",
    "receiverName": "Rahul Verma",
    "amount": 250.00,
    "currency": "INR",
    "status": "SUCCESS"
  }
}
```

---

### Transaction History – `/api/transactions`

```http
GET http://localhost:8080/api/transactions/history/{userId}?page=0&size=20
Authorization: Bearer <token>
```

---

## Swagger UI

Each service exposes interactive API docs:

| Service              | URL                                         |
|----------------------|---------------------------------------------|
| User Service         | http://localhost:8081/swagger-ui.html       |
| Payment Service      | http://localhost:8082/swagger-ui.html       |
| Transaction Service  | http://localhost:8083/swagger-ui.html       |
| Notification Service | http://localhost:8084/swagger-ui.html       |

---

## Eureka Dashboard

http://localhost:8761

All registered services will appear here after startup.

---

## Circuit Breaker

Resilience4j is configured in `payment-service/src/main/resources/application.yml`.  
Circuit breaker status is exposed at:

```
GET http://localhost:8082/actuator/circuitbreakers
```

---

## Security Notes

- JWT secret is **hardcoded for development only**. Set `JWT_SECRET` as an environment variable before deploying.
- Internal wallet endpoints (`/api/internal/**`) are `permitAll()` and not exposed through the gateway. In production secure them with mutual TLS or a shared internal API key.
- Passwords are hashed with **BCrypt** (strength 10).

---

## Project Structure

```
payflow/
├── pom.xml                        ← Parent POM (multi-module)
├── docker-compose.yml
├── scripts/
│   └── init-databases.sh
├── eureka-server/
├── api-gateway/
│   ├── filter/JwtAuthenticationFilter.java
│   └── util/JwtUtil.java
├── user-service/
│   ├── controller/   AuthController, UserController, WalletController
│   ├── service/      UserService + impl
│   ├── entity/       User, Wallet, Role
│   ├── repository/   UserRepository, WalletRepository
│   ├── security/     JwtUtil, JwtAuthenticationFilter, UserDetailsServiceImpl
│   └── config/       SecurityConfig, OpenApiConfig
├── payment-service/
│   ├── controller/   PaymentController, QRController
│   ├── service/      PaymentService, QRCodeService + impls
│   ├── client/       UserServiceClient, TransactionServiceClient, NotificationServiceClient (+ fallbacks)
│   ├── entity/       QRCode
│   └── repository/   QRCodeRepository
├── transaction-service/
│   ├── controller/   TransactionController
│   ├── service/      TransactionService + impl
│   └── entity/       Transaction, TransactionStatus, TransactionType
└── notification-service/
    ├── controller/   NotificationController
    └── service/      NotificationService + impl (JavaMailSender)
```

---

## Extending the System

To add a new feature (e.g., **Cashback Service**):

1. Create a new Maven module in `payflow/`.
2. Add `@EnableDiscoveryClient` – it auto-registers with Eureka.
3. Add a route in `api-gateway/src/main/resources/application.yml`.
4. Optionally add a Feign client in the services that need to call it.

No changes are required to any existing service.
