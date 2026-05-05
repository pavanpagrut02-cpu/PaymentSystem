# PratitiTech Platform — API Documentation

**Base URL (via API Gateway):** `http://localhost:8080`

All protected endpoints require:
```
Authorization: Bearer <access_token>
```

---

## 1. Authentication Service (`auth-service` · port 8084)

### 1.1 Register
`POST /api/v1/auth/register`  
**Auth:** Public

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| firstName | String | ✓ | First name |
| lastName | String | ✓ | Last name |
| email | String | ✓ | Email address (unique) |
| password | String | ✓ | Min 8 chars |
| role | String | ✓ | PLATFORM_OWNER / CUSTOMER_ADMIN / LOCATION_ADMIN / OPERATIONAL_MANAGER |
| mobileNum | String | | Phone number |
| city | String | | City |
| state | String | | State |
| organizationId | String | | Organisation scope |
| locationId | String | | Location scope |
| siteId | String | | Site scope |

**Response 200:**
```json
{ "success": true, "message": "...", "data": { "access_token": "...", "refresh_token": "...", "userId": 1, "name": "...", "email": "...", "role": "PLATFORM_OWNER" } }
```

---

### 1.2 Login
`POST /api/v1/auth/login`  
**Auth:** Public

| Field | Type | Required |
|-------|------|----------|
| email | String | ✓ |
| password | String | ✓ |

**Response 200:**
```json
{ "success": true, "data": { "access_token": "...", "refresh_token": "...", "userId": 1, "name": "John", "role": "CUSTOMER_ADMIN" } }
```

---

### 1.3 Refresh Access Token
`POST /api/v1/auth/refresh`  
**Auth:** Public

| Field | Type | Description |
|-------|------|-------------|
| refreshToken | String | Refresh token from login |

**Response 200:**
```json
{ "success": true, "data": { "access_token": "...", "accessToken": "..." } }
```

---

### 1.4 Validate Session
`GET /api/v1/auth/session`  
**Auth:** Bearer Token

**Response 200:**
```json
{ "success": true, "data": true }
```

---

### 1.5 Logout
`POST /api/v1/auth/logout`  
**Auth:** Bearer Token

**Response 200:**
```json
{ "success": true, "message": "Logged out successfully" }
```

---

### 1.6 Forgot Password
`POST /api/v1/auth/forgot-password`  
**Auth:** Public

| Field | Type | Required |
|-------|------|----------|
| email | String | ✓ |

**Response 200** (always — to avoid email enumeration):
```json
{ "success": true, "message": "If that email is registered, a reset token has been sent." }
```

---

### 1.7 Reset Password
`POST /api/v1/auth/reset-password`  
**Auth:** Public

| Field | Type | Required |
|-------|------|----------|
| token | String | ✓ |
| newPassword | String | ✓ |

---

### 1.8 Request Access (Self-Service Onboarding)
`POST /api/v1/auth/request-access`  
**Auth:** Public

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| firstName | String | ✓ | |
| lastName | String | ✓ | |
| email | String | ✓ | |
| companyName | String | ✓ | |
| domain | String | ✓ | Industry domain enum |
| message | String | | Why they need access |

**Response 201:**
```json
{ "success": true, "message": "Access request submitted...", "data": { "id": 1, "status": "PENDING" } }
```

---

## 2. User Management (`auth-service` · port 8084)

**Scope rules:**
- `PLATFORM_OWNER` → all users (excluding other platform owners)
- `CUSTOMER_ADMIN` → users in their organisation
- `LOCATION_ADMIN` → users in their location
- `OPERATIONAL_MANAGER` → themselves only

### 2.1 List Users
`GET /api/v1/users`  
**Auth:** Any authenticated role

**Response 200:**
```json
{ "success": true, "data": [ { "id": 1, "name": "...", "email": "...", "role": "CUSTOMER_ADMIN", "active": true } ] }
```

---

### 2.2 Get User by ID
`GET /api/v1/users/{id}`  
**Auth:** Any authenticated role

---

### 2.3 Create User
`POST /api/v1/users`  
**Auth:** PLATFORM_OWNER, CUSTOMER_ADMIN, LOCATION_ADMIN

