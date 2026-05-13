import {
  PaymentService
} from "./chunk-HDFGLL2T.js";
import {
  TransactionService
} from "./chunk-DFMKOTCW.js";
import {
  AuthService,
  CommonModule,
  NgClass,
  NgForOf,
  NgIf,
  RouterLink,
  TitleCasePipe,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-IMSBKYMZ.js";

// src/app/features/dashboard/dashboard.component.ts
function DashboardComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275element(1, "span", 45);
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatAmount(ctx_r0.wallet.balance), " ");
  }
}
function DashboardComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47);
    \u0275\u0275text(1, " Balance unavailable ");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_div_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275element(1, "span", 49);
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_div_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275element(1, "i", 51);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No transactions yet.");
    \u0275\u0275element(4, "br");
    \u0275\u0275text(5, "Send money to get started!");
    \u0275\u0275elementEnd()();
  }
}
function DashboardComponent_div_71_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53)(1, "div", 54);
    \u0275\u0275element(2, "i", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 56)(4, "div", 57);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 58);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 59)(10, "span", 60);
    \u0275\u0275element(11, "i", 55);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "titlecase");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 61);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tx_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.txClass(tx_r2.type));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.txIcon(tx_r2.type));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(tx_r2.description || \u0275\u0275pipeBind1(6, 10, tx_r2.type));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.formatDate(tx_r2.createdAt));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", tx_r2.status.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", tx_r2.status === "SUCCESS" ? "bi-check-circle-fill" : tx_r2.status === "FAILED" ? "bi-x-circle-fill" : "bi-clock-fill");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 12, tx_r2.status), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.txAmountClass(tx_r2.type));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r0.txAmountPrefix(tx_r2.type), "", ctx_r0.formatAmount(tx_r2.amount), " ");
  }
}
function DashboardComponent_div_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275template(1, DashboardComponent_div_71_div_1_Template, 16, 14, "div", 52);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.recentTransactions);
  }
}
var DashboardComponent = class _DashboardComponent {
  constructor(authService, paymentService, transactionService) {
    this.authService = authService;
    this.paymentService = paymentService;
    this.transactionService = transactionService;
    this.currentUser = null;
    this.wallet = null;
    this.recentTransactions = [];
    this.walletLoading = true;
    this.txLoading = true;
    this.walletError = "";
  }
  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    if (this.currentUser?.id) {
      this.loadWallet(this.currentUser.id);
      this.loadRecentTransactions(this.currentUser.id);
    }
  }
  loadWallet(userId) {
    this.paymentService.getWalletByUserId(userId).subscribe({
      next: (wallet) => {
        this.wallet = wallet;
        this.walletLoading = false;
      },
      error: () => {
        this.walletError = "Could not load wallet";
        this.walletLoading = false;
      }
    });
  }
  loadRecentTransactions(userId) {
    this.transactionService.getHistory(userId, 0, 5).subscribe({
      next: (page) => {
        this.recentTransactions = page.content ?? [];
        this.txLoading = false;
      },
      error: () => {
        this.txLoading = false;
      }
    });
  }
  get greeting() {
    const hour = (/* @__PURE__ */ new Date()).getHours();
    if (hour < 12)
      return "Good morning";
    if (hour < 17)
      return "Good afternoon";
    return "Good evening";
  }
  get firstName() {
    return this.currentUser?.name?.split(" ")?.[0] ?? "";
  }
  get formattedDate() {
    return (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }
  txIcon(type) {
    const icons = {
      SEND: "bi-arrow-up-right",
      RECEIVE: "bi-arrow-down-left",
      REFUND: "bi-arrow-counterclockwise",
      TOP_UP: "bi-plus-circle"
    };
    return icons[type] ?? "bi-arrow-left-right";
  }
  txClass(type) {
    return type === "SEND" ? "send" : type === "RECEIVE" ? "receive" : "top_up";
  }
  txAmountClass(type) {
    return type === "SEND" ? "debit" : "credit";
  }
  txAmountPrefix(type) {
    return type === "SEND" ? "-" : "+";
  }
  formatAmount(amount) {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount);
  }
  formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }
  static {
    this.\u0275fac = function DashboardComponent_Factory(t) {
      return new (t || _DashboardComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(PaymentService), \u0275\u0275directiveInject(TransactionService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardComponent, selectors: [["app-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 72, vars: 13, consts: [[1, "page-header"], [1, "page-body"], [1, "row", "g-4", "mb-4"], [1, "col-lg-5"], [1, "wallet-card", "h-100"], [2, "position", "relative", "z-index", "1"], [2, "font-size", "13px", "opacity", "0.75", "font-weight", "600", "text-transform", "uppercase", "letter-spacing", "0.5px", "margin-bottom", "8px"], [1, "bi", "bi-wallet2", "me-2"], ["style", "font-size:32px;font-weight:800;", 4, "ngIf"], ["style", "font-size:36px;font-weight:800;letter-spacing:-1px;margin-bottom:4px;", 4, "ngIf"], ["style", "font-size:18px;opacity:0.75;", 4, "ngIf"], [2, "font-size", "13px", "opacity", "0.65", "margin-top", "8px"], [1, "divider", 2, "border-color", "rgba(255,255,255,0.2)", "margin", "20px 0"], [2, "font-size", "12px", "opacity", "0.65", "margin-bottom", "4px"], [2, "font-size", "15px", "font-weight", "700"], [2, "font-size", "12px", "opacity", "0.65", "margin-top", "4px"], [1, "col-lg-7"], [1, "pf-card", "h-100"], [2, "font-weight", "700", "margin-bottom", "18px", "color", "var(--text-muted)", "font-size", "12px", "text-transform", "uppercase", "letter-spacing", "0.5px"], [1, "row", "g-3"], [1, "col-6", "col-sm-4", "col-md-3"], ["routerLink", "/send-money", 1, "quick-action"], [1, "qa-icon", 2, "background", "#eef2ff", "color", "#4f46e5"], [1, "bi", "bi-send-fill"], ["routerLink", "/qr-code", 1, "quick-action"], [1, "qa-icon", 2, "background", "#d1fae5", "color", "#059669"], [1, "bi", "bi-qr-code-scan"], ["routerLink", "/transactions", 1, "quick-action"], [1, "qa-icon", 2, "background", "#fef3c7", "color", "#d97706"], [1, "bi", "bi-clock-history"], ["routerLink", "/profile", 1, "quick-action"], [1, "qa-icon", 2, "background", "#fce7f3", "color", "#be185d"], [1, "bi", "bi-person-fill"], [1, "pf-alert", "info", "mt-4", "mb-0", 2, "font-size", "12px"], [1, "bi", "bi-info-circle-fill"], [2, "font-size", "11px", "word-break", "break-all"], [1, "pf-card"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "margin-bottom", "18px"], [2, "font-weight", "700", "font-size", "16px", "margin", "0"], ["routerLink", "/transactions", 2, "font-size", "13px", "font-weight", "600", "color", "var(--primary)", "text-decoration", "none"], [1, "bi", "bi-arrow-right"], ["class", "spinner-pf", 4, "ngIf"], ["class", "empty-state", 4, "ngIf"], [4, "ngIf"], [2, "font-size", "32px", "font-weight", "800"], [1, "spinner-border", "spinner-border-sm"], [2, "font-size", "36px", "font-weight", "800", "letter-spacing", "-1px", "margin-bottom", "4px"], [2, "font-size", "18px", "opacity", "0.75"], [1, "spinner-pf"], [1, "spinner-border", 2, "width", "28px", "height", "28px", "border-width", "3px"], [1, "empty-state"], [1, "bi", "bi-inbox"], ["class", "transaction-item", 4, "ngFor", "ngForOf"], [1, "transaction-item"], [1, "tx-icon", 3, "ngClass"], [1, "bi", 3, "ngClass"], [1, "tx-details"], [1, "tx-title"], [1, "tx-sub"], [1, "mt-1"], [1, "badge-status", 3, "ngClass"], [1, "tx-amount", 3, "ngClass"]], template: function DashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h1");
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p");
        \u0275\u0275text(4);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 1)(6, "div", 2)(7, "div", 3)(8, "div", 4)(9, "div", 5)(10, "div", 6);
        \u0275\u0275element(11, "i", 7);
        \u0275\u0275text(12, "Wallet Balance ");
        \u0275\u0275elementEnd();
        \u0275\u0275template(13, DashboardComponent_div_13_Template, 2, 0, "div", 8)(14, DashboardComponent_div_14_Template, 2, 1, "div", 9)(15, DashboardComponent_div_15_Template, 2, 0, "div", 10);
        \u0275\u0275elementStart(16, "div", 11);
        \u0275\u0275text(17);
        \u0275\u0275elementEnd();
        \u0275\u0275element(18, "div", 12);
        \u0275\u0275elementStart(19, "div", 13);
        \u0275\u0275text(20, "Account Holder");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "div", 14);
        \u0275\u0275text(22);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "div", 15);
        \u0275\u0275text(24);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(25, "div", 16)(26, "div", 17)(27, "h6", 18);
        \u0275\u0275text(28, " Quick Actions ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "div", 19)(30, "div", 20)(31, "a", 21)(32, "div", 22);
        \u0275\u0275element(33, "i", 23);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "span");
        \u0275\u0275text(35, "Send Money");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(36, "div", 20)(37, "a", 24)(38, "div", 25);
        \u0275\u0275element(39, "i", 26);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(40, "span");
        \u0275\u0275text(41, "QR Code");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(42, "div", 20)(43, "a", 27)(44, "div", 28);
        \u0275\u0275element(45, "i", 29);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(46, "span");
        \u0275\u0275text(47, "History");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(48, "div", 20)(49, "a", 30)(50, "div", 31);
        \u0275\u0275element(51, "i", 32);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(52, "span");
        \u0275\u0275text(53, "Profile");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(54, "div", 33);
        \u0275\u0275element(55, "i", 34);
        \u0275\u0275elementStart(56, "div")(57, "strong");
        \u0275\u0275text(58, "Your User ID");
        \u0275\u0275elementEnd();
        \u0275\u0275element(59, "br");
        \u0275\u0275elementStart(60, "code", 35);
        \u0275\u0275text(61);
        \u0275\u0275elementEnd()()()()()();
        \u0275\u0275elementStart(62, "div", 36)(63, "div", 37)(64, "h6", 38);
        \u0275\u0275text(65, "Recent Transactions");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(66, "a", 39);
        \u0275\u0275text(67, " View all ");
        \u0275\u0275element(68, "i", 40);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(69, DashboardComponent_div_69_Template, 2, 0, "div", 41)(70, DashboardComponent_div_70_Template, 6, 0, "div", 42)(71, DashboardComponent_div_71_Template, 2, 1, "div", 43);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        let tmp_5_0;
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate2("", ctx.greeting, ", ", ctx.firstName, " \u{1F44B}");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.formattedDate);
        \u0275\u0275advance(9);
        \u0275\u0275property("ngIf", ctx.walletLoading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.walletLoading && ctx.wallet);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.walletLoading && ctx.walletError);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("", (tmp_5_0 = ctx.wallet == null ? null : ctx.wallet.currency) !== null && tmp_5_0 !== void 0 ? tmp_5_0 : "INR", " Account");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.currentUser == null ? null : ctx.currentUser.name);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.currentUser == null ? null : ctx.currentUser.email);
        \u0275\u0275advance(37);
        \u0275\u0275textInterpolate(ctx.currentUser == null ? null : ctx.currentUser.id);
        \u0275\u0275advance(8);
        \u0275\u0275property("ngIf", ctx.txLoading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.txLoading && ctx.recentTransactions.length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.txLoading && ctx.recentTransactions.length > 0);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, TitleCasePipe, RouterLink], styles: ["\n\n/*# sourceMappingURL=dashboard.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardComponent, { className: "DashboardComponent", filePath: "app\\features\\dashboard\\dashboard.component.ts", lineNumber: 18 });
})();
export {
  DashboardComponent
};
//# sourceMappingURL=chunk-EUU7MCDM.js.map
