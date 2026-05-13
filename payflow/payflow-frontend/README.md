# PayFlow Frontend

Angular 17 frontend for the PayFlow payment microservices system.

## Prerequisites
- Node.js 18+
- npm 9+
- Angular CLI 17: `npm install -g @angular/cli`

## Setup & Run

```bash
cd payflow-frontend

# Install dependencies
npm install

# Start dev server (with API proxy to localhost:8080)
npm start
```

App runs at **http://localhost:4200**

## Backend Required
Make sure the following services are running before starting the frontend:

| Service | Port |
|---|---|
| API Gateway | 8080 |
| User Service | 8081 |
| Payment Service | 8082 |
| Transaction Service | 8083 |
| Notification Service | 8084 |

Start all services with Docker Compose from the root of the project:
```bash
cd ..
docker-compose up
```

## Features
| Page | Route | Description |
|---|---|---|
| Login | `/login` | JWT authentication |
| Register | `/register` | New user + wallet creation |
| Dashboard | `/dashboard` | Wallet balance & recent transactions |
| Send Money | `/send-money` | Transfer funds by user ID or QR data |
| Transactions | `/transactions` | Full paginated transaction history |
| QR Code | `/qr-code` | Generate your QR & scan others |
| Profile | `/profile` | Account details |

## Tech Stack
- **Angular 17** — Standalone components, signals-ready
- **Bootstrap 5.3** — Responsive layout & utilities
- **Bootstrap Icons** — Icon set
- **RxJS** — Reactive HTTP calls
- **Angular Router** — Lazy-loaded routes with auth guards
