import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  MaxLengthValidator,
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

// src/app/features/auth/register/register.component.ts
function RegisterComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275element(1, "i", 42);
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
function RegisterComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275element(1, "i", 44);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.successMessage);
  }
}
function RegisterComponent_div_19_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Name is required");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_div_19_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Minimum 2 characters");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_div_19_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Maximum 100 characters");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275template(1, RegisterComponent_div_19_span_1_Template, 2, 0, "span", 46)(2, RegisterComponent_div_19_span_2_Template, 2, 0, "span", 46)(3, RegisterComponent_div_19_span_3_Template, 2, 0, "span", 46);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.f["name"].errors == null ? null : ctx_r0.f["name"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.f["name"].errors == null ? null : ctx_r0.f["name"].errors["minlength"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.f["name"].errors == null ? null : ctx_r0.f["name"].errors["maxlength"]);
  }
}
function RegisterComponent_div_26_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_div_26_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Enter a valid email address");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275template(1, RegisterComponent_div_26_span_1_Template, 2, 0, "span", 46)(2, RegisterComponent_div_26_span_2_Template, 2, 0, "span", 46);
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
function RegisterComponent_div_33_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Phone number is required");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_div_33_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Enter a valid 10-digit Indian mobile number");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_div_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275template(1, RegisterComponent_div_33_span_1_Template, 2, 0, "span", 46)(2, RegisterComponent_div_33_span_2_Template, 2, 0, "span", 46);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.f["phone"].errors == null ? null : ctx_r0.f["phone"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.f["phone"].errors == null ? null : ctx_r0.f["phone"].errors["pattern"]);
  }
}
function RegisterComponent_div_42_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Password is required");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_div_42_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Minimum 8 characters");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_div_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275template(1, RegisterComponent_div_42_span_1_Template, 2, 0, "span", 46)(2, RegisterComponent_div_42_span_2_Template, 2, 0, "span", 46);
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
function RegisterComponent_span_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 47);
  }
}
function RegisterComponent_i_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 48);
  }
}
var RegisterComponent = class _RegisterComponent {
  constructor(fb, authService, router) {
    this.fb = fb;
    this.authService = authService;
    this.router = router;
    this.loading = false;
    this.errorMessage = "";
    this.successMessage = "";
    this.showPassword = false;
  }
  ngOnInit() {
    this.registerForm = this.fb.group({
      name: ["", [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      email: ["", [Validators.required, Validators.email]],
      phone: [
        "",
        [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]
      ],
      password: ["", [Validators.required, Validators.minLength(8)]]
    });
  }
  get f() {
    return this.registerForm.controls;
  }
  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.errorMessage = "";
    this.successMessage = "";
    this.authService.register(this.registerForm.value).subscribe({
      next: () => {
        this.successMessage = "Account created! Redirecting to login...";
        setTimeout(() => this.router.navigate(["/login"]), 1800);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || "Registration failed. Please try again.";
      }
    });
  }
  static {
    this.\u0275fac = function RegisterComponent_Factory(t) {
      return new (t || _RegisterComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegisterComponent, selectors: [["app-register"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 76, vars: 21, consts: [[1, "auth-page"], [1, "auth-left"], [1, "auth-card"], [1, "auth-brand"], [1, "brand-icon"], [1, "bi", "bi-lightning-charge-fill"], ["class", "pf-alert error", 4, "ngIf"], ["class", "pf-alert success", 4, "ngIf"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "form-group"], ["for", "name"], [1, "input-wrapper"], [1, "bi", "bi-person"], ["id", "name", "type", "text", "formControlName", "name", "placeholder", "John Doe", "autocomplete", "name", 1, "form-control"], ["class", "invalid-feedback", 4, "ngIf"], ["for", "email"], [1, "bi", "bi-envelope"], ["id", "email", "type", "email", "formControlName", "email", "placeholder", "john@example.com", "autocomplete", "email", 1, "form-control"], ["for", "phone"], [1, "bi", "bi-phone"], ["id", "phone", "type", "tel", "formControlName", "phone", "placeholder", "9876543210", "autocomplete", "tel", "maxlength", "10", 1, "form-control"], ["for", "password"], [1, "bi", "bi-lock"], ["id", "password", "formControlName", "password", "placeholder", "Minimum 8 characters", "autocomplete", "new-password", 1, "form-control", 3, "type"], ["type", "button", 1, "toggle-password", 3, "click"], [1, "bi", 3, "ngClass"], ["type", "submit", 1, "btn-primary-pf", "mt-2", 3, "disabled"], ["class", "spinner-border spinner-border-sm", 4, "ngIf"], ["class", "bi bi-person-plus", 4, "ngIf"], [1, "auth-footer"], ["routerLink", "/login"], [1, "auth-right"], [1, "side-content", "text-white", 2, "position", "relative", "z-index", "1"], [2, "font-size", "48px", "margin-bottom", "24px"], [1, "bi", "bi-wallet2"], [2, "font-size", "28px", "font-weight", "800", "margin-bottom", "12px", "letter-spacing", "-0.5px"], [2, "opacity", "0.8", "font-size", "15px", "line-height", "1.7", "margin-bottom", "32px"], [2, "display", "flex", "flex-direction", "column", "gap", "12px"], [2, "display", "flex", "align-items", "center", "gap", "10px", "opacity", "0.9"], [1, "bi", "bi-check-circle-fill", 2, "color", "#6ee7b7", "font-size", "18px"], [2, "font-size", "14px"], [1, "pf-alert", "error"], [1, "bi", "bi-exclamation-triangle-fill"], [1, "pf-alert", "success"], [1, "bi", "bi-check-circle-fill"], [1, "invalid-feedback"], [4, "ngIf"], [1, "spinner-border", "spinner-border-sm"], [1, "bi", "bi-person-plus"]], template: function RegisterComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4);
        \u0275\u0275element(5, "i", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "h1");
        \u0275\u0275text(7, "Create Account");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "p");
        \u0275\u0275text(9, "Join PayFlow \u2014 it's free");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(10, RegisterComponent_div_10_Template, 4, 1, "div", 6)(11, RegisterComponent_div_11_Template, 4, 1, "div", 7);
        \u0275\u0275elementStart(12, "form", 8);
        \u0275\u0275listener("ngSubmit", function RegisterComponent_Template_form_ngSubmit_12_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275elementStart(13, "div", 9)(14, "label", 10);
        \u0275\u0275text(15, "Full Name");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 11);
        \u0275\u0275element(17, "i", 12)(18, "input", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275template(19, RegisterComponent_div_19_Template, 4, 3, "div", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "div", 9)(21, "label", 15);
        \u0275\u0275text(22, "Email Address");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "div", 11);
        \u0275\u0275element(24, "i", 16)(25, "input", 17);
        \u0275\u0275elementEnd();
        \u0275\u0275template(26, RegisterComponent_div_26_Template, 3, 2, "div", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "div", 9)(28, "label", 18);
        \u0275\u0275text(29, "Mobile Number");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "div", 11);
        \u0275\u0275element(31, "i", 19)(32, "input", 20);
        \u0275\u0275elementEnd();
        \u0275\u0275template(33, RegisterComponent_div_33_Template, 3, 2, "div", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "div", 9)(35, "label", 21);
        \u0275\u0275text(36, "Password");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "div", 11);
        \u0275\u0275element(38, "i", 22)(39, "input", 23);
        \u0275\u0275elementStart(40, "button", 24);
        \u0275\u0275listener("click", function RegisterComponent_Template_button_click_40_listener() {
          return ctx.showPassword = !ctx.showPassword;
        });
        \u0275\u0275element(41, "i", 25);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(42, RegisterComponent_div_42_Template, 3, 2, "div", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "button", 26);
        \u0275\u0275template(44, RegisterComponent_span_44_Template, 1, 0, "span", 27)(45, RegisterComponent_i_45_Template, 1, 0, "i", 28);
        \u0275\u0275text(46);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(47, "div", 29);
        \u0275\u0275text(48, " Already have an account?\xA0");
        \u0275\u0275elementStart(49, "a", 30);
        \u0275\u0275text(50, "Sign in");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(51, "div", 31)(52, "div", 32)(53, "div", 33);
        \u0275\u0275element(54, "i", 34);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(55, "h2", 35);
        \u0275\u0275text(56, " Your Digital Wallet ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(57, "p", 36);
        \u0275\u0275text(58, " Create your account and get started with your personal wallet. Send, receive and track money all in one place. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(59, "div", 37)(60, "div", 38);
        \u0275\u0275element(61, "i", 39);
        \u0275\u0275elementStart(62, "span", 40);
        \u0275\u0275text(63, "Instant wallet creation on registration");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(64, "div", 38);
        \u0275\u0275element(65, "i", 39);
        \u0275\u0275elementStart(66, "span", 40);
        \u0275\u0275text(67, "Personal QR code for quick payments");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(68, "div", 38);
        \u0275\u0275element(69, "i", 39);
        \u0275\u0275elementStart(70, "span", 40);
        \u0275\u0275text(71, "Real-time transaction notifications");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(72, "div", 38);
        \u0275\u0275element(73, "i", 39);
        \u0275\u0275elementStart(74, "span", 40);
        \u0275\u0275text(75, "Full transaction history & reporting");
        \u0275\u0275elementEnd()()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(10);
        \u0275\u0275property("ngIf", ctx.errorMessage);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.successMessage);
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.registerForm);
        \u0275\u0275advance(6);
        \u0275\u0275classProp("is-invalid", ctx.f["name"].touched && ctx.f["name"].invalid);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.f["name"].touched && ctx.f["name"].errors);
        \u0275\u0275advance(6);
        \u0275\u0275classProp("is-invalid", ctx.f["email"].touched && ctx.f["email"].invalid);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.f["email"].touched && ctx.f["email"].errors);
        \u0275\u0275advance(6);
        \u0275\u0275classProp("is-invalid", ctx.f["phone"].touched && ctx.f["phone"].invalid);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.f["phone"].touched && ctx.f["phone"].errors);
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
        \u0275\u0275textInterpolate1(" ", ctx.loading ? "Creating Account..." : "Create Account", " ");
      }
    }, dependencies: [CommonModule, NgClass, NgIf, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, FormGroupDirective, FormControlName, RouterLink], styles: ["\n\n/*# sourceMappingURL=register.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegisterComponent, { className: "RegisterComponent", filePath: "app\\features\\auth\\register\\register.component.ts", lineNumber: 20 });
})();
export {
  RegisterComponent
};
//# sourceMappingURL=chunk-SC75DKFO.js.map
