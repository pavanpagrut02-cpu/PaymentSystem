import {
  HttpClient,
  map,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-IMSBKYMZ.js";

// src/app/core/services/qr.service.ts
var QrService = class _QrService {
  constructor(http) {
    this.http = http;
  }
  generateQr(userId) {
    return this.http.get(`/api/qr/generate/${userId}`).pipe(map((res) => res.data));
  }
  scanQr(request) {
    return this.http.post("/api/qr/scan", request).pipe(map((res) => res.data));
  }
  static {
    this.\u0275fac = function QrService_Factory(t) {
      return new (t || _QrService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _QrService, factory: _QrService.\u0275fac, providedIn: "root" });
  }
};

// src/app/core/services/user.service.ts
var UserService = class _UserService {
  constructor(http) {
    this.http = http;
  }
  getUserById(userId) {
    return this.http.get(`/api/users/${userId}`).pipe(map((res) => res.data));
  }
  static {
    this.\u0275fac = function UserService_Factory(t) {
      return new (t || _UserService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _UserService, factory: _UserService.\u0275fac, providedIn: "root" });
  }
};

export {
  QrService,
  UserService
};
//# sourceMappingURL=chunk-RVVBYK33.js.map
