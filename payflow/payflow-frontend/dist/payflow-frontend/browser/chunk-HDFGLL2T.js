import {
  HttpClient,
  map,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-IMSBKYMZ.js";

// src/app/core/services/payment.service.ts
var PaymentService = class _PaymentService {
  constructor(http) {
    this.http = http;
  }
  sendMoney(request) {
    return this.http.post("/api/payment/send", request).pipe(map((res) => res.data));
  }
  getWalletByUserId(userId) {
    return this.http.get(`/api/internal/wallet/${userId}`).pipe(map((res) => res.data));
  }
  static {
    this.\u0275fac = function PaymentService_Factory(t) {
      return new (t || _PaymentService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PaymentService, factory: _PaymentService.\u0275fac, providedIn: "root" });
  }
};

export {
  PaymentService
};
//# sourceMappingURL=chunk-HDFGLL2T.js.map
