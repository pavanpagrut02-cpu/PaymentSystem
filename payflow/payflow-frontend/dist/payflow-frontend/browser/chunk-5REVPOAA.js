import {
  AuthService,
  CommonModule,
  NgClass,
  NgIf,
  TitleCasePipe,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-IMSBKYMZ.js";

// src/app/features/profile/profile.component.ts
function ProfileComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "span", 5);
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_7_div_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 49);
    \u0275\u0275element(2, "i", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "div", 24);
    \u0275\u0275text(5, "Member Since");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 25);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.memberSince);
  }
}
function ProfileComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "div", 8)(3, "div", 9);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h5", 10);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 11);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 12);
    \u0275\u0275element(10, "i", 13);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "div", 14);
    \u0275\u0275elementStart(14, "button", 15);
    \u0275\u0275listener("click", function ProfileComponent_div_7_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.logout());
    });
    \u0275\u0275element(15, "i", 16);
    \u0275\u0275text(16, " Sign Out ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 17)(18, "div", 18)(19, "h6", 19);
    \u0275\u0275text(20, "Account Information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 20)(22, "div", 21)(23, "div", 22);
    \u0275\u0275element(24, "i", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div")(26, "div", 24);
    \u0275\u0275text(27, "Full Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 25);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "div", 21)(31, "div", 26);
    \u0275\u0275element(32, "i", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div")(34, "div", 24);
    \u0275\u0275text(35, "Email Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 25);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "div", 21)(39, "div", 28);
    \u0275\u0275element(40, "i", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "div")(42, "div", 24);
    \u0275\u0275text(43, "Mobile Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div", 25);
    \u0275\u0275text(45);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(46, "div", 30)(47, "div", 31);
    \u0275\u0275element(48, "i", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "div", 33)(50, "div", 24);
    \u0275\u0275text(51, "User ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "div", 34);
    \u0275\u0275text(53);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(54, ProfileComponent_div_7_div_54_Template, 8, 1, "div", 35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "div", 36)(56, "h6", 37);
    \u0275\u0275text(57, "Quick Links");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "div", 38)(59, "div", 39)(60, "a", 40);
    \u0275\u0275element(61, "i", 41);
    \u0275\u0275elementStart(62, "span", 42);
    \u0275\u0275text(63, "Send Money");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(64, "div", 39)(65, "a", 43);
    \u0275\u0275element(66, "i", 44);
    \u0275\u0275elementStart(67, "span", 42);
    \u0275\u0275text(68, "History");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(69, "div", 39)(70, "a", 45);
    \u0275\u0275element(71, "i", 46);
    \u0275\u0275elementStart(72, "span", 42);
    \u0275\u0275text(73, "QR Code");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(74, "div", 39)(75, "a", 47);
    \u0275\u0275element(76, "i", 48);
    \u0275\u0275elementStart(77, "span", 42);
    \u0275\u0275text(78, "Dashboard");
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.userInitial, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.currentUser.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.currentUser.email);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r1.currentUser.role === "ADMIN" ? "#fef3c7" : "var(--primary-light)")("color", ctx_r1.currentUser.role === "ADMIN" ? "#92400e" : "var(--primary)");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.currentUser.role === "ADMIN" ? "bi-shield-fill" : "bi-person-fill");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 14, ctx_r1.currentUser.role), " ");
    \u0275\u0275advance(18);
    \u0275\u0275textInterpolate(ctx_r1.currentUser.name);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.currentUser.email);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.currentUser.phone || "Not provided");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.currentUser.id);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.currentUser.createdAt);
  }
}
var ProfileComponent = class _ProfileComponent {
  constructor(authService) {
    this.authService = authService;
    this.currentUser = null;
    this.loading = false;
  }
  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.loading = true;
      this.authService.getProfile().subscribe({
        next: (user) => {
          this.currentUser = user;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        }
      });
    }
  }
  get userInitial() {
    return this.currentUser?.name?.charAt(0)?.toUpperCase() ?? "U";
  }
  get memberSince() {
    if (!this.currentUser?.createdAt)
      return "N/A";
    return new Date(this.currentUser.createdAt).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }
  logout() {
    this.authService.logout();
  }
  static {
    this.\u0275fac = function ProfileComponent_Factory(t) {
      return new (t || _ProfileComponent)(\u0275\u0275directiveInject(AuthService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProfileComponent, selectors: [["app-profile"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 8, vars: 2, consts: [[1, "page-header"], [1, "page-body"], ["class", "spinner-pf", 4, "ngIf"], ["class", "row g-4", 4, "ngIf"], [1, "spinner-pf"], [1, "spinner-border", 2, "width", "32px", "height", "32px", "border-width", "3px", "color", "var(--primary)"], [1, "row", "g-4"], [1, "col-lg-4"], [1, "pf-card", 2, "text-align", "center"], [2, "width", "88px", "height", "88px", "border-radius", "50%", "background", "var(--primary-gradient)", "color", "white", "display", "flex", "align-items", "center", "justify-content", "center", "font-size", "36px", "font-weight", "700", "margin", "0 auto 16px"], [2, "font-weight", "700", "font-size", "20px", "margin-bottom", "4px"], [2, "color", "var(--text-muted)", "font-size", "14px", "margin-bottom", "16px"], [2, "display", "inline-flex", "align-items", "center", "gap", "6px", "padding", "5px 14px", "border-radius", "20px", "font-size", "12px", "font-weight", "700", "letter-spacing", "0.3px"], [1, "bi", 3, "ngClass"], [1, "divider", "mt-3"], [1, "btn-outline-pf", "w-100", 2, "justify-content", "center", "color", "var(--danger)", "border-color", "var(--danger)", 3, "click"], [1, "bi", "bi-box-arrow-right"], [1, "col-lg-8"], [1, "pf-card"], [2, "font-weight", "700", "font-size", "16px", "margin-bottom", "20px"], [2, "display", "flex", "flex-direction", "column", "gap", "16px"], [2, "display", "flex", "align-items", "center", "gap", "14px", "padding", "14px", "background", "var(--bg)", "border-radius", "10px"], [2, "width", "38px", "height", "38px", "border-radius", "10px", "background", "var(--primary-light)", "display", "flex", "align-items", "center", "justify-content", "center", "color", "var(--primary)", "font-size", "16px", "flex-shrink", "0"], [1, "bi", "bi-person"], [2, "font-size", "11px", "color", "var(--text-muted)", "font-weight", "600", "text-transform", "uppercase", "letter-spacing", "0.4px"], [2, "font-size", "15px", "font-weight", "600", "color", "var(--text)", "margin-top", "2px"], [2, "width", "38px", "height", "38px", "border-radius", "10px", "background", "#fef3c7", "display", "flex", "align-items", "center", "justify-content", "center", "color", "#d97706", "font-size", "16px", "flex-shrink", "0"], [1, "bi", "bi-envelope"], [2, "width", "38px", "height", "38px", "border-radius", "10px", "background", "#d1fae5", "display", "flex", "align-items", "center", "justify-content", "center", "color", "#059669", "font-size", "16px", "flex-shrink", "0"], [1, "bi", "bi-phone"], [2, "display", "flex", "align-items", "flex-start", "gap", "14px", "padding", "14px", "background", "var(--bg)", "border-radius", "10px"], [2, "width", "38px", "height", "38px", "border-radius", "10px", "background", "#fce7f3", "display", "flex", "align-items", "center", "justify-content", "center", "color", "#be185d", "font-size", "16px", "flex-shrink", "0"], [1, "bi", "bi-fingerprint"], [2, "flex", "1", "min-width", "0"], [2, "font-family", "monospace", "font-size", "12px", "font-weight", "600", "color", "var(--text)", "margin-top", "4px", "word-break", "break-all", "line-height", "1.6"], ["style", "display:flex;align-items:center;gap:14px;padding:14px;background:var(--bg);border-radius:10px;", 4, "ngIf"], [1, "pf-card", "mt-4"], [2, "font-weight", "700", "font-size", "16px", "margin-bottom", "16px"], [1, "row", "g-3"], [1, "col-6"], ["routerLink", "/send-money", "onmouseenter", "this.style.background='var(--primary-light)'", "onmouseleave", "this.style.background='var(--bg)'", 2, "display", "flex", "align-items", "center", "gap", "12px", "padding", "14px", "background", "var(--bg)", "border-radius", "10px", "text-decoration", "none", "color", "var(--text)", "transition", "all 0.15s"], [1, "bi", "bi-send-fill", 2, "font-size", "20px", "color", "var(--primary)"], [2, "font-size", "14px", "font-weight", "600"], ["routerLink", "/transactions", "onmouseenter", "this.style.background='var(--primary-light)'", "onmouseleave", "this.style.background='var(--bg)'", 2, "display", "flex", "align-items", "center", "gap", "12px", "padding", "14px", "background", "var(--bg)", "border-radius", "10px", "text-decoration", "none", "color", "var(--text)", "transition", "all 0.15s"], [1, "bi", "bi-clock-history", 2, "font-size", "20px", "color", "var(--warning)"], ["routerLink", "/qr-code", "onmouseenter", "this.style.background='var(--primary-light)'", "onmouseleave", "this.style.background='var(--bg)'", 2, "display", "flex", "align-items", "center", "gap", "12px", "padding", "14px", "background", "var(--bg)", "border-radius", "10px", "text-decoration", "none", "color", "var(--text)", "transition", "all 0.15s"], [1, "bi", "bi-qr-code-scan", 2, "font-size", "20px", "color", "var(--success)"], ["routerLink", "/dashboard", "onmouseenter", "this.style.background='var(--primary-light)'", "onmouseleave", "this.style.background='var(--bg)'", 2, "display", "flex", "align-items", "center", "gap", "12px", "padding", "14px", "background", "var(--bg)", "border-radius", "10px", "text-decoration", "none", "color", "var(--text)", "transition", "all 0.15s"], [1, "bi", "bi-house-door", 2, "font-size", "20px", "color", "#8b5cf6"], [2, "width", "38px", "height", "38px", "border-radius", "10px", "background", "#eff6ff", "display", "flex", "align-items", "center", "justify-content", "center", "color", "#2563eb", "font-size", "16px", "flex-shrink", "0"], [1, "bi", "bi-calendar3"]], template: function ProfileComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h1");
        \u0275\u0275text(2, "My Profile");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p");
        \u0275\u0275text(4, "Your account details and information");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 1);
        \u0275\u0275template(6, ProfileComponent_div_6_Template, 2, 0, "div", 2)(7, ProfileComponent_div_7_Template, 79, 16, "div", 3);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading && ctx.currentUser);
      }
    }, dependencies: [CommonModule, NgClass, NgIf, TitleCasePipe], styles: ["\n\n/*# sourceMappingURL=profile.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProfileComponent, { className: "ProfileComponent", filePath: "app\\features\\profile\\profile.component.ts", lineNumber: 13 });
})();
export {
  ProfileComponent
};
//# sourceMappingURL=chunk-5REVPOAA.js.map
