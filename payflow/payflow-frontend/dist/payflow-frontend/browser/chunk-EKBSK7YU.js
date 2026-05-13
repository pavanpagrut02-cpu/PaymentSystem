import {
  TransactionService
} from "./chunk-DFMKOTCW.js";
import {
  FormsModule
} from "./chunk-HITWP4E5.js";
import {
  AuthService,
  CommonModule,
  NgClass,
  NgForOf,
  NgIf,
  SlicePipe,
  TitleCasePipe,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction5,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-IMSBKYMZ.js";

// src/app/features/transactions/transactions.component.ts
var _c0 = () => ({ label: "All", value: "" });
var _c1 = () => ({ label: "Sent", value: "SEND" });
var _c2 = () => ({ label: "Received", value: "RECEIVE" });
var _c3 = () => ({ label: "Refund", value: "REFUND" });
var _c4 = () => ({ label: "Top-up", value: "TOP_UP" });
var _c5 = (a0, a1, a2, a3, a4) => [a0, a1, a2, a3, a4];
function TransactionsComponent_button_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 12);
    \u0275\u0275listener("click", function TransactionsComponent_button_11_Template_button_click_0_listener() {
      const filter_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.filterType = filter_r2.value);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const filter_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background", ctx_r2.filterType === filter_r2.value ? "var(--primary)" : "transparent")("border-color", ctx_r2.filterType === filter_r2.value ? "var(--primary)" : "var(--border)")("color", ctx_r2.filterType === filter_r2.value ? "white" : "var(--text-muted)");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", filter_r2.label, " ");
  }
}
function TransactionsComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.totalElements, " total transactions ");
  }
}
function TransactionsComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275element(1, "span", 15);
    \u0275\u0275elementEnd();
  }
}
function TransactionsComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275element(1, "i", 17);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.errorMessage);
  }
}
function TransactionsComponent_div_15_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275element(1, "i", 22);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "No transactions found.");
    \u0275\u0275elementEnd()();
  }
}
function TransactionsComponent_div_15_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 23)(2, "div", 24);
    \u0275\u0275element(3, "i", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 26)(5, "div", 27);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 28);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 29)(11, "span", 30);
    \u0275\u0275element(12, "i", 25);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 31);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "titlecase");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 32)(19, "div", 33);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 34);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "slice");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const tx_r4 = ctx.$implicit;
    const last_r5 = ctx.last;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275styleProp("padding-bottom", last_r5 ? "0" : "")("border-bottom", last_r5 ? "none" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.txClass(tx_r4.type));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.txIcon(tx_r4.type));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", tx_r4.description || \u0275\u0275pipeBind1(7, 16, tx_r4.type), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.formatDate(tx_r4.createdAt));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", tx_r4.status.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", tx_r4.status === "SUCCESS" ? "bi-check-circle-fill" : tx_r4.status === "FAILED" ? "bi-x-circle-fill" : "bi-clock-fill");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 18, tx_r4.status), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 20, tx_r4.type), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r2.isDebitForUser(tx_r4) ? "debit" : "credit");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r2.isDebitForUser(tx_r4) ? "\u2212" : "+", "", ctx_r2.formatAmount(tx_r4.amount), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(23, 22, tx_r4.id, 0, 16), "\u2026 ");
  }
}
function TransactionsComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275template(1, TransactionsComponent_div_15_div_1_Template, 4, 0, "div", 19)(2, TransactionsComponent_div_15_div_2_Template, 24, 26, "div", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.filteredTransactions.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.filteredTransactions);
  }
}
function TransactionsComponent_div_16_ng_container_3_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 40);
    \u0275\u0275listener("click", function TransactionsComponent_div_16_ng_container_3_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const p_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.goToPage(p_r8));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", p_r8 === ctx_r2.page);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", p_r8 + 1, " ");
  }
}
function TransactionsComponent_div_16_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, TransactionsComponent_div_16_ng_container_3_button_1_Template, 2, 3, "button", 39);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const p_r8 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", p_r8 === 0 || p_r8 === ctx_r2.totalPages - 1 || p_r8 >= ctx_r2.page - 2 && p_r8 <= ctx_r2.page + 2);
  }
}
function TransactionsComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "button", 36);
    \u0275\u0275listener("click", function TransactionsComponent_div_16_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.goToPage(ctx_r2.page - 1));
    });
    \u0275\u0275element(2, "i", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, TransactionsComponent_div_16_ng_container_3_Template, 2, 1, "ng-container", 20);
    \u0275\u0275elementStart(4, "button", 36);
    \u0275\u0275listener("click", function TransactionsComponent_div_16_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.goToPage(ctx_r2.page + 1));
    });
    \u0275\u0275element(5, "i", 38);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.page === 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.pages);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.page === ctx_r2.totalPages - 1);
  }
}
var TransactionsComponent = class _TransactionsComponent {
  constructor(authService, transactionService) {
    this.authService = authService;
    this.transactionService = transactionService;
    this.transactions = [];
    this.page = 0;
    this.pageSize = 20;
    this.totalPages = 0;
    this.totalElements = 0;
    this.loading = true;
    this.errorMessage = "";
    this.filterType = "";
    this.userId = "";
  }
  ngOnInit() {
    this.userId = this.authService.getCurrentUser()?.id ?? "";
    if (this.userId) {
      this.loadTransactions();
    }
  }
  loadTransactions() {
    this.loading = true;
    this.errorMessage = "";
    this.transactionService.getHistory(this.userId, this.page, this.pageSize).subscribe({
      next: (data) => {
        this.transactions = data.content ?? [];
        this.totalPages = data.totalPages ?? 0;
        this.totalElements = data.totalElements ?? 0;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err.error?.message || "Failed to load transactions.";
        this.loading = false;
      }
    });
  }
  goToPage(p) {
    if (p < 0 || p >= this.totalPages)
      return;
    this.page = p;
    this.loadTransactions();
  }
  get filteredTransactions() {
    if (!this.filterType)
      return this.transactions;
    return this.transactions.filter((t) => t.type === this.filterType);
  }
  get pages() {
    return Array.from({ length: this.totalPages }, (_, i) => i);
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
    return type === "SEND" ? "\u2212" : "+";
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
  isDebitForUser(tx) {
    return tx.senderId === this.userId;
  }
  static {
    this.\u0275fac = function TransactionsComponent_Factory(t) {
      return new (t || _TransactionsComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(TransactionService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TransactionsComponent, selectors: [["app-transactions"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 17, vars: 17, consts: [[1, "page-header"], [1, "page-body"], [1, "pf-card", "mb-4", 2, "padding", "16px 20px"], [2, "display", "flex", "align-items", "center", "gap", "12px", "flex-wrap", "wrap"], [2, "font-size", "13px", "font-weight", "600", "color", "var(--text-muted)"], [2, "display", "flex", "gap", "8px", "flex-wrap", "wrap"], ["style", "padding:5px 14px;border-radius:20px;border:1.5px solid;font-size:12px;font-weight:600;cursor:pointer;transition:all 0.15s;", 3, "background", "borderColor", "color", "click", 4, "ngFor", "ngForOf"], ["class", "ms-auto", "style", "font-size:13px;color:var(--text-muted);", 4, "ngIf"], ["class", "spinner-pf", 4, "ngIf"], ["class", "pf-alert error", 4, "ngIf"], ["class", "pf-card", 4, "ngIf"], ["class", "pf-pagination", 4, "ngIf"], [2, "padding", "5px 14px", "border-radius", "20px", "border", "1.5px solid", "font-size", "12px", "font-weight", "600", "cursor", "pointer", "transition", "all 0.15s", 3, "click"], [1, "ms-auto", 2, "font-size", "13px", "color", "var(--text-muted)"], [1, "spinner-pf"], [1, "spinner-border", 2, "width", "32px", "height", "32px", "border-width", "3px", "color", "var(--primary)"], [1, "pf-alert", "error"], [1, "bi", "bi-exclamation-triangle-fill"], [1, "pf-card"], ["class", "empty-state", 4, "ngIf"], [4, "ngFor", "ngForOf"], [1, "empty-state"], [1, "bi", "bi-inbox"], [1, "transaction-item"], [1, "tx-icon", 3, "ngClass"], [1, "bi", 3, "ngClass"], [1, "tx-details"], [1, "tx-title"], [1, "tx-sub"], [2, "display", "flex", "align-items", "center", "gap", "8px", "margin-top", "5px", "flex-wrap", "wrap"], [1, "badge-status", 3, "ngClass"], [2, "font-size", "11px", "color", "var(--text-muted)", "background", "var(--bg)", "border-radius", "6px", "padding", "2px 8px"], [2, "text-align", "right", "flex-shrink", "0"], [1, "tx-amount", 3, "ngClass"], [2, "font-size", "10px", "color", "var(--text-muted)", "margin-top", "3px", "word-break", "break-all", "max-width", "130px"], [1, "pf-pagination"], [3, "click", "disabled"], [1, "bi", "bi-chevron-left"], [1, "bi", "bi-chevron-right"], [3, "active", "click", 4, "ngIf"], [3, "click"]], template: function TransactionsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h1");
        \u0275\u0275text(2, "Transaction History");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p");
        \u0275\u0275text(4, "All your payments and transfers");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 1)(6, "div", 2)(7, "div", 3)(8, "span", 4);
        \u0275\u0275text(9, "Filter by:");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "div", 5);
        \u0275\u0275template(11, TransactionsComponent_button_11_Template, 2, 7, "button", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275template(12, TransactionsComponent_div_12_Template, 2, 1, "div", 7);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(13, TransactionsComponent_div_13_Template, 2, 0, "div", 8)(14, TransactionsComponent_div_14_Template, 4, 1, "div", 9)(15, TransactionsComponent_div_15_Template, 3, 2, "div", 10)(16, TransactionsComponent_div_16_Template, 6, 3, "div", 11);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(11);
        \u0275\u0275property("ngForOf", \u0275\u0275pureFunction5(11, _c5, \u0275\u0275pureFunction0(6, _c0), \u0275\u0275pureFunction0(7, _c1), \u0275\u0275pureFunction0(8, _c2), \u0275\u0275pureFunction0(9, _c3), \u0275\u0275pureFunction0(10, _c4)));
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.errorMessage && !ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && !ctx.errorMessage);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.totalPages > 1);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, SlicePipe, TitleCasePipe, FormsModule], styles: ["\n\n/*# sourceMappingURL=transactions.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TransactionsComponent, { className: "TransactionsComponent", filePath: "app\\features\\transactions\\transactions.component.ts", lineNumber: 16 });
})();
export {
  TransactionsComponent
};
//# sourceMappingURL=chunk-EKBSK7YU.js.map