| Field | Type | Required |
|-------|------|----------|
| firstName | String | ✓ |
| lastName | String | ✓ |
| email | String | ✓ |
| password | String | ✓ |
| role | String | ✓ |
| organizationId | String | |
| locationId | String | |
| siteId | String | |

**Response 201**

---

### 2.4 Update User
`PUT /api/v1/users/{id}`  
**Auth:** PLATFORM_OWNER, CUSTOMER_ADMIN, LOCATION_ADMIN  
Body: partial `UserDTO` (any fields to update)

---

### 2.5 Deactivate User
`DELETE /api/v1/users/{id}`  
**Auth:** PLATFORM_OWNER, CUSTOMER_ADMIN

---

### 2.6 Enable/Disable User
`PUT /api/v1/users/{id}/{status}`  
**Auth:** PLATFORM_OWNER, CUSTOMER_ADMIN, LOCATION_ADMIN  
`{status}` = `true` (enable) or `false` (disable)

---

## 3. Access Requests (`auth-service` · port 8084)

### 3.1 List All Requests
`GET /api/v1/access-requests`  
**Auth:** PLATFORM_OWNER only

### 3.2 List Pending Requests
`GET /api/v1/access-requests/pending`  
**Auth:** PLATFORM_OWNER only

### 3.3 Get Request by ID
`GET /api/v1/access-requests/{id}`  
**Auth:** PLATFORM_OWNER only

### 3.4 Approve Request
`PUT /api/v1/access-requests/{id}/approve`  
**Auth:** PLATFORM_OWNER only

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| organizationId | String | ✓ | Org to assign the new CUSTOMER_ADMIN to |

**Response 200:** Creates a live `CUSTOMER_ADMIN` user

### 3.5 Reject Request
`PUT /api/v1/access-requests/{id}/reject`  
**Auth:** PLATFORM_OWNER only

| Field | Type | Description |
|-------|------|-------------|
| reason | String | Optional rejection reason |

---

## 4. Device Management (`auth-service` · port 8084)

### 4.1 List Devices
`GET /api/v1/devices`  
**Auth:** Any authenticated role (results scoped by role)

### 4.2 Get Device
`GET /api/v1/devices/{id}`  
**Auth:** Any authenticated role

### 4.3 Filter by Type
`GET /api/v1/devices/by-type?deviceType={type}`  
**Auth:** Any authenticated role  
Example types: `Energy Meter`, `DG`, `Solar Inverter`

### 4.4 Create Device
`POST /api/v1/devices`  
**Auth:** PLATFORM_OWNER, CUSTOMER_ADMIN

| Field | Type | Required |
|-------|------|----------|
| name | String | ✓ |
| deviceType | String | ✓ |
| siteId | String | ✓ |
| parameters | Array | |

### 4.5 Update Device
`PUT /api/v1/devices/{id}`  
**Auth:** PLATFORM_OWNER, CUSTOMER_ADMIN, LOCATION_ADMIN

### 4.6 Delete Device (soft)
`DELETE /api/v1/devices/{id}`  
**Auth:** PLATFORM_OWNER, CUSTOMER_ADMIN

---

## 5. Hierarchy Service (`hierarchy-service` · port 8085)

### 5.1 List Domains
`GET /api/v1/domains`  
**Auth:** Bearer Token

**Response 200:**
```json
{ "data": [ { "id": "domain-telecom", "name": "Telecom Infrastructure", "icon": "📡", "color": "#...", "totalCompanies": 3, "totalSites": 12 } ] }
```

### 5.2 List Companies
`GET /api/v1/companies`  
**Auth:** Bearer Token (scoped by caller role)

### 5.3 Get Company
`GET /api/v1/companies/{id}`  
**Auth:** Bearer Token

### 5.4 List Locations
`GET /api/v1/locations`  
**Auth:** Bearer Token

`GET /api/v1/locations?companyId={id}`  
Filter locations by company

### 5.5 Get Location
`GET /api/v1/locations/{id}`  
**Auth:** Bearer Token

### 5.6 List Sites
`GET /api/v1/sites`  
**Auth:** Bearer Token

`GET /api/v1/sites?locationId={id}`  
Filter sites by location

### 5.7 Get Site
`GET /api/v1/sites/{id}`  
**Auth:** Bearer Token

