import {
  Subject,
  ɵɵdefineInjectable
} from "./chunk-IMSBKYMZ.js";

// src/app/core/services/toast.service.ts
var ToastService = class _ToastService {
  constructor() {
    this.counter = 0;
    this.toastSubject = new Subject();
    this.toast$ = this.toastSubject.asObservable();
  }
  show(message, type = "info") {
    this.toastSubject.next({ id: ++this.counter, type, message });
  }
  success(message) {
    this.show(message, "success");
  }
  error(message) {
    this.show(message, "error");
  }
  info(message) {
    this.show(message, "info");
  }
  static {
    this.\u0275fac = function ToastService_Factory(t) {
      return new (t || _ToastService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ToastService, factory: _ToastService.\u0275fac, providedIn: "root" });
  }
};

export {
  ToastService
};
//# sourceMappingURL=chunk-43SAAXNU.js.map
