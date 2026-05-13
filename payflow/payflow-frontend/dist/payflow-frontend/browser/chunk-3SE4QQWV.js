import {
  QrService,
  UserService
} from "./chunk-RVVBYK33.js";
import {
  ToastService
} from "./chunk-43SAAXNU.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-HITWP4E5.js";
import {
  AuthService,
  CommonModule,
  NgIf,
  RouterLink,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-IMSBKYMZ.js";

// src/app/features/qr-code/qr-code.component.ts
var _c0 = () => ["/send-money"];
var _c1 = (a0) => ({ tab: "qr", userId: a0 });
function QrCodeComponent_div_15_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275element(1, "span", 23);
    \u0275\u0275elementEnd();
  }
}
function QrCodeComponent_div_15_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275element(1, "i", 25);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.qrError);
  }
}
function QrCodeComponent_div_15_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "div", 26);
    \u0275\u0275element(2, "img", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 28)(4, "div", 29);
    \u0275\u0275text(5, "Your User ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 30);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 31)(9, "button", 32);
    \u0275\u0275listener("click", function QrCodeComponent_div_15_div_8_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.copyUserId());
    });
    \u0275\u0275element(10, "i", 33);
    \u0275\u0275text(11, " Copy ID ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 32);
    \u0275\u0275listener("click", function QrCodeComponent_div_15_div_8_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.loadMyQr());
    });
    \u0275\u0275element(13, "i", 34);
    \u0275\u0275text(14, " Refresh ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r0.qrImageSrc, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r0.currentUser == null ? null : ctx_r0.currentUser.id, " ");
  }
}
function QrCodeComponent_div_15_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "button", 36);
    \u0275\u0275listener("click", function QrCodeComponent_div_15_div_9_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.loadMyQr());
    });
    \u0275\u0275element(2, "i", 34);
    \u0275\u0275text(3, " Try Again ");
    \u0275\u0275elementEnd()();
  }
}
function QrCodeComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 9)(2, "h6", 10);
    \u0275\u0275text(3, "Your Payment QR Code");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 11);
    \u0275\u0275text(5, " Share this QR with anyone to receive payments instantly ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, QrCodeComponent_div_15_div_6_Template, 2, 0, "div", 12)(7, QrCodeComponent_div_15_div_7_Template, 4, 1, "div", 13)(8, QrCodeComponent_div_15_div_8_Template, 15, 2, "div", 8)(9, QrCodeComponent_div_15_div_9_Template, 4, 0, "div", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 15)(11, "h6", 16);
    \u0275\u0275element(12, "i", 17);
    \u0275\u0275text(13, "How to use your QR ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 18)(15, "div", 19)(16, "div", 20);
    \u0275\u0275text(17, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 21);
    \u0275\u0275text(19, "Show your QR code to the sender");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 19)(21, "div", 20);
    \u0275\u0275text(22, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 21);
    \u0275\u0275text(24, "They scan it and enter the amount to send");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 19)(26, "div", 20);
    \u0275\u0275text(27, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 21);
    \u0275\u0275text(29, "Money lands in your wallet instantly!");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r0.qrLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.qrError);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.qrLoading && ctx_r0.qrData);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.qrLoading && !ctx_r0.qrData && ctx_r0.qrError);
  }
}
function QrCodeComponent_div_16_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275element(1, "i", 25);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.scanError);
  }
}
function QrCodeComponent_div_16_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51);
    \u0275\u0275text(1, " QR data is required ");
    \u0275\u0275elementEnd();
  }
}
function QrCodeComponent_div_16_span_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 52);
  }
}
function QrCodeComponent_div_16_i_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 53);
  }
}
function QrCodeComponent_div_16_div_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275element(1, "div", 55);
    \u0275\u0275elementStart(2, "div", 56)(3, "div", 57);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "div", 58);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 59);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(10, "i", 60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "a", 61);
    \u0275\u0275element(12, "i", 62);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r0.getInitial(ctx_r0.scannedUser.name), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.scannedUser.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.scannedUser.email);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(6, _c0))("queryParams", \u0275\u0275pureFunction1(7, _c1, ctx_r0.scannedUser.id));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Pay ", ctx_r0.scannedUser.name, " ");
  }
}
function QrCodeComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "div", 37)(2, "h6", 10);
    \u0275\u0275text(3, "Scan & Pay");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 11);
    \u0275\u0275text(5, " Enter the QR data from the recipient's QR code ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, QrCodeComponent_div_16_div_6_Template, 4, 1, "div", 38);
    \u0275\u0275elementStart(7, "form", 39);
    \u0275\u0275listener("ngSubmit", function QrCodeComponent_div_16_Template_form_ngSubmit_7_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onScanQr());
    });
    \u0275\u0275elementStart(8, "div", 40)(9, "label");
    \u0275\u0275text(10, "QR Data / User ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 41);
    \u0275\u0275element(12, "textarea", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, QrCodeComponent_div_16_div_13_Template, 2, 0, "div", 43);
    \u0275\u0275elementStart(14, "small", 44);
    \u0275\u0275element(15, "i", 45);
    \u0275\u0275text(16, " Use your phone camera to scan the QR code, then paste the decoded UUID here. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "button", 46);
    \u0275\u0275template(18, QrCodeComponent_div_16_span_18_Template, 1, 0, "span", 47)(19, QrCodeComponent_div_16_i_19_Template, 1, 0, "i", 48);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(21, QrCodeComponent_div_16_div_21_Template, 14, 9, "div", 49);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_4_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r0.scanError);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r0.scanForm);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("is-invalid", ((tmp_3_0 = ctx_r0.scanForm.get("qrData")) == null ? null : tmp_3_0.touched) && ((tmp_3_0 = ctx_r0.scanForm.get("qrData")) == null ? null : tmp_3_0.invalid));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_4_0 = ctx_r0.scanForm.get("qrData")) == null ? null : tmp_4_0.touched) && ((tmp_4_0 = ctx_r0.scanForm.get("qrData")) == null ? null : tmp_4_0.invalid));
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.scanLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.scanLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.scanLoading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.scanLoading ? "Looking up..." : "Look Up User", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.scannedUser && ctx_r0.scanDone);
  }
}
var QrCodeComponent = class _QrCodeComponent {
  constructor(authService, qrService, userService, toastService, fb) {
    this.authService = authService;
    this.qrService = qrService;
    this.userService = userService;
    this.toastService = toastService;
    this.fb = fb;
    this.activeTab = "my-qr";
    this.qrData = null;
    this.qrLoading = false;
    this.qrError = "";
    this.scannedUser = null;
    this.scanLoading = false;
    this.scanError = "";
    this.scanDone = false;
    this.currentUser = null;
  }
  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    this.scanForm = this.fb.group({
      qrData: ["", [Validators.required]]
    });
    this.loadMyQr();
  }
  setTab(tab) {
    this.activeTab = tab;
    this.scannedUser = null;
    this.scanError = "";
    this.scanDone = false;
  }
  loadMyQr() {
    if (!this.currentUser?.id)
      return;
    this.qrLoading = true;
    this.qrError = "";
    this.qrService.generateQr(this.currentUser.id).subscribe({
      next: (data) => {
        this.qrData = data;
        this.qrLoading = false;
      },
      error: (err) => {
        this.qrError = err.error?.message || "Failed to generate QR code.";
        this.qrLoading = false;
      }
    });
  }
  copyUserId() {
    if (this.currentUser?.id) {
      navigator.clipboard.writeText(this.currentUser.id).then(() => {
        this.toastService.success("User ID copied to clipboard!");
      });
    }
  }
  copyQrData() {
    if (this.qrData?.qrData) {
      navigator.clipboard.writeText(this.qrData.qrData).then(() => {
        this.toastService.success("QR data copied!");
      });
    }
  }
  onScanQr() {
    if (this.scanForm.invalid) {
      this.scanForm.markAllAsTouched();
      return;
    }
    this.scanLoading = true;
    this.scannedUser = null;
    this.scanError = "";
    this.scanDone = false;
    const qrData = this.scanForm.get("qrData")?.value?.trim();
    this.qrService.scanQr({ qrData }).subscribe({
      next: (result) => {
        this.scanLoading = false;
        this.scanDone = true;
        if (result?.id) {
          this.userService.getUserById(result.id).subscribe({
            next: (user) => {
              this.scannedUser = user;
              this.toastService.info(`Found user: ${user.name}`);
            },
            error: () => {
              this.scannedUser = {
                id: result.id,
                name: result.name ?? "Unknown User",
                email: result.email ?? "",
                phone: "",
                role: ""
              };
            }
          });
        }
      },
      error: (err) => {
        this.scanLoading = false;
        this.scanError = err.error?.message || "Invalid QR data. Please try again.";
      }
    });
  }
  get qrImageSrc() {
    if (!this.qrData?.qrImageBase64)
      return "";
    const base64 = this.qrData.qrImageBase64;
    return base64.startsWith("data:") ? base64 : `data:image/png;base64,${base64}`;
  }
  getInitial(name) {
    return (name ?? "").charAt(0).toUpperCase() || "?";
  }
  static {
    this.\u0275fac = function QrCodeComponent_Factory(t) {
      return new (t || _QrCodeComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(QrService), \u0275\u0275directiveInject(UserService), \u0275\u0275directiveInject(ToastService), \u0275\u0275directiveInject(FormBuilder));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _QrCodeComponent, selectors: [["app-qr-code"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 17, vars: 14, consts: [[1, "page-header"], [1, "page-body"], [1, "row", "justify-content-center"], [1, "col-lg-7", "col-xl-6"], [2, "display", "flex", "background", "var(--card-bg)", "border", "1px solid var(--border)", "border-radius", "12px", "padding", "4px", "margin-bottom", "24px", "box-shadow", "var(--shadow)"], [2, "flex", "1", "padding", "11px", "border", "none", "border-radius", "10px", "font-size", "14px", "font-weight", "600", "cursor", "pointer", "transition", "all 0.15s", "display", "flex", "align-items", "center", "justify-content", "center", "gap", "8px", 3, "click"], [1, "bi", "bi-qr-code"], [1, "bi", "bi-qr-code-scan"], [4, "ngIf"], [1, "pf-card", 2, "text-align", "center"], [2, "font-weight", "700", "font-size", "16px", "margin-bottom", "6px"], [2, "color", "var(--text-muted)", "font-size", "13px", "margin-bottom", "24px"], ["class", "spinner-pf", "style", "padding:60px;", 4, "ngIf"], ["class", "pf-alert error", "style", "text-align:left;", 4, "ngIf"], ["style", "margin-top:12px;", 4, "ngIf"], [1, "pf-card", "mt-4"], [2, "font-weight", "700", "font-size", "14px", "margin-bottom", "14px"], [1, "bi", "bi-question-circle", "me-2", 2, "color", "var(--primary)"], [2, "display", "flex", "flex-direction", "column", "gap", "12px"], [2, "display", "flex", "gap", "12px", "align-items", "flex-start"], [2, "width", "26px", "height", "26px", "border-radius", "50%", "background", "var(--primary-light)", "color", "var(--primary)", "display", "flex", "align-items", "center", "justify-content", "center", "font-size", "12px", "font-weight", "700", "flex-shrink", "0"], [2, "font-size", "13px"], [1, "spinner-pf", 2, "padding", "60px"], [1, "spinner-border", 2, "width", "36px", "height", "36px", "border-width", "3px", "color", "var(--primary)"], [1, "pf-alert", "error", 2, "text-align", "left"], [1, "bi", "bi-exclamation-triangle-fill"], [2, "background", "white", "border-radius", "16px", "padding", "20px", "display", "inline-block", "border", "2px solid var(--border)", "margin-bottom", "20px"], ["alt", "Your QR Code", 2, "width", "200px", "height", "200px", "display", "block", 3, "src"], [2, "background", "var(--bg)", "border-radius", "10px", "padding", "14px", "margin-bottom", "20px"], [2, "font-size", "12px", "color", "var(--text-muted)", "margin-bottom", "6px", "font-weight", "600"], [2, "font-family", "monospace", "font-size", "12px", "color", "var(--text)", "word-break", "break-all", "line-height", "1.6"], [2, "display", "flex", "gap", "10px", "justify-content", "center"], [1, "btn-outline-pf", 2, "flex", "1", 3, "click"], [1, "bi", "bi-clipboard"], [1, "bi", "bi-arrow-clockwise"], [2, "margin-top", "12px"], [1, "btn-primary-pf", 3, "click"], [1, "pf-card"], ["class", "pf-alert error mb-3", 4, "ngIf"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "form-group"], [2, "position", "relative"], ["formControlName", "qrData", "rows", "3", "placeholder", "Paste the decoded QR content here (UUID format)...", 1, "form-control", 2, "resize", "none", "font-family", "monospace", "font-size", "13px"], ["class", "invalid-feedback", 4, "ngIf"], [2, "color", "var(--text-muted)", "font-size", "12px", "margin-top", "6px", "display", "block"], [1, "bi", "bi-lightbulb", "me-1"], ["type", "submit", 1, "btn-primary-pf", 3, "disabled"], ["class", "spinner-border spinner-border-sm", 4, "ngIf"], ["class", "bi bi-search", 4, "ngIf"], ["style", "margin-top:24px;", 4, "ngIf"], [1, "pf-alert", "error", "mb-3"], [1, "invalid-feedback"], [1, "spinner-border", "spinner-border-sm"], [1, "bi", "bi-search"], [2, "margin-top", "24px"], [1, "divider"], [2, "background", "var(--primary-light)", "border-radius", "12px", "padding", "16px", "display", "flex", "align-items", "center", "gap", "14px", "margin-bottom", "16px"], [2, "width", "50px", "height", "50px", "border-radius", "50%", "background", "var(--primary)", "color", "white", "display", "flex", "align-items", "center", "justify-content", "center", "font-weight", "700", "font-size", "20px", "flex-shrink", "0"], [2, "font-weight", "700", "font-size", "16px", "color", "var(--text)"], [2, "font-size", "13px", "color", "var(--text-muted)"], [1, "bi", "bi-check-circle-fill", "ms-auto", 2, "color", "var(--success)", "font-size", "22px"], [1, "btn-primary-pf", 2, "text-decoration", "none", "display", "flex", 3, "routerLink", "queryParams"], [1, "bi", "bi-send-fill"]], template: function QrCodeComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h1");
        \u0275\u0275text(2, "QR Code");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p");
        \u0275\u0275text(4, "Generate your QR code or scan another user's QR to pay");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 1)(6, "div", 2)(7, "div", 3)(8, "div", 4)(9, "button", 5);
        \u0275\u0275listener("click", function QrCodeComponent_Template_button_click_9_listener() {
          return ctx.setTab("my-qr");
        });
        \u0275\u0275element(10, "i", 6);
        \u0275\u0275text(11, " My QR Code ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "button", 5);
        \u0275\u0275listener("click", function QrCodeComponent_Template_button_click_12_listener() {
          return ctx.setTab("scan");
        });
        \u0275\u0275element(13, "i", 7);
        \u0275\u0275text(14, " Scan QR ");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(15, QrCodeComponent_div_15_Template, 30, 4, "div", 8)(16, QrCodeComponent_div_16_Template, 22, 10, "div", 8);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(9);
        \u0275\u0275styleProp("background", ctx.activeTab === "my-qr" ? "var(--primary)" : "transparent")("color", ctx.activeTab === "my-qr" ? "white" : "var(--text-muted)")("box-shadow", ctx.activeTab === "my-qr" ? "0 4px 12px rgba(99,102,241,0.35)" : "none");
        \u0275\u0275advance(3);
        \u0275\u0275styleProp("background", ctx.activeTab === "scan" ? "var(--primary)" : "transparent")("color", ctx.activeTab === "scan" ? "white" : "var(--text-muted)")("box-shadow", ctx.activeTab === "scan" ? "0 4px 12px rgba(99,102,241,0.35)" : "none");
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.activeTab === "my-qr");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeTab === "scan");
      }
    }, dependencies: [CommonModule, NgIf, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], styles: ["\n\n/*# sourceMappingURL=qr-code.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(QrCodeComponent, { className: "QrCodeComponent", filePath: "app\\features\\qr-code\\qr-code.component.ts", lineNumber: 21 });
})();
export {
  QrCodeComponent
};
//# sourceMappingURL=chunk-3SE4QQWV.js.map