**Response 200 (single site):**
```json
{
  "id": "tower-pn001",
  "name": "Pune Tower 001",
  "state": "Maharashtra",
  "lat": 18.52,
  "lng": 73.85,
  "status": "Normal",
  "activeSource": "Grid + Solar",
  "towerLoad_kW": 4.2,
  "solarOutput_kW": 1.8,
  "batterySOC_pct": 78,
  "fuelLevel_L": 380,
  "fuelPercent": 76
}
```

---

## 6. Telemetry Service (`telemetry-service` · port 8086)

### 6.1 Live Telemetry
`GET /api/v1/sites/{siteId}/telemetry/live`  
**Auth:** Bearer Token

**Response 200:**
```json
{
  "data": {
    "siteId": "tower-pn001",
    "capturedAt": "2025-04-22T10:00:00Z",
    "activeSource": "Grid + Solar",
    "towerLoad_kW": 4.2,
    "solarOutput_kW": 1.8,
    "batterySOC_pct": 78,
    "batteryVoltage_V": 48.2,
    "fuelLevel_L": 380,
    "fuelPercent": 76,
    "fuelRate_LperHr": 3.1,
    "dgRunHours": 142,
    "dgRPM": 0,
    "oilPressure_psi": 0,
    "coolantTemp_C": 0,
    "exhaustTemp_C": 0,
    "dgLoadPercent": 0,
    "siteStatus": "Normal"
  }
}
```

### 6.2 Telemetry History
`GET /api/v1/sites/{siteId}/telemetry/history?interval=daily`  
**Auth:** Bearer Token

| Param | Values | Default |
|-------|--------|---------|
| interval | daily, weekly, monthly | daily |

**Response 200:**
```json
{
  "data": {
    "siteId": "tower-pn001",
    "interval": "daily",
    "records": [
      { "label": "Day 1", "dayIndex": 1, "gridKWh": 24.5, "dgKWh": 0, "solarKWh": 8.2, "totalKWh": 32.7, "source": "Grid+Solar" }
    ]
  }
}
```

### 6.3 Telemetry Summary
`GET /api/v1/sites/{siteId}/telemetry/summary?period=monthly`  
**Auth:** Bearer Token

### 6.4 Push Telemetry
`POST /api/v1/sites/{siteId}/telemetry`  
**Auth:** Bearer Token

| Field | Type | Description |
|-------|------|-------------|
| towerLoad_kW | Number | Current tower load |
| solarOutput_kW | Number | Current solar output |
| batterySOC_pct | Number | Battery state of charge % |

### 6.5 All Sites Telemetry (Batch)
`GET /api/v1/telemetry/sites/all`  
**Auth:** Bearer Token

Returns a map of `{ siteId → [records] }` for all sites.

### 6.6 Batch Telemetry
`GET /api/v1/telemetry/batch?siteIds=tower-pn001,tower-pn002`  
**Auth:** Bearer Token

### 6.7 Fuel Report
`GET /api/v1/sites/{siteId}/reports/fuel`  
**Auth:** Bearer Token

**Response 200:**
```json
{
  "data": {
    "siteId": "tower-pn001",
    "summary": {
      "totalFuelConsumedL": 120.5,
      "totalDgRunHours": 38.2,
      "outageCount": 5,
      "avgFuelLevelPct": 74
    },
    "dailyRecords": [...]
  }
}
```

### 6.8 Energy Report
`GET /api/v1/sites/{siteId}/reports/energy`  
**Auth:** Bearer Token

**Response 200:**
```json
{
  "data": {
    "summary": {
      "totalEnergyKWh": 982.4,
      "gridKWh": 620.1,
      "solarKWh": 244.8,
      "dgKWh": 117.5,
      "gridSharePct": 63.1,
      "solarSharePct": 24.9,
      "dgSharePct": 12.0,
      "carbonSavedKg": 200.7
    }
  }
}
```

---

## 7. Alert Service (`alert-service` · port 8087)

### 7.1 Get Site Alerts
`GET /api/v1/sites/{siteId}/alerts`  
`GET /api/v1/sites/{siteId}/alerts?severity=critical`  
**Auth:** Bearer Token

| Param | Values |
|-------|--------|
| severity | warning, critical |

