import {
  ViewPagesComponent
} from "./chunk-7O5OXAAP.js";
import {
  AddPagesComponent
} from "./chunk-WNF7BSVC.js";
import "./chunk-6Q42UTDL.js";
import "./chunk-EO3MUAZ3.js";
import "./chunk-VN5F7KWK.js";
import "./chunk-ULKXFE4Q.js";
import "./chunk-5LR6WGGQ.js";
import "./chunk-WQG4AJ2C.js";
import "./chunk-EQXBT55V.js";
import "./chunk-UY4B7V5P.js";
import "./chunk-DJ7NSBBP.js";
import "./chunk-ICZYANJ4.js";
import "./chunk-NJ4NJG2V.js";
import "./chunk-OKXHGORZ.js";
import "./chunk-RMKKR3M2.js";
import "./chunk-T2MMDPSS.js";
import "./chunk-GDRO253A.js";
import "./chunk-N2YZA6N2.js";
import "./chunk-ABL4A6GL.js";
import "./chunk-TDDOWNFG.js";
import "./chunk-QFHXIYI5.js";
import "./chunk-FV3R5M5A.js";
import {
  StyleCardService
} from "./chunk-HX2B4USI.js";
import "./chunk-NJX644NS.js";
import "./chunk-JLEQMYTT.js";
import "./chunk-NDURBXHZ.js";
import "./chunk-2DL4U3FG.js";
import "./chunk-NWVRDJVP.js";
import "./chunk-HGLI5Z4L.js";
import "./chunk-SGMXV5QI.js";
import "./chunk-AOEKIIJ6.js";
import "./chunk-IPN5VBEW.js";
import "./chunk-CSYQYRCC.js";
import "./chunk-SBDZBXEU.js";
import "./chunk-JFBTM4UU.js";
import "./chunk-RMME53OG.js";
import "./chunk-FHHSNGMJ.js";
import "./chunk-MWP4UNX5.js";
import "./chunk-OBNVG5IQ.js";
import "./chunk-NIIE5FJ5.js";
import "./chunk-QRQ5OLUX.js";
import "./chunk-GYTDHF3O.js";
import "./chunk-KHSUUY6W.js";
import "./chunk-MJ5CYMAY.js";
import "./chunk-PL7LJVMP.js";
import "./chunk-CZGD6J2G.js";
import "./chunk-BVFCPHZM.js";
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
//# sourceMappingURL=chunk-6ZAKZRZC.js.map
