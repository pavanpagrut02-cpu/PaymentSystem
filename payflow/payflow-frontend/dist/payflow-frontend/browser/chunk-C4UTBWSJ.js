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
  NgClass,
  NgIf,
  Router,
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
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-IMSBKYMZ.js";

// src/app/features/auth/login/login.component.ts
function LoginComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275element(1, "i", 37);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.errorMessage);
  }
}
function LoginComponent_div_18_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_18_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Please enter a valid email");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275template(1, LoginComponent_div_18_span_1_Template, 2, 0, "span", 39)(2, LoginComponent_div_18_span_2_Template, 2, 0, "span", 39);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.f["email"].errors == null ? null : ctx_r0.f["email"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.f["email"].errors == null ? null : ctx_r0.f["email"].errors["email"]);
  }
}
function LoginComponent_div_27_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Password is required");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_27_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Minimum 8 characters");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275template(1, LoginComponent_div_27_span_1_Template, 2, 0, "span", 39)(2, LoginComponent_div_27_span_2_Template, 2, 0, "span", 39);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.f["password"].errors == null ? null : ctx_r0.f["password"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.f["password"].errors == null ? null : ctx_r0.f["password"].errors["minlength"]);
  }
}
function LoginComponent_span_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 40);
  }
}
function LoginComponent_i_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 41);
  }
}
var LoginComponent = class _LoginComponent {
  constructor(fb, authService, router) {
    this.fb = fb;
    this.authService = authService;
    this.router = router;
    this.loading = false;
    this.errorMessage = "";
    this.showPassword = false;
  }
  ngOnInit() {
    this.loginForm = this.fb.group({
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.minLength(8)]]
    });
  }
  get f() {
    return this.loginForm.controls;
  }
  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.errorMessage = "";
    this.authService.login(this.loginForm.value).subscribe({
      next: () => {
        this.authService.getProfile().subscribe({
          next: () => {
            this.loading = false;
            this.router.navigate(["/dashboard"]);
          },
          error: () => {
            this.loading = false;
            this.router.navigate(["/dashboard"]);
          }
        });
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || "Invalid email or password. Please try again.";
      }
    });
  }
  static {
    this.\u0275fac = function LoginComponent_Factory(t) {
      return new (t || _LoginComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 66, vars: 14, consts: [[1, "auth-page"], [1, "auth-left"], [1, "auth-card"], [1, "auth-brand"], [1, "brand-icon"], [1, "bi", "bi-lightning-charge-fill"], ["class", "pf-alert error", 4, "ngIf"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "form-group"], ["for", "email"], [1, "input-wrapper"], [1, "bi", "bi-envelope"], ["id", "email", "type", "email", "formControlName", "email", "placeholder", "john@example.com", "autocomplete", "email", 1, "form-control"], ["class", "invalid-feedback", 4, "ngIf"], ["for", "password"], [1, "bi", "bi-lock"], ["id", "password", "formControlName", "password", "placeholder", "Enter your password", "autocomplete", "current-password", 1, "form-control", 3, "type"], ["type", "button", 1, "toggle-password", 3, "click"], [1, "bi", 3, "ngClass"], ["type", "submit", 1, "btn-primary-pf", "mt-2", 3, "disabled"], ["class", "spinner-border spinner-border-sm", 4, "ngIf"], ["class", "bi bi-box-arrow-in-right", 4, "ngIf"], [1, "auth-footer"], ["routerLink", "/register"], [1, "auth-right"], [1, "side-content", "text-white", 2, "position", "relative", "z-index", "1"], [2, "font-size", "48px", "margin-bottom", "24px"], [2, "font-size", "28px", "font-weight", "800", "margin-bottom", "12px", "letter-spacing", "-0.5px"], [2, "opacity", "0.8", "font-size", "15px", "line-height", "1.7", "margin-bottom", "32px"], [2, "display", "flex", "flex-direction", "column", "gap", "16px"], [2, "display", "flex", "align-items", "center", "gap", "14px", "background", "rgba(255,255,255,0.1)", "border-radius", "12px", "padding", "14px 16px"], [1, "bi", "bi-shield-check-fill", 2, "font-size", "22px", "flex-shrink", "0"], [2, "font-weight", "700", "font-size", "14px"], [2, "opacity", "0.7", "font-size", "13px"], [1, "bi", "bi-lightning-fill", 2, "font-size", "22px", "flex-shrink", "0"], [1, "bi", "bi-qr-code-scan", 2, "font-size", "22px", "flex-shrink", "0"], [1, "pf-alert", "error"], [1, "bi", "bi-exclamation-triangle-fill"], [1, "invalid-feedback"], [4, "ngIf"], [1, "spinner-border", "spinner-border-sm"], [1, "bi", "bi-box-arrow-in-right"]], template: function LoginComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4);
        \u0275\u0275element(5, "i", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "h1");
        \u0275\u0275text(7, "PayFlow");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "p");
        \u0275\u0275text(9, "Sign in to your account");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(10, LoginComponent_div_10_Template, 4, 1, "div", 6);
        \u0275\u0275elementStart(11, "form", 7);
        \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_11_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275elementStart(12, "div", 8)(13, "label", 9);
        \u0275\u0275text(14, "Email Address");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "div", 10);
        \u0275\u0275element(16, "i", 11)(17, "input", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275template(18, LoginComponent_div_18_Template, 3, 2, "div", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "div", 8)(20, "label", 14);
        \u0275\u0275text(21, "Password");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 10);
        \u0275\u0275element(23, "i", 15)(24, "input", 16);
        \u0275\u0275elementStart(25, "button", 17);
        \u0275\u0275listener("click", function LoginComponent_Template_button_click_25_listener() {
          return ctx.showPassword = !ctx.showPassword;
        });
        \u0275\u0275element(26, "i", 18);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(27, LoginComponent_div_27_Template, 3, 2, "div", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "button", 19);
        \u0275\u0275template(29, LoginComponent_span_29_Template, 1, 0, "span", 20)(30, LoginComponent_i_30_Template, 1, 0, "i", 21);
        \u0275\u0275text(31);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(32, "div", 22);
        \u0275\u0275text(33, " Don't have an account?\xA0");
        \u0275\u0275elementStart(34, "a", 23);
        \u0275\u0275text(35, "Create one");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(36, "div", 24)(37, "div", 25)(38, "div", 26);
        \u0275\u0275element(39, "i", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(40, "h2", 27);
        \u0275\u0275text(41, " Fast & Secure Payments ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "p", 28);
        \u0275\u0275text(43, " Send money instantly to anyone, track all transactions in real time and pay with a simple QR scan. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "div", 29)(45, "div", 30);
        \u0275\u0275element(46, "i", 31);
        \u0275\u0275elementStart(47, "div")(48, "div", 32);
        \u0275\u0275text(49, "Bank-grade Security");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(50, "div", 33);
        \u0275\u0275text(51, "JWT authentication & encrypted transfers");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(52, "div", 30);
        \u0275\u0275element(53, "i", 34);
        \u0275\u0275elementStart(54, "div")(55, "div", 32);
        \u0275\u0275text(56, "Instant Transfers");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(57, "div", 33);
        \u0275\u0275text(58, "Send money in milliseconds");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(59, "div", 30);
        \u0275\u0275element(60, "i", 35);
        \u0275\u0275elementStart(61, "div")(62, "div", 32);
        \u0275\u0275text(63, "QR Code Payments");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(64, "div", 33);
        \u0275\u0275text(65, "Scan and pay in seconds");
        \u0275\u0275elementEnd()()()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(10);
        \u0275\u0275property("ngIf", ctx.errorMessage);
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.loginForm);
        \u0275\u0275advance(6);
        \u0275\u0275classProp("is-invalid", ctx.f["email"].touched && ctx.f["email"].invalid);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.f["email"].touched && ctx.f["email"].errors);
        \u0275\u0275advance(6);
        \u0275\u0275classProp("is-invalid", ctx.f["password"].touched && ctx.f["password"].invalid);
        \u0275\u0275property("type", ctx.showPassword ? "text" : "password");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.showPassword ? "bi-eye-slash" : "bi-eye");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.f["password"].touched && ctx.f["password"].errors);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.loading ? "Signing in..." : "Sign In", " ");
      }
    }, dependencies: [CommonModule, NgClass, NgIf, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], styles: ["\n\n/*# sourceMappingURL=login.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "app\\features\\auth\\login\\login.component.ts", lineNumber: 14 });
})();
export {
  LoginComponent
};
//# sourceMappingURL=chunk-C4UTBWSJ.js.map