**Response 200:**
```json
{
  "data": [
    {
      "id": "alert-001",
      "siteId": "tower-pn001",
      "severity": "critical",
      "title": "DG Fault",
      "message": "Diesel generator failed to start",
      "faultCode": "DG-001",
      "status": "active"
    }
  ]
}
```

### 7.2 List All Alerts
`GET /api/v1/alerts`  
`GET /api/v1/alerts?severity=warning`  
**Auth:** Bearer Token

### 7.3 Alert History
`GET /api/v1/alerts/history`  
**Auth:** Bearer Token

### 7.4 Acknowledge Alert
`PUT /api/v1/alerts/{id}/acknowledge`  
**Auth:** Bearer Token

**Response 200:**
```json
{ "data": { "id": "alert-001", "status": "acknowledged", "acknowledgedAt": "2025-04-22T10:05:00Z" } }
```

### 7.5 Resolve Alert
`PUT /api/v1/alerts/{id}/resolve`  
**Auth:** Bearer Token

---

## 8. Ticket Service (`ticket-service` · port 8088)

### 8.1 Get Site Tickets
`GET /api/v1/sites/{siteId}/tickets`  
`GET /api/v1/sites/{siteId}/tickets?status=open&priority=P1`  
**Auth:** Bearer Token

| Param | Values |
|-------|--------|
| status | open, in_progress, closed |
| priority | P1, P2, P3 |

**Response 200:**
```json
{
  "data": [
    {
      "id": "INC-1714560000000",
      "siteId": "tower-pn001",
      "siteName": "Pune Tower 001",
      "priority": "P1",
      "title": "DG not starting",
      "description": "Generator fails on every attempt",
      "status": "open",
      "assignedTo": "John Engineer",
      "assignedEmail": "john@example.com",
      "createdAt": "2025-04-22T10:00:00Z",
      "updatedAt": "2025-04-22T10:00:00Z"
    }
  ]
}
```

### 8.2 Create Ticket
`POST /api/v1/tickets`  
**Auth:** Bearer Token

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| siteId | String | ✓ | Target site |
| siteName | String | | Human-readable site name |
| priority | String | ✓ | P1 / P2 / P3 |
| title | String | ✓ | Short summary |
| description | String | | Detailed description |
| assignedTo | String | | Assignee name |
| assignedEmail | String | | Assignee email |

**Response 200:**
```json
{ "data": { "id": "INC-1714560000000", "status": "open", ... } }
```

### 8.3 Update Ticket
`PUT /api/v1/tickets/{id}`  
**Auth:** Bearer Token

| Field | Type | Description |
|-------|------|-------------|
| status | String | open / in_progress / closed |
| assignedTo | String | Reassign |

---

## Common Response Envelope

Every endpoint wraps its response in:

```json
{
  "success": true,
  "message": "Human-readable message",
  "data": { ... },
  "timestamp": "2025-04-22T10:00:00Z"
}
```

On error:
```json
{
  "success": false,
  "message": "Error description",
  "timestamp": "2025-04-22T10:00:00Z"
}
```

### HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request / Validation error |
| 401 | Unauthorized — missing or invalid JWT |
| 403 | Forbidden — insufficient role |
| 404 | Resource not found |
| 409 | Conflict (e.g. duplicate email) |
| 500 | Internal server error |

---

## Service URLs Summary

| Service | Direct Port | Via Gateway |
|---------|-------------|-------------|
| API Gateway | 8080 | — |
| Eureka Dashboard | 8761 | — |
| Auth Service | 8084 | http://localhost:8080 |
| Hierarchy Service | 8085 | http://localhost:8080 |
| Telemetry Service | 8086 | http://localhost:8080 |
| Alert Service | 8087 | http://localhost:8080 |
| Ticket Service | 8088 | http://localhost:8080 |

### Swagger UIs (direct access)

| Service | URL |
|---------|-----|
| Auth Service | http://localhost:8084/swagger-ui.html |
| Hierarchy Service | http://localhost:8085/swagger-ui.html |
| Telemetry Service | http://localhost:8086/swagger-ui.html |
| Alert Service | http://localhost:8087/swagger-ui.html |
| Ticket Service | http://localhost:8088/swagger-ui.html |
