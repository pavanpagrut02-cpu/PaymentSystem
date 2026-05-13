import {
  PaymentService
} from "./chunk-HDFGLL2T.js";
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
  FormControlDirective,
  FormControlName,
  FormGroupDirective,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-HITWP4E5.js";
import {
  AuthService,
  CommonModule,
  NgIf,
  TitleCasePipe,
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

// src/app/features/send-money/send-money.component.ts
function SendMoneyComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "div", 8);
    \u0275\u0275element(3, "i", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h5", 10);
    \u0275\u0275text(5, "Payment Successful!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 11);
    \u0275\u0275text(7, "Your money has been sent");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 12);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 13)(11, "div", 14)(12, "span", 15);
    \u0275\u0275text(13, "To");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 16);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 14)(17, "span", 15);
    \u0275\u0275text(18, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 17);
    \u0275\u0275element(20, "i", 9);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 14)(24, "span", 15);
    \u0275\u0275text(25, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span", 16);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 14)(29, "span", 15);
    \u0275\u0275text(30, "Transaction ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "span", 18);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(33, "button", 19);
    \u0275\u0275listener("click", function SendMoneyComponent_div_8_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.resetResult());
    });
    \u0275\u0275element(34, "i", 20);
    \u0275\u0275text(35, " Send Another Payment ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatAmount(ctx_r1.result.amount), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.result.receiverName);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 5, ctx_r1.result.status));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.result.description || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.result.transactionId);
  }
}
function SendMoneyComponent_div_9_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275element(1, "i", 30);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.errorMessage);
  }
}
function SendMoneyComponent_div_9_form_9_div_7_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Recipient ID is required");
    \u0275\u0275elementEnd();
  }
}
function SendMoneyComponent_div_9_form_9_div_7_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Enter a valid UUID format");
    \u0275\u0275elementEnd();
  }
}
function SendMoneyComponent_div_9_form_9_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275template(1, SendMoneyComponent_div_9_form_9_div_7_span_1_Template, 2, 0, "span", 28)(2, SendMoneyComponent_div_9_form_9_div_7_span_2_Template, 2, 0, "span", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["receiverId"].errors == null ? null : ctx_r1.f["receiverId"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["receiverId"].errors == null ? null : ctx_r1.f["receiverId"].errors["pattern"]);
  }
}
function SendMoneyComponent_div_9_form_9_div_14_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Amount is required");
    \u0275\u0275elementEnd();
  }
}
function SendMoneyComponent_div_9_form_9_div_14_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Minimum amount is \u20B91");
    \u0275\u0275elementEnd();
  }
}
function SendMoneyComponent_div_9_form_9_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275template(1, SendMoneyComponent_div_9_form_9_div_14_span_1_Template, 2, 0, "span", 28)(2, SendMoneyComponent_div_9_form_9_div_14_span_2_Template, 2, 0, "span", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["amount"].errors == null ? null : ctx_r1.f["amount"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["amount"].errors == null ? null : ctx_r1.f["amount"].errors["min"]);
  }
}
function SendMoneyComponent_div_9_form_9_span_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 49);
  }
}
function SendMoneyComponent_div_9_form_9_i_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 50);
  }
}
function SendMoneyComponent_div_9_form_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 31);
    \u0275\u0275listener("ngSubmit", function SendMoneyComponent_div_9_form_9_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onSendManual());
    });
    \u0275\u0275elementStart(1, "div", 32)(2, "label", 33);
    \u0275\u0275text(3, "Recipient User ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 34);
    \u0275\u0275element(5, "i", 35)(6, "input", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, SendMoneyComponent_div_9_form_9_div_7_Template, 3, 2, "div", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 32)(9, "label", 38);
    \u0275\u0275text(10, "Amount (\u20B9)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 34);
    \u0275\u0275element(12, "i", 39)(13, "input", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, SendMoneyComponent_div_9_form_9_div_14_Template, 3, 2, "div", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 32)(16, "label", 41);
    \u0275\u0275text(17, "Note ");
    \u0275\u0275elementStart(18, "span", 42);
    \u0275\u0275text(19, "(optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 34);
    \u0275\u0275element(21, "i", 43)(22, "input", 44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "button", 45);
    \u0275\u0275template(24, SendMoneyComponent_div_9_form_9_span_24_Template, 1, 0, "span", 46)(25, SendMoneyComponent_div_9_form_9_i_25_Template, 1, 0, "i", 47);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formGroup", ctx_r1.sendForm);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("is-invalid", ctx_r1.f["receiverId"].touched && ctx_r1.f["receiverId"].invalid);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["receiverId"].touched && ctx_r1.f["receiverId"].errors);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("is-invalid", ctx_r1.f["amount"].touched && ctx_r1.f["amount"].invalid);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["amount"].touched && ctx_r1.f["amount"].errors);
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.loading ? "Sending..." : "Send Money", " ");
  }
}
function SendMoneyComponent_div_9_div_10_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275element(1, "i", 30);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.qrError);
  }
}
function SendMoneyComponent_div_9_div_10_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 49);
  }
}
function SendMoneyComponent_div_9_div_10_i_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 58);
  }
}
function SendMoneyComponent_div_9_div_10_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59)(1, "div", 60);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "div", 61);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 62);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(8, "i", 63);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getInitial(ctx_r1.scannedUser.name), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.scannedUser.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.scannedUser.email);
  }
}
function SendMoneyComponent_div_9_div_10_form_16_div_7_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Amount is required");
    \u0275\u0275elementEnd();
  }
}
function SendMoneyComponent_div_9_div_10_form_16_div_7_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Minimum amount is \u20B91");
    \u0275\u0275elementEnd();
  }
}
function SendMoneyComponent_div_9_div_10_form_16_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275template(1, SendMoneyComponent_div_9_div_10_form_16_div_7_span_1_Template, 2, 0, "span", 28)(2, SendMoneyComponent_div_9_div_10_form_16_div_7_span_2_Template, 2, 0, "span", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.qf["amount"].errors == null ? null : ctx_r1.qf["amount"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.qf["amount"].errors == null ? null : ctx_r1.qf["amount"].errors["min"]);
  }
}
function SendMoneyComponent_div_9_div_10_form_16_span_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 49);
  }
}
function SendMoneyComponent_div_9_div_10_form_16_i_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 50);
  }
}
function SendMoneyComponent_div_9_div_10_form_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 31);
    \u0275\u0275listener("ngSubmit", function SendMoneyComponent_div_9_div_10_form_16_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onSendViaQr());
    });
    \u0275\u0275elementStart(1, "div", 32)(2, "label", 64);
    \u0275\u0275text(3, "Amount (\u20B9)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 34);
    \u0275\u0275element(5, "i", 39)(6, "input", 65);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, SendMoneyComponent_div_9_div_10_form_16_div_7_Template, 3, 2, "div", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 32)(9, "label", 66);
    \u0275\u0275text(10, "Note ");
    \u0275\u0275elementStart(11, "span", 42);
    \u0275\u0275text(12, "(optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 34);
    \u0275\u0275element(14, "i", 43)(15, "input", 67);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "button", 68);
    \u0275\u0275template(17, SendMoneyComponent_div_9_div_10_form_16_span_17_Template, 1, 0, "span", 46)(18, SendMoneyComponent_div_9_div_10_form_16_i_18_Template, 1, 0, "i", 47);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("formGroup", ctx_r1.qrScanForm);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("is-invalid", ctx_r1.qf["amount"].touched && ctx_r1.qf["amount"].invalid);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.qf["amount"].touched && ctx_r1.qf["amount"].errors);
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.loading ? "Sending..." : "Pay " + ctx_r1.scannedUser.name, " ");
  }
}
function SendMoneyComponent_div_9_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275template(1, SendMoneyComponent_div_9_div_10_div_1_Template, 4, 1, "div", 26);
    \u0275\u0275elementStart(2, "div", 32)(3, "label");
    \u0275\u0275text(4, "QR Data (User ID from QR code)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 34);
    \u0275\u0275element(6, "i", 51)(7, "input", 52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "small", 53);
    \u0275\u0275element(9, "i", 54);
    \u0275\u0275text(10, " Scan the recipient's QR code with your phone camera and paste the decoded text here. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 55);
    \u0275\u0275listener("click", function SendMoneyComponent_div_9_div_10_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onScanQr());
    });
    \u0275\u0275template(12, SendMoneyComponent_div_9_div_10_span_12_Template, 1, 0, "span", 46)(13, SendMoneyComponent_div_9_div_10_i_13_Template, 1, 0, "i", 56);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, SendMoneyComponent_div_9_div_10_div_15_Template, 9, 3, "div", 57)(16, SendMoneyComponent_div_9_div_10_form_16_Template, 20, 8, "form", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.qrError);
    \u0275\u0275advance(6);
    \u0275\u0275property("formControl", ctx_r1.qrScanForm.get("qrData"));
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.qrLoading || !((tmp_4_0 = ctx_r1.qrScanForm.get("qrData")) == null ? null : tmp_4_0.value));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.qrLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.qrLoading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.qrLoading ? "Looking up..." : "Lookup Recipient", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.scannedUser);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.scannedUser);
  }
}
function SendMoneyComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 22)(2, "button", 23);
    \u0275\u0275listener("click", function SendMoneyComponent_div_9_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setTab("manual"));
    });
    \u0275\u0275element(3, "i", 24);
    \u0275\u0275text(4, "Enter ID ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 23);
    \u0275\u0275listener("click", function SendMoneyComponent_div_9_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setTab("qr"));
    });
    \u0275\u0275element(6, "i", 25);
    \u0275\u0275text(7, "Scan QR ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, SendMoneyComponent_div_9_div_8_Template, 4, 1, "div", 26)(9, SendMoneyComponent_div_9_form_9_Template, 27, 11, "form", 27)(10, SendMoneyComponent_div_9_div_10_Template, 17, 8, "div", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background", ctx_r1.activeTab === "manual" ? "white" : "transparent")("color", ctx_r1.activeTab === "manual" ? "var(--primary)" : "var(--text-muted)")("box-shadow", ctx_r1.activeTab === "manual" ? "var(--shadow)" : "none");
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("background", ctx_r1.activeTab === "qr" ? "white" : "transparent")("color", ctx_r1.activeTab === "qr" ? "var(--primary)" : "var(--text-muted)")("box-shadow", ctx_r1.activeTab === "qr" ? "var(--shadow)" : "none");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.errorMessage);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.activeTab === "manual");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.activeTab === "qr");
  }
}
var SendMoneyComponent = class _SendMoneyComponent {
  constructor(fb, authService, paymentService, qrService, userService, toastService) {
    this.fb = fb;
    this.authService = authService;
    this.paymentService = paymentService;
    this.qrService = qrService;
    this.userService = userService;
    this.toastService = toastService;
    this.activeTab = "manual";
    this.loading = false;
    this.qrLoading = false;
    this.lookupLoading = false;
    this.result = null;
    this.errorMessage = "";
    this.scannedUser = null;
    this.qrError = "";
  }
  ngOnInit() {
    this.sendForm = this.fb.group({
      receiverId: ["", [Validators.required, Validators.pattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)]],
      amount: [null, [Validators.required, Validators.min(1)]],
      description: [""]
    });
    this.qrScanForm = this.fb.group({
      qrData: ["", [Validators.required]],
      amount: [null, [Validators.required, Validators.min(1)]],
      description: [""]
    });
  }
  get f() {
    return this.sendForm.controls;
  }
  get qf() {
    return this.qrScanForm.controls;
  }
  setTab(tab) {
    this.activeTab = tab;
    this.result = null;
    this.errorMessage = "";
    this.scannedUser = null;
    this.qrError = "";
  }
  lookupReceiver() {
    const id = this.sendForm.get("receiverId")?.value;
    if (!id || this.sendForm.get("receiverId")?.invalid)
      return;
  }
  onSendManual() {
    if (this.sendForm.invalid) {
      this.sendForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.errorMessage = "";
    this.result = null;
    this.paymentService.sendMoney(this.sendForm.value).subscribe({
      next: (res) => {
        this.result = res;
        this.loading = false;
        this.toastService.success(`\u20B9${res.amount} sent to ${res.receiverName} successfully!`);
        this.sendForm.reset();
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || "Payment failed. Please try again.";
        this.toastService.error(this.errorMessage);
      }
    });
  }
  onScanQr() {
    const qrData = this.qrScanForm.get("qrData")?.value?.trim();
    if (!qrData)
      return;
    this.qrLoading = true;
    this.scannedUser = null;
    this.qrError = "";
    this.qrService.scanQr({ qrData }).subscribe({
      next: (result) => {
        this.qrLoading = false;
        if (result?.id) {
          this.userService.getUserById(result.id).subscribe({
            next: (user) => {
              this.scannedUser = user;
              this.qrScanForm.patchValue({ qrData: result.id });
            },
            error: () => {
              this.scannedUser = { id: result.id, name: result.name ?? "User", email: result.email ?? "", phone: "", role: "" };
            }
          });
        }
      },
      error: (err) => {
        this.qrLoading = false;
        this.qrError = err.error?.message || "Invalid QR code. Please try again.";
      }
    });
  }
  onSendViaQr() {
    if (this.qrScanForm.invalid) {
      this.qrScanForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.errorMessage = "";
    this.result = null;
    const payload = {
      receiverId: this.qrScanForm.get("qrData")?.value,
      amount: this.qrScanForm.get("amount")?.value,
      description: this.qrScanForm.get("description")?.value
    };
    this.paymentService.sendMoney(payload).subscribe({
      next: (res) => {
        this.result = res;
        this.loading = false;
        this.toastService.success(`\u20B9${res.amount} sent to ${res.receiverName} successfully!`);
        this.qrScanForm.reset();
        this.scannedUser = null;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || "Payment failed. Please try again.";
        this.toastService.error(this.errorMessage);
      }
    });
  }
  formatAmount(amount) {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount);
  }
  getInitial(name) {
    return (name ?? "").charAt(0).toUpperCase() || "?";
  }
  resetResult() {
    this.result = null;
    this.scannedUser = null;
    this.errorMessage = "";
  }
  static {
    this.\u0275fac = function SendMoneyComponent_Factory(t) {
      return new (t || _SendMoneyComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(PaymentService), \u0275\u0275directiveInject(QrService), \u0275\u0275directiveInject(UserService), \u0275\u0275directiveInject(ToastService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SendMoneyComponent, selectors: [["app-send-money"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 10, vars: 2, consts: [[1, "page-header"], [1, "page-body"], [1, "row", "justify-content-center"], [1, "col-lg-7", "col-xl-6"], ["class", "pf-card mb-4", 4, "ngIf"], ["class", "pf-card", 4, "ngIf"], [1, "pf-card", "mb-4"], [2, "text-align", "center", "padding", "16px 0"], [2, "width", "64px", "height", "64px", "background", "#d1fae5", "border-radius", "50%", "display", "flex", "align-items", "center", "justify-content", "center", "margin", "0 auto 16px", "font-size", "30px", "color", "#059669"], [1, "bi", "bi-check-circle-fill"], [2, "font-weight", "700", "margin-bottom", "4px"], [2, "color", "var(--text-muted)", "font-size", "14px", "margin-bottom", "24px"], [2, "font-size", "36px", "font-weight", "800", "color", "var(--text)", "letter-spacing", "-1px", "margin-bottom", "24px"], [2, "display", "flex", "flex-direction", "column", "gap", "10px", "text-align", "left", "background", "var(--bg)", "border-radius", "12px", "padding", "16px", "margin-bottom", "20px"], [2, "display", "flex", "justify-content", "space-between", "font-size", "13px"], [2, "color", "var(--text-muted)"], [2, "font-weight", "600"], [1, "badge-status", "success"], [2, "font-weight", "600", "font-size", "11px", "word-break", "break-all"], [1, "btn-primary-pf", 3, "click"], [1, "bi", "bi-plus-circle"], [1, "pf-card"], [2, "display", "flex", "background", "var(--bg)", "border-radius", "10px", "padding", "4px", "margin-bottom", "24px"], [2, "flex", "1", "padding", "9px", "border", "none", "border-radius", "8px", "font-size", "13px", "font-weight", "600", "cursor", "pointer", "transition", "all 0.15s", 3, "click"], [1, "bi", "bi-keyboard", "me-2"], [1, "bi", "bi-qr-code-scan", "me-2"], ["class", "pf-alert error mb-3", 4, "ngIf"], ["novalidate", "", 3, "formGroup", "ngSubmit", 4, "ngIf"], [4, "ngIf"], [1, "pf-alert", "error", "mb-3"], [1, "bi", "bi-exclamation-triangle-fill"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "form-group"], ["for", "receiverId"], [1, "input-wrapper"], [1, "bi", "bi-person-badge"], ["id", "receiverId", "type", "text", "formControlName", "receiverId", "placeholder", "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx", 1, "form-control"], ["class", "invalid-feedback", 4, "ngIf"], ["for", "amount"], [1, "bi", "bi-currency-rupee"], ["id", "amount", "type", "number", "formControlName", "amount", "placeholder", "Enter amount (min \u20B91)", "min", "1", "step", "0.01", 1, "form-control"], ["for", "description"], [2, "color", "var(--text-muted)", "font-weight", "400"], [1, "bi", "bi-chat-text"], ["id", "description", "type", "text", "formControlName", "description", "placeholder", "e.g. Lunch split, Rent...", 1, "form-control"], ["type", "submit", 1, "btn-primary-pf", "mt-2", 3, "disabled"], ["class", "spinner-border spinner-border-sm", 4, "ngIf"], ["class", "bi bi-send-fill", 4, "ngIf"], [1, "invalid-feedback"], [1, "spinner-border", "spinner-border-sm"], [1, "bi", "bi-send-fill"], [1, "bi", "bi-qr-code"], ["type", "text", "placeholder", "Paste QR data here...", 1, "form-control", 3, "formControl"], [2, "color", "var(--text-muted)", "font-size", "12px", "margin-top", "6px", "display", "block"], [1, "bi", "bi-info-circle", "me-1"], ["type", "button", 1, "btn-outline-pf", "mb-4", "w-100", 3, "click", "disabled"], ["class", "bi bi-search", 4, "ngIf"], ["style", "background:var(--primary-light);border-radius:12px;padding:16px;margin-bottom:20px;display:flex;align-items:center;gap:14px;", 4, "ngIf"], [1, "bi", "bi-search"], [2, "background", "var(--primary-light)", "border-radius", "12px", "padding", "16px", "margin-bottom", "20px", "display", "flex", "align-items", "center", "gap", "14px"], [2, "width", "44px", "height", "44px", "border-radius", "50%", "background", "var(--primary)", "color", "white", "display", "flex", "align-items", "center", "justify-content", "center", "font-weight", "700", "font-size", "18px", "flex-shrink", "0"], [2, "font-weight", "700", "font-size", "15px", "color", "var(--text)"], [2, "font-size", "13px", "color", "var(--text-muted)"], [1, "bi", "bi-check-circle-fill", "ms-auto", 2, "color", "var(--success)", "font-size", "20px"], ["for", "qrAmount"], ["id", "qrAmount", "type", "number", "formControlName", "amount", "placeholder", "Enter amount (min \u20B91)", "min", "1", "step", "0.01", 1, "form-control"], ["for", "qrDesc"], ["id", "qrDesc", "type", "text", "formControlName", "description", "placeholder", "e.g. Lunch split...", 1, "form-control"], ["type", "submit", 1, "btn-primary-pf", 3, "disabled"]], template: function SendMoneyComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h1");
        \u0275\u0275text(2, "Send Money");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p");
        \u0275\u0275text(4, "Transfer funds instantly to any PayFlow user");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 1)(6, "div", 2)(7, "div", 3);
        \u0275\u0275template(8, SendMoneyComponent_div_8_Template, 36, 7, "div", 4)(9, SendMoneyComponent_div_9_Template, 11, 15, "div", 5);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(8);
        \u0275\u0275property("ngIf", ctx.result);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.result);
      }
    }, dependencies: [CommonModule, NgIf, TitleCasePipe, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormControlDirective, FormGroupDirective, FormControlName], styles: ["\n\n/*# sourceMappingURL=send-money.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SendMoneyComponent, { className: "SendMoneyComponent", filePath: "app\\features\\send-money\\send-money.component.ts", lineNumber: 28 });
})();
export {
  SendMoneyComponent
};
//# sourceMappingURL=chunk-TTQL33VA.js.map
