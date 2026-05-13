import {
  HttpClient,
  HttpParams,
  map,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-IMSBKYMZ.js";

// src/app/core/services/transaction.service.ts
var TransactionService = class _TransactionService {
  constructor(http) {
    this.http = http;
  }
  getHistory(userId, page = 0, size = 20) {
    const params = new HttpParams().set("page", page.toString()).set("size", size.toString());
    return this.http.get(`/api/transactions/history/${userId}`, { params }).pipe(map((res) => res.data));
  }
  getById(transactionId) {
    return this.http.get(`/api/transactions/${transactionId}`).pipe(map((res) => res.data));
  }
  static {
    this.\u0275fac = function TransactionService_Factory(t) {
      return new (t || _TransactionService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TransactionService, factory: _TransactionService.\u0275fac, providedIn: "root" });
  }
};

export {
  TransactionService
};
//# sourceMappingURL=chunk-DFMKOTCW.js.map
