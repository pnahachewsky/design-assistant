import {
  AddPagesComponent
} from "./chunk-J46MGCZU.js";
import "./chunk-OVHQDOBG.js";
import "./chunk-7ZC2FKUP.js";
import "./chunk-FYJ4ZMBO.js";
import {
  ViewPagesComponent
} from "./chunk-HDQSOU7M.js";
import "./chunk-OBG7ARQR.js";
import "./chunk-7W5ZOYLF.js";
import "./chunk-EAXGRJJL.js";
import "./chunk-5XKJIZMS.js";
import "./chunk-OA7Z27PT.js";
import "./chunk-NAZIVWEE.js";
import {
  StyleCardService
} from "./chunk-UHQYYQK5.js";
import "./chunk-GKYWV7UT.js";
import "./chunk-PUY3PS5T.js";
import "./chunk-3FZMADQF.js";
import "./chunk-XINIBLYT.js";
import "./chunk-3BWZWSHL.js";
import "./chunk-6CUC34OD.js";
import "./chunk-RF5QGTKA.js";
import "./chunk-UA5MTOYQ.js";
import "./chunk-6SL7RO3I.js";
import "./chunk-IS2AQJIF.js";
import "./chunk-5SQW2KX2.js";
import "./chunk-YWQMGANZ.js";
import "./chunk-SZKVFKNB.js";
import "./chunk-SBZNLE65.js";
import "./chunk-2V2RLKTS.js";
import "./chunk-HB7ROFX7.js";
import "./chunk-2DSPBNIJ.js";
import "./chunk-JT5RT7OK.js";
import "./chunk-3N7KKEUV.js";
import "./chunk-SMBWNP2Q.js";
import "./chunk-QRQ5OLUX.js";
import "./chunk-PBCOLC5Q.js";
import "./chunk-LBMOWKXF.js";
import "./chunk-VWJTCBGL.js";
import "./chunk-PYECXSJN.js";
import "./chunk-PXTWGDV2.js";
import "./chunk-I7SXN4PH.js";
import "./chunk-JFBTM4UU.js";
import "./chunk-E3B7NQBW.js";
import "./chunk-MALREATY.js";
import "./chunk-ASAKCGK4.js";
import "./chunk-NJX644NS.js";
import "./chunk-L6QAP5VZ.js";
import "./chunk-PVPK6BBV.js";
import "./chunk-3SHGBJP6.js";
import "./chunk-EC3XEDCW.js";
import {
  ChangeDetectionStrategy,
  Component,
  TranslatePipe,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2
} from "./chunk-MB4XCYRB.js";
import "./chunk-DKTF6WIM.js";
import "./chunk-G55EJPVD.js";
import "./chunk-7XEOGBZ2.js";
import "./chunk-3RPP55HA.js";
import "./chunk-DBOW7BSZ.js";
import "./chunk-XMWDIV4O.js";
import "./chunk-YCXP4XZS.js";

// src/app/views/project/add-pages/add-pages.component.ts
var AddOrViewPagesComponent = class _AddOrViewPagesComponent {
  styleCardService = inject(StyleCardService);
  static \u0275fac = function AddOrViewPagesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AddOrViewPagesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AddOrViewPagesComponent, selectors: [["aida-add-or-view-pages"]], decls: 12, vars: 13, consts: [["id", "wb-cont"], [1, "flex", "flex-column", "gap-3", "mb-2"]], template: function AddOrViewPagesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h1", 0);
      \u0275\u0275text(1);
      \u0275\u0275pipe(2, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "p");
      \u0275\u0275text(4);
      \u0275\u0275pipe(5, "translate");
      \u0275\u0275pipe(6, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 1)(8, "div");
      \u0275\u0275element(9, "aida-add-pages");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "div");
      \u0275\u0275element(11, "aida-view-pages");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 7, "addPages._title"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(5, 9, "addPages.description"), "", \u0275\u0275pipeBind1(6, 11, "addPages.description2"));
      \u0275\u0275advance(4);
      \u0275\u0275classMap(ctx.styleCardService.cardStyles());
      \u0275\u0275advance(2);
      \u0275\u0275classMap(ctx.styleCardService.cardStyles());
    }
  }, dependencies: [AddPagesComponent, ViewPagesComponent, TranslatePipe], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AddOrViewPagesComponent, [{
    type: Component,
    args: [{ selector: "aida-add-or-view-pages", imports: [TranslatePipe, AddPagesComponent, ViewPagesComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<h1 id="wb-cont">{{ 'addPages._title' | translate }}</h1>
<p>{{ 'addPages.description' | translate }}{{ 'addPages.description2' | translate }}</p>

<!--Content-->
<div class="flex flex-column gap-3 mb-2">
  <!--Row 1: Add pages-->
  <div [class]="styleCardService.cardStyles()">
    <aida-add-pages />
  </div>
  <!--Row 2: View pages-->
  <div [class]="styleCardService.cardStyles()">
    <aida-view-pages />
  </div>
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AddOrViewPagesComponent, { className: "AddOrViewPagesComponent", filePath: "src/app/views/project/add-pages/add-pages.component.ts", lineNumber: 16 });
})();
export {
  AddOrViewPagesComponent
};
//# sourceMappingURL=chunk-6JHGUZGO.js.map
