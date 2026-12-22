import {
  ViewPagesComponent
} from "./chunk-PH2GKAGU.js";
import {
  AddPagesComponent
} from "./chunk-RDWNT5L5.js";
import "./chunk-YLQNP567.js";
import "./chunk-MKAFARNR.js";
import "./chunk-2X7SY7AL.js";
import "./chunk-6LW5LIMK.js";
import "./chunk-ZYZPO5FH.js";
import "./chunk-ZNMVBIV2.js";
import "./chunk-YKCGCIGU.js";
import "./chunk-F3MQ27AH.js";
import "./chunk-YDYVGMUA.js";
import "./chunk-MVIWYJIL.js";
import "./chunk-F3WODG6H.js";
import "./chunk-J5TTWW34.js";
import "./chunk-SVY3RONR.js";
import "./chunk-HXQG4WAT.js";
import "./chunk-GI5L4GXC.js";
import "./chunk-R3K7FNON.js";
import "./chunk-TUZPKI7O.js";
import "./chunk-O7ZB6MOE.js";
import "./chunk-FQFI3AVP.js";
import "./chunk-WPFFAGKO.js";
import {
  StyleCardService
} from "./chunk-QMQFXJD2.js";
import "./chunk-NJX644NS.js";
import "./chunk-Y2MQVXAI.js";
import "./chunk-3WNK7VPK.js";
import "./chunk-CPYQQCEQ.js";
import "./chunk-KDF37PHW.js";
import "./chunk-7T6CRZMS.js";
import "./chunk-YELB4ARA.js";
import "./chunk-G47NRW6E.js";
import "./chunk-QLZSET65.js";
import "./chunk-HJ362DOP.js";
import "./chunk-SQ4QXD42.js";
import "./chunk-JFBTM4UU.js";
import "./chunk-7YMXR5OH.js";
import "./chunk-GGKV2WXM.js";
import "./chunk-BYRBR5IJ.js";
import "./chunk-ALB6PAAF.js";
import "./chunk-5Q3TKZLC.js";
import "./chunk-QRQ5OLUX.js";
import "./chunk-5STAPUKO.js";
import "./chunk-PYECXSJN.js";
import "./chunk-S3URLUSW.js";
import "./chunk-KBSFYQVQ.js";
import "./chunk-X4JIJ356.js";
import "./chunk-J45NQLTQ.js";
import "./chunk-P7XVOF4I.js";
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
} from "./chunk-GGRYNGAQ.js";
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
//# sourceMappingURL=chunk-OZEBSTKV.js.map
