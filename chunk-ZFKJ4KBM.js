import {
  LinksService,
  splitByAnchor
} from "./chunk-SYWQZNPR.js";
import {
  OpenRouterService,
  ToolsPromptKey,
  ToolsPrompts
} from "./chunk-UAXKWPIG.js";
import {
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  TabsModule
} from "./chunk-EO3MUAZ3.js";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupAddonModule,
  InputGroupModule
} from "./chunk-ICZYANJ4.js";
import {
  Tag,
  TagModule
} from "./chunk-NJ4NJG2V.js";
import {
  Table,
  TableModule
} from "./chunk-N2YZA6N2.js";
import "./chunk-ABL4A6GL.js";
import {
  RadioButton,
  RadioButtonModule
} from "./chunk-TDDOWNFG.js";
import "./chunk-QFHXIYI5.js";
import "./chunk-FV3R5M5A.js";
import {
  StyleCardService
} from "./chunk-HX2B4USI.js";
import {
  marker
} from "./chunk-NJX644NS.js";
import {
  Message,
  MessageModule
} from "./chunk-2DL4U3FG.js";
import {
  IftaLabel,
  IftaLabelModule
} from "./chunk-NWVRDJVP.js";
import "./chunk-HGLI5Z4L.js";
import {
  FetchService,
  getAnchorLinkContext,
  getCanadaLinkContext
} from "./chunk-SBDZBXEU.js";
import "./chunk-JFBTM4UU.js";
import {
  generateUrl,
  getUrlLang,
  is404,
  isValidUrl,
  normalizePath,
  normalizeUrl
} from "./chunk-MWP4UNX5.js";
import "./chunk-OBNVG5IQ.js";
import "./chunk-NIIE5FJ5.js";
import "./chunk-GYTDHF3O.js";
import {
  ToggleButton,
  ToggleButtonModule
} from "./chunk-KHSUUY6W.js";
import "./chunk-MJ5CYMAY.js";
import {
  normalizeText
} from "./chunk-PL7LJVMP.js";
import {
  InputText,
  InputTextModule,
  environment
} from "./chunk-CZGD6J2G.js";
import {
  Button,
  ButtonModule,
  DatePipe,
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  PercentPipe
} from "./chunk-BVFCPHZM.js";
import {
  ChangeDetectionStrategy,
  Component,
  Injectable,
  TranslatePipe,
  TranslateService,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstoreLet,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-GGRYNGAQ.js";
import "./chunk-DKTF6WIM.js";
import "./chunk-G55EJPVD.js";
import "./chunk-7XEOGBZ2.js";
import "./chunk-3RPP55HA.js";
import "./chunk-DBOW7BSZ.js";
import "./chunk-XMWDIV4O.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-YCXP4XZS.js";

// src/app/views/toolbox/standalone-tools/link-reports/services/link-reports-to-csv.service.ts
var LinkReportToCsvService = class _LinkReportToCsvService {
  translate = inject(TranslateService);
  exportAsCsv(page, name, columns, items) {
    const header = columns.map((col) => this.escape(this.translate.instant(col.header)));
    const body = items.map((item) => columns.map((col) => this.escape(this.format(item[col.field], col.type))).join(","));
    const rows = [header.join(","), ...body];
    const BOM = "\uFEFF";
    const blob = new Blob([BOM + rows.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const filePrefix = page.split("/").pop()?.replace(".html", "") || "page";
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filePrefix}-${name}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
  /** Cell value as text, by column type */
  format(value, type) {
    if (value == null)
      return "";
    if (type === "list" && Array.isArray(value))
      return value.join("; ");
    if (type === "date") {
      const date = new Date(value);
      return Number.isNaN(date.getTime()) ? String(value) : date.toISOString().slice(0, 10);
    }
    if (type === "status")
      return this.translate.instant(`linkReports.status.${value}`);
    if (type === "boolean")
      return this.translate.instant(value ? "common.yes" : "common.no");
    if (type === "linkContext") {
      const { title, missingAnchor } = value;
      return missingAnchor ? this.translate.instant("linkReports.problem.anchorMissing") : title ?? "";
    }
    if (type === "linkAndTextList")
      return value.map((r) => `${r.path} (${r.text})`).join("; ");
    if (type === "textProblem") {
      const { multipleTexts, sharedWith, anchorMissing, notFound, redirectedTo } = value;
      return [
        notFound ? this.translate.instant(`linkReports.problem.notFound`) : "",
        redirectedTo ? `${this.translate.instant(`linkReports.problem.redirectsTo`)} ${redirectedTo}` : "",
        anchorMissing ? this.translate.instant("linkReports.problem.anchorMissing") : "",
        multipleTexts ? this.translate.instant("linkReports.problem.multipleTextsForLink") : "",
        sharedWith.length ? `${this.translate.instant("linkReports.problem.multipleLinksForTextLeadin")} ${sharedWith.join("; ")}` : ""
      ].filter(Boolean).join(" | ");
    }
    if (type === "aiVerdict") {
      if (typeof value === "string")
        return value;
      const { verdict, confidence } = value;
      return `${this.translate.instant(`linkReports.verdict.${verdict}`)} (${Math.round(confidence * 100)}%)`;
    }
    return String(value);
  }
  /** Quotes fields that need it (stops Excel from treating a value as a formula) */
  escape(text) {
    const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
    return /[",\r\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
  }
  static \u0275fac = function LinkReportToCsvService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LinkReportToCsvService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LinkReportToCsvService, factory: _LinkReportToCsvService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LinkReportToCsvService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/views/toolbox/standalone-tools/link-reports/services/link-text-checker.service.ts
var LinkTextCheckerService = class _LinkTextCheckerService {
  fetchService = inject(FetchService);
  openRouterService = inject(OpenRouterService);
  /** Cached page content and status for the current report so only 1 fetch is needed per page */
  docCache = /* @__PURE__ */ new Map();
  /** Clears cached page content */
  clearCache() {
    this.docCache.clear();
  }
  /** Retrieves a doc from the cache or fetches it if missing */
  getPage(url) {
    return __async(this, null, function* () {
      let page = this.docCache.get(url);
      if (!page) {
        page = this.fetchService.fetchContentAndStatus(url, "both", 3, "none", true).catch(() => null);
        this.docCache.set(url, page);
      }
      return page;
    });
  }
  /** Step 1: Fetch & extract link context from a Canada.ca page (H1 + intro)
   * @Returns {@link LinkContext} or null
   */
  extractLinkContext(url, hash) {
    return __async(this, null, function* () {
      try {
        const page = yield this.getPage(url);
        if (!page)
          return null;
        const notFound = is404(page.status, page.finalUrl);
        if (notFound)
          return { source: hash ? "anchor" : "canada", title: null, intro: null, httpStatus: page.status, notFound: true };
        const redirectedTo = normalizeUrl(page.finalUrl) !== normalizeUrl(url) ? page.finalUrl : void 0;
        const context = hash ? getAnchorLinkContext(page.doc, hash) : getCanadaLinkContext(page.doc);
        return __spreadProps(__spreadValues({}, context), { httpStatus: page.status, redirectedTo });
      } catch (e) {
        return null;
      }
    });
  }
  /**
   * Step 2a: Check if link label is an exact match for the destination page content
   * @Returns {@link AiVerdict} or null
   */
  judgeExactMatch(sourceLinkText, destContext) {
    const norm = (s) => (s ?? "").trim().replace(/\s+/g, " ").toLocaleLowerCase();
    return sourceLinkText && norm(sourceLinkText) === norm(destContext.title) ? {
      verdict: "match",
      confidence: 1,
      matchedFields: [destContext.source === "anchor" ? "headings" : "h1"],
      rationale: destContext.source === "anchor" ? "Link text exactly matches the heading the anchor points to." : "Link text exactly matches the destination h1."
    } : null;
  }
  /**
   * Step 2: Ask the AI model whether a link label matches the destination page content
   * @Returns {@link AiVerdict} or null
   */
  judgeLinkText(sourceLinkText, destContext) {
    return __async(this, null, function* () {
      const userPayload = {
        sourceLinkText,
        destination: {
          destContext
        }
      };
      console.log(userPayload);
      const text = yield this.openRouterService.getTextFromAI(ToolsPrompts[ToolsPromptKey.LinkText], JSON.stringify(userPayload));
      const verdict = this.toLinkTextVerdict(text);
      if (verdict)
        return verdict;
      else
        return null;
    });
  }
  /** Step 3: Validate AI result & coerce to AiVerdict
   * @Returns {@link AiVerdict} or null
   */
  toLinkTextVerdict(judged) {
    if (typeof judged === "string") {
      try {
        judged = JSON.parse(judged);
      } catch (e) {
        return null;
      }
    }
    if (!judged || typeof judged !== "object")
      return null;
    const obj = judged;
    const verdict = obj["verdict"];
    if (verdict !== "match" && verdict !== "mismatch" && verdict !== "uncertain")
      return null;
    let confidence = Number(obj["confidence"]);
    if (!Number.isFinite(confidence))
      confidence = 0;
    confidence = Math.max(0, Math.min(1, confidence));
    let matchedFields;
    if (Array.isArray(obj["matchedFields"])) {
      const arr = obj["matchedFields"];
      const allowed = /* @__PURE__ */ new Set(["h1", "title", "ogTitle", "metaDescription", "headings", "bodyPreview"]);
      matchedFields = arr.filter((x) => {
        return typeof x === "string" && allowed.has(x);
      }).slice();
    }
    const out = { verdict, confidence };
    if (typeof obj["rationale"] === "string")
      out.rationale = obj["rationale"];
    if (matchedFields?.length)
      out.matchedFields = matchedFields;
    return out;
  }
  static \u0275fac = function LinkTextCheckerService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LinkTextCheckerService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LinkTextCheckerService, factory: _LinkTextCheckerService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LinkTextCheckerService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/views/toolbox/standalone-tools/link-reports/link-reports.component.ts
var _forTrack0 = ($index, $item) => $item.value;
var _forTrack1 = ($index, $item) => $item["value"];
var _forTrack2 = ($index, $item) => $item.field;
function LinkReportsComponent_Conditional_17_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th", 16);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "th", 16);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 16);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "common.type"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 5, "common.language.english"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 7, "common.language.french"));
  }
}
function LinkReportsComponent_Conditional_17_ng_template_11_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const row_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", row_r2.en, " ");
  }
}
function LinkReportsComponent_Conditional_17_ng_template_11_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 18);
  }
}
function LinkReportsComponent_Conditional_17_ng_template_11_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const row_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", row_r2.fr, " ");
  }
}
function LinkReportsComponent_Conditional_17_ng_template_11_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 18);
  }
}
function LinkReportsComponent_Conditional_17_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th", 17);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275conditionalCreate(5, LinkReportsComponent_Conditional_17_ng_template_11_Conditional_5_Template, 1, 1)(6, LinkReportsComponent_Conditional_17_ng_template_11_Conditional_6_Template, 1, 0, "i", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275conditionalCreate(8, LinkReportsComponent_Conditional_17_ng_template_11_Conditional_8_Template, 1, 1)(9, LinkReportsComponent_Conditional_17_ng_template_11_Conditional_9_Template, 1, 0, "i", 18);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, row_r2.label));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(row_r2.en ? 5 : 6);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(row_r2.fr ? 8 : 9);
  }
}
function LinkReportsComponent_Conditional_17_For_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-tab", 19);
    \u0275\u0275listener("click", function LinkReportsComponent_Conditional_17_For_24_Template_p_tab_click_0_listener() {
      const tab_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.generateReport(tab_r5));
    });
    \u0275\u0275elementStart(1, "div", 20);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tab_r5 = ctx.$implicit;
    \u0275\u0275property("value", tab_r5.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, tab_r5.title), " ");
  }
}
function LinkReportsComponent_Conditional_17_For_27_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "p-radiobutton", 24);
    \u0275\u0275listener("ngModelChange", function LinkReportsComponent_Conditional_17_For_27_For_9_Template_p_radiobutton_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      const tab_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      tab_r7.selectedReport.set($event);
      return \u0275\u0275resetView(ctx_r2.generateReport(tab_r7));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 25);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const report_r8 = ctx.$implicit;
    const \u0275$index_118_r9 = ctx.$index;
    const tab_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("inputId", tab_r7.reportType + \u0275$index_118_r9)("ngModel", tab_r7.selectedReport())("value", report_r8["value"]);
    \u0275\u0275advance();
    \u0275\u0275classProp("text-red", report_r8["devOnly"]);
    \u0275\u0275property("for", tab_r7.reportType + \u0275$index_118_r9);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 7, report_r8.label));
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-input-group", 29)(1, "p-iftalabel", 27);
    \u0275\u0275element(2, "input", 36);
    \u0275\u0275elementStart(3, "label", 37);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p-iftalabel", 27)(7, "input", 38);
    \u0275\u0275listener("blur", function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_8_Template_input_blur_7_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.updateH1Match(ctx_r2.currentH1Context(), ctx_r2.plannedH1Context()));
    })("ngModelChange", function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_8_Template_input_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.setPlannedH1Context($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "label", 39);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "p-inputgroup-addon", 40)(12, "p-button", 41);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275listener("onClick", function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_8_Template_p_button_onClick_12_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.checkAiH1Match(ctx_r2.plannedH1Context()));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_16_0;
    let tmp_18_0;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", (tmp_16_0 = ctx_r2.currentH1Context()) == null ? null : tmp_16_0.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 6, "common.h1.current"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", (tmp_18_0 = ctx_r2.plannedH1Context()) == null ? null : tmp_18_0.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 8, "common.h1.planned"));
    \u0275\u0275advance(3);
    \u0275\u0275property("label", \u0275\u0275pipeBind1(13, 10, "linkReports.button.aiLinkText"))("loading", ctx_r2.judgingH1());
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-button", 42);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("onClick", function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_12_Template_p_button_onClick_0_listener() {
      const btn_r13 = \u0275\u0275restoreView(_r12);
      return \u0275\u0275resetView(btn_r13.action());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const btn_r13 = ctx;
    \u0275\u0275property("icon", btn_r13.icon)("label", \u0275\u0275pipeBind1(1, 3, btn_r13.text))("loading", (btn_r13.loading == null ? null : btn_r13.loading()) ?? false);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-togglebutton", 43);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("ngModelChange", function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_13_Template_p_togglebutton_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r14);
      const table_r15 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(table_r15.toggle.set($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const table_r15 = \u0275\u0275nextContext();
    \u0275\u0275property("ngModel", table_r15.toggle())("offLabel", \u0275\u0275pipeBind1(1, 3, "common.toggle.showingAll"))("onLabel", \u0275\u0275pipeBind1(2, 5, "common.toggle.showingProblems"));
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 34);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r16 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, col_r16.header));
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr");
    \u0275\u0275repeaterCreate(1, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_1_For_2_Template, 3, 3, "th", null, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const columns_r17 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(columns_r17);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const text_r18 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(text_r18);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 45);
    \u0275\u0275repeaterCreate(1, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_1_For_2_Template, 2, 1, "li", 46, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r19 = \u0275\u0275nextContext().$implicit;
    const row_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(row_r20[col_r19.field]);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 46);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r19 = \u0275\u0275nextContext().$implicit;
    const row_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, row_r20[col_r19.field], "yyyy-MM-dd"));
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 48);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 18);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47);
    \u0275\u0275conditionalCreate(1, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_3_Conditional_1_Template, 1, 0, "i", 48)(2, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_3_Conditional_2_Template, 1, 0, "i", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r19 = \u0275\u0275nextContext().$implicit;
    const row_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r20[col_r19.field] ? 1 : 2);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    const col_r19 = \u0275\u0275nextContext().$implicit;
    const row_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "linkReports.status." + row_r20[col_r19.field]), " ");
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-tag", 49);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("value", \u0275\u0275pipeBind1(1, 1, "linkReports.problem.anchorMissing"));
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 50);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const context_r21 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(context_r21.title);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 18);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275conditionalCreate(1, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_5_Conditional_1_Template, 2, 3, "p-tag", 49)(2, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_5_Conditional_2_Template, 2, 1, "span", 50)(3, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_5_Conditional_3_Template, 1, 0, "i", 18);
  }
  if (rf & 2) {
    const col_r19 = \u0275\u0275nextContext().$implicit;
    const row_r20 = \u0275\u0275nextContext().$implicit;
    const context_r22 = \u0275\u0275storeLet(row_r20[col_r19.field]);
    \u0275\u0275advance();
    \u0275\u0275conditional(context_r22.missingAnchor ? 1 : (context_r22 == null ? null : context_r22.title) ? 2 : 3);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 51)(1, "span", 50);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "br");
    \u0275\u0275elementStart(4, "span", 52);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const page_r23 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(page_r23.text);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(page_r23.path);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 45);
    \u0275\u0275repeaterCreate(1, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_6_For_2_Template, 6, 2, "li", 51, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r19 = \u0275\u0275nextContext().$implicit;
    const row_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(row_r20[col_r19.field]);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "linkReports.problem.multipleTextsForLink"));
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_1_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const path_r24 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(path_r24);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 53);
    \u0275\u0275repeaterCreate(4, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_1_For_5_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const path_r25 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "linkReports.problem.multipleLinksForTextLeadin"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(path_r25.sharedWith);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275element(1, "p-tag", 49);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("value", \u0275\u0275pipeBind1(2, 1, "linkReports.problem.notFound"));
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const path_r25 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(2, 2, "linkReports.problem.redirectsTo"), " ", path_r25.redirectedTo);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275element(1, "p-tag", 54);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("value", \u0275\u0275pipeBind1(2, 1, "linkReports.problem.anchorMissing"));
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_0_Template, 3, 3, "div");
    \u0275\u0275conditionalCreate(1, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_1_Template, 6, 3);
    \u0275\u0275conditionalCreate(2, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_2_Template, 3, 3, "div");
    \u0275\u0275conditionalCreate(3, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_3_Template, 3, 4, "div");
    \u0275\u0275conditionalCreate(4, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_4_Template, 3, 3, "div");
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const path_r25 = \u0275\u0275readContextLet(0);
    \u0275\u0275conditional(path_r25.multipleTexts ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(path_r25.sharedWith.length ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(path_r25.notFound ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(path_r25.redirectedTo ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(path_r25.anchorMissing ? 4 : -1);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 18);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275conditionalCreate(1, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Template, 5, 5)(2, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_2_Template, 1, 0, "i", 18);
  }
  if (rf & 2) {
    const col_r19 = \u0275\u0275nextContext().$implicit;
    const row_r20 = \u0275\u0275nextContext().$implicit;
    const path_r26 = \u0275\u0275storeLet(row_r20[col_r19.field]);
    \u0275\u0275advance();
    \u0275\u0275conditional(path_r26 ? 1 : 2);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 55);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 56);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "percent");
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const verdict_r27 = \u0275\u0275readContextLet(0);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(1, 2, "linkReports.verdict." + verdict_r27.verdict), " (", \u0275\u0275pipeBind1(2, 4, verdict_r27.confidence), ") ");
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "linkReports.verdict.noContext"), " ");
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 18);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "linkReports.verdict.noResponse"), " ");
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275conditionalCreate(1, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_1_Template, 1, 0, "i", 55)(2, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_2_Template, 1, 0, "i", 56)(3, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_3_Template, 3, 6)(4, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_4_Template, 2, 3)(5, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_5_Template, 1, 0, "i", 18)(6, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_6_Template, 2, 3);
  }
  if (rf & 2) {
    const col_r19 = \u0275\u0275nextContext().$implicit;
    const row_r20 = \u0275\u0275nextContext().$implicit;
    const verdict_r28 = \u0275\u0275storeLet(row_r20[col_r19.field]);
    \u0275\u0275advance();
    \u0275\u0275conditional(verdict_r28 === "pending" ? 1 : verdict_r28 === "loading" ? 2 : verdict_r28 ? 3 : row_r20.context === null ? 4 : (row_r20.problem == null ? null : row_r20.problem.anchorMissing) || (row_r20.problem == null ? null : row_r20.problem.notFound) ? 5 : 6);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const col_r19 = \u0275\u0275nextContext().$implicit;
    const row_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", row_r20[col_r19.field], " ");
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 44);
    \u0275\u0275conditionalCreate(1, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_1_Template, 3, 0, "ul", 45)(2, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_2_Template, 3, 4, "span", 46)(3, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_3_Template, 3, 1, "div", 47)(4, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_4_Template, 2, 3)(5, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_5_Template, 4, 2)(6, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_6_Template, 3, 0, "ul", 45)(7, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Template, 3, 2)(8, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Template, 7, 2)(9, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Case_9_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_31_0;
    const col_r19 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_31_0 = col_r19.type) === "list" ? 1 : tmp_31_0 === "date" ? 2 : tmp_31_0 === "boolean" ? 3 : tmp_31_0 === "status" ? 4 : tmp_31_0 === "linkContext" ? 5 : tmp_31_0 === "linkAndTextList" ? 6 : tmp_31_0 === "textProblem" ? 7 : tmp_31_0 === "aiVerdict" ? 8 : 9);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr");
    \u0275\u0275repeaterCreate(1, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_For_2_Template, 10, 1, "td", 44, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const columns_r29 = ctx.columns;
    \u0275\u0275advance();
    \u0275\u0275repeater(columns_r29);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-table", 35);
    \u0275\u0275template(1, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_1_Template, 3, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(3, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_ng_template_3_Template, 3, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const table_r15 = \u0275\u0275nextContext();
    \u0275\u0275property("columns", table_r15.columns)("value", table_r15.data().items);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-message", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const table_r15 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, table_r15.emptyMessage));
  }
}
function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 27)(2, "h2", 28);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_8_Template, 14, 12, "p-input-group", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 30)(10, "p-button", 31);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275listener("onClick", function LinkReportsComponent_Conditional_17_For_27_Conditional_10_Template_p_button_onClick_10_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.exportCsv(ctx_r2.selectedTable()));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_12_Template, 2, 5, "p-button", 32);
    \u0275\u0275conditionalCreate(13, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_13_Template, 3, 7, "p-togglebutton", 33);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(14, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_14_Template, 1, 0, "i", 34)(15, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_15_Template, 5, 2, "p-table", 35)(16, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Conditional_16_Template, 3, 3, "p-message", 9);
  }
  if (rf & 2) {
    let tmp_19_0;
    let tmp_21_0;
    const table_r15 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 7, table_r15.title));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 9, table_r15.description));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.selectedTable() === "h1" ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("label", \u0275\u0275pipeBind1(11, 11, "common.exportCSV"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_19_0 = table_r15.button) ? 12 : -1, tmp_19_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(table_r15.toggle ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((table_r15.loading == null ? null : table_r15.loading()) ? 14 : ((tmp_21_0 = table_r15.data()) == null ? null : tmp_21_0.items == null ? null : tmp_21_0.items.length) ? 15 : 16);
  }
}
function LinkReportsComponent_Conditional_17_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-tabpanel", 15)(1, "p", 11);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "label", 21);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 22);
    \u0275\u0275repeaterCreate(8, LinkReportsComponent_Conditional_17_For_27_For_9_Template, 5, 9, "div", 23, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, LinkReportsComponent_Conditional_17_For_27_Conditional_10_Template, 17, 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_19_0;
    const tab_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", tab_r7.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 6, tab_r7.description));
    \u0275\u0275advance(2);
    \u0275\u0275property("for", tab_r7.reportType);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 8, "linkReports.chooseReport"));
    \u0275\u0275advance(2);
    \u0275\u0275property("id", tab_r7.reportType);
    \u0275\u0275advance();
    \u0275\u0275repeater(tab_r7.reportList);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_19_0 = ctx_r2.activeTable()) ? 10 : -1, tmp_19_0);
  }
}
function LinkReportsComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "h2", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 10);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 11);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p-table", 12);
    \u0275\u0275template(9, LinkReportsComponent_Conditional_17_ng_template_9_Template, 10, 9, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(11, LinkReportsComponent_Conditional_17_ng_template_11_Template, 10, 5, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div")(14, "h2", 10);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "p", 10);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "p", 11);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "p-tabs", 13);
    \u0275\u0275twoWayListener("valueChange", function LinkReportsComponent_Conditional_17_Template_p_tabs_valueChange_21_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedTab, $event) || (ctx_r2.selectedTab = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(22, "p-tablist");
    \u0275\u0275repeaterCreate(23, LinkReportsComponent_Conditional_17_For_24_Template, 4, 4, "p-tab", 14, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p-tabpanels");
    \u0275\u0275repeaterCreate(26, LinkReportsComponent_Conditional_17_For_27_Template, 11, 10, "p-tabpanel", 15, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r2.styleCardService.cardStyles());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 12, "linkReports.countFor"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.enUrl());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.frUrl());
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r2.countRows());
    \u0275\u0275advance(5);
    \u0275\u0275classMap(ctx_r2.styleCardService.cardStyles());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 14, "linkReports.reportFor"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.enUrl());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.frUrl());
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("value", ctx_r2.selectedTab);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.tabs);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.tabs);
  }
}
function LinkReportsComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-message", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "linkReports.countError"));
  }
}
function LinkReportsComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-message", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "linkReports.noPathMessage"));
  }
}
var LinkReportsComponent = class _LinkReportsComponent {
  translate = inject(TranslateService);
  styleCardService = inject(StyleCardService);
  linksService = inject(LinksService);
  linkTextCheckerService = inject(LinkTextCheckerService);
  linkReportToCsvService = inject(LinkReportToCsvService);
  fetchService = inject(FetchService);
  pageUrl = "";
  prod = environment.production;
  /**********************************************************
   ********** START OF SIGNALS AND OTHER VARIABLES **********
   **********************************************************/
  /** Selected page URLs */
  enUrl = signal(null, ...ngDevMode ? [{ debugName: "enUrl" }] : (
    /* istanbul ignore next */
    []
  ));
  frUrl = signal(null, ...ngDevMode ? [{ debugName: "frUrl" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Link counts, error, & loading signals */
  countRows = signal([], ...ngDevMode ? [{ debugName: "countRows" }] : (
    /* istanbul ignore next */
    []
  ));
  hasCountError = signal(false, ...ngDevMode ? [{ debugName: "hasCountError" }] : (
    /* istanbul ignore next */
    []
  ));
  loadingCount = signal(false, ...ngDevMode ? [{ debugName: "loadingCount" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Impact report signals */
  h1ImpactReport = signal(null, ...ngDevMode ? [{ debugName: "h1ImpactReport" }] : (
    /* istanbul ignore next */
    []
  ));
  anchorImpactReport = signal(null, ...ngDevMode ? [{ debugName: "anchorImpactReport" }] : (
    /* istanbul ignore next */
    []
  ));
  currentH1Context = signal(null, ...ngDevMode ? [{ debugName: "currentH1Context" }] : (
    /* istanbul ignore next */
    []
  ));
  plannedH1Context = signal(null, ...ngDevMode ? [{ debugName: "plannedH1Context" }] : (
    /* istanbul ignore next */
    []
  ));
  /** QA report signals  */
  refTextReport = signal(null, ...ngDevMode ? [{ debugName: "refTextReport" }] : (
    /* istanbul ignore next */
    []
  ));
  refEnFrReport = signal(null, ...ngDevMode ? [{ debugName: "refEnFrReport" }] : (
    /* istanbul ignore next */
    []
  ));
  outTextReport = signal(null, ...ngDevMode ? [{ debugName: "outTextReport" }] : (
    /* istanbul ignore next */
    []
  ));
  outEnFrReport = signal(null, ...ngDevMode ? [{ debugName: "outEnFrReport" }] : (
    /* istanbul ignore next */
    []
  ));
  loadingOutTextReport = signal(false, ...ngDevMode ? [{ debugName: "loadingOutTextReport" }] : (
    /* istanbul ignore next */
    []
  ));
  outTextContexts = signal([], ...ngDevMode ? [{ debugName: "outTextContexts" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Raw data report signals */
  mainRefLinksReport = signal(null, ...ngDevMode ? [{ debugName: "mainRefLinksReport" }] : (
    /* istanbul ignore next */
    []
  ));
  bcRefLinksReport = signal(null, ...ngDevMode ? [{ debugName: "bcRefLinksReport" }] : (
    /* istanbul ignore next */
    []
  ));
  childPathsReport = signal(null, ...ngDevMode ? [{ debugName: "childPathsReport" }] : (
    /* istanbul ignore next */
    []
  ));
  outLinksReport = signal(null, ...ngDevMode ? [{ debugName: "outLinksReport" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Selected report signals */
  selectedImpactReport = signal(null, ...ngDevMode ? [{ debugName: "selectedImpactReport" }] : (
    /* istanbul ignore next */
    []
  ));
  selectedQAReport = signal(null, ...ngDevMode ? [{ debugName: "selectedQAReport" }] : (
    /* istanbul ignore next */
    []
  ));
  selectedDataReport = signal(null, ...ngDevMode ? [{ debugName: "selectedDataReport" }] : (
    /* istanbul ignore next */
    []
  ));
  selectedTable = signal(null, ...ngDevMode ? [{ debugName: "selectedTable" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Latest AI run per report */
  aiRuns = /* @__PURE__ */ new Map();
  /** Show all rows or just problems */
  showProblems = signal(true, ...ngDevMode ? [{ debugName: "showProblems" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Reset data signals to default values (leave UI signals alone) */
  resetSignals() {
    this.enUrl.set(null);
    this.frUrl.set(null);
    this.countRows.set([]);
    this.hasCountError.set(false);
    this.loadingCount.set(true);
    this.h1ImpactReport.set(null);
    this.anchorImpactReport.set(null);
    this.currentH1Context.set(null);
    this.plannedH1Context.set(null);
    this.refTextReport.set(null);
    this.refEnFrReport.set(null);
    this.outTextReport.set(null);
    this.loadingOutTextReport.set(false);
    this.outEnFrReport.set(null);
    this.mainRefLinksReport.set(null);
    this.bcRefLinksReport.set(null);
    this.childPathsReport.set(null);
    this.outLinksReport.set(null);
    this.selectedImpactReport.set(null);
    this.selectedQAReport.set(null);
    this.selectedDataReport.set(null);
    this.selectedTable.set(null);
    this.showProblems.set(true);
  }
  /********** END OF SIGNALS AND OTHER VARIABLES **********/
  /*********************************************************************
   ********** START OF COMPUTED ROWS (FOR TOGGLEABLE REPORTS) **********
   *********************************************************************/
  /** Impact: H1 change report table - true while any H1 impact row is waiting for an AI verdict */
  judgingH1 = computed(() => !!this.h1ImpactReport()?.items.some((row) => row.verdict === "loading"), ...ngDevMode ? [{ debugName: "judgingH1" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Impact: H1 change report rows - shows all rows or just rows with problems */
  h1ImpactRows = computed(() => {
    const allRows = this.h1ImpactReport();
    if (!allRows || !this.showProblems())
      return allRows;
    return __spreadProps(__spreadValues({}, allRows), {
      items: allRows.items.filter((row) => {
        const v = row.verdict;
        const badVerdict = typeof v === "object" && v !== null && (v.verdict === "mismatch" || v.verdict === "uncertain");
        return v === "pending" || v === "loading" || badVerdict;
      })
    });
  }, ...ngDevMode ? [{ debugName: "h1ImpactRows" }] : (
    /* istanbul ignore next */
    []
  ));
  /** QA: Outgoing text table - true while any outgoing text row is waiting for an AI verdict */
  judgingOutText = computed(() => !!this.outTextReport()?.items.some((row) => row.verdict === "loading"), ...ngDevMode ? [{ debugName: "judgingOutText" }] : (
    /* istanbul ignore next */
    []
  ));
  /** QA: Outgoing text report rows - shows all rows or just rows with problems */
  outTextRows = computed(() => {
    const allRows = this.outTextReport();
    if (!allRows || !this.showProblems())
      return allRows;
    return __spreadProps(__spreadValues({}, allRows), {
      items: allRows.items.filter((row) => {
        const v = row.verdict;
        const badVerdict = typeof v === "object" && v !== null && (v.verdict === "mismatch" || v.verdict === "uncertain");
        return !!row.problem || v === "pending" || v === "loading" || badVerdict;
      })
    });
  }, ...ngDevMode ? [{ debugName: "outTextRows" }] : (
    /* istanbul ignore next */
    []
  ));
  /********** END OF COMPUTED ROWS (FOR TOGGLEABLE REPORTS) **********/
  /***************************************************************
   ********** START OF TAB & RADIO BUTTON CONFIGURATION **********
   ***************************************************************/
  /** Tab options: impact reports, qa reports, & raw data reports */
  selectedTab = signal(1, ...ngDevMode ? [{ debugName: "selectedTab" }] : (
    /* istanbul ignore next */
    []
  ));
  tabs = [
    {
      title: marker("linkReports.impact._title"),
      description: marker("linkReports.impact._description"),
      value: 1,
      reportList: this.impactReports,
      reportType: "impact",
      selectedReport: this.selectedImpactReport
    },
    {
      title: marker("linkReports.qa._title"),
      description: marker("linkReports.qa._description"),
      value: 2,
      reportList: this.qaReports,
      reportType: "qa",
      selectedReport: this.selectedQAReport
    },
    {
      title: marker("linkReports.data._title"),
      description: marker("linkReports.data._description"),
      value: 3,
      reportList: this.dataReports,
      reportType: "data",
      selectedReport: this.selectedDataReport
    }
  ];
  /** Impact report options */
  get impactReports() {
    return this.forEnv([
      { label: this.translate.instant("linkReports.impact.option.unpublish"), value: "unpublish", devOnly: true },
      { label: this.translate.instant("linkReports.impact.option.move"), value: "move", devOnly: true },
      { label: this.translate.instant("linkReports.impact.option.h1"), value: "h1" },
      { label: this.translate.instant("linkReports.impact.option.anchor"), value: "anchor" },
      { label: this.translate.instant("linkReports.impact.option.ajax"), value: "ajax", devOnly: true }
    ]);
  }
  /** QA report options */
  get qaReports() {
    return this.forEnv([
      { label: this.translate.instant("linkReports.qa.option.refText"), value: "refText", devOnly: true },
      { label: this.translate.instant("linkReports.qa.option.refEnFr"), value: "refEnFr", devOnly: true },
      { label: this.translate.instant("linkReports.qa.option.outText"), value: "outText" },
      { label: this.translate.instant("linkReports.qa.option.outEnFr"), value: "outEnFr", devOnly: true }
    ]);
  }
  /** Raw data report options */
  get dataReports() {
    return this.forEnv([
      { label: this.translate.instant("linkReports.data.option.mainRefLinks"), value: "mainRefLinks" },
      { label: this.translate.instant("linkReports.data.option.bcRefLinks"), value: "bcRefLinks" },
      { label: this.translate.instant("linkReports.data.option.childPaths"), value: "childPaths" },
      { label: this.translate.instant("linkReports.data.option.outLinks"), value: "outLinks" }
    ]);
  }
  /** Filters devOnly options out of the production build */
  forEnv(options) {
    return this.prod ? options.filter((option) => !option.devOnly) : options;
  }
  /** Generates a report when tab or radio button selection changes */
  generateReport(tab) {
    const enUrl = this.enUrl();
    const selectedReport = tab.selectedReport();
    this.selectedTable.set(selectedReport);
    if (!enUrl || !selectedReport)
      return;
    switch (tab.reportType) {
      case "impact":
        this.generateImpactReport(enUrl, selectedReport);
        break;
      case "qa":
        this.generateQAReport(enUrl, selectedReport);
        break;
      case "data": {
        this.getRawData(enUrl, selectedReport);
        break;
      }
    }
  }
  /********** END OF TAB & RADIO BUTTON CONFIGURATION **********/
  /**************************************************
   ********** START OF TABLE CONFIGURATION **********
   **************************************************/
  /** Table data */
  tableOptions = {
    //RAW DATA TABLES
    mainRefLinks: {
      title: marker("linkReports.data.option.mainRefLinks"),
      emptyMessage: marker("linkReports.noReferringLinks"),
      data: this.mainRefLinksReport,
      columns: [
        { header: marker("linkReports.th.referencedFrom"), field: "fromPath", type: "text" },
        { header: marker("linkReports.th.linkText"), field: "texts", type: "list" }
      ]
    },
    bcRefLinks: {
      title: marker("linkReports.data.option.bcRefLinks"),
      emptyMessage: marker("linkReports.noBreadcrumbLinks"),
      data: this.bcRefLinksReport,
      columns: [
        { header: marker("linkReports.th.referencedFrom"), field: "fromPath", type: "text" },
        { header: marker("linkReports.th.linkText"), field: "texts", type: "list" }
      ]
    },
    childPaths: {
      title: marker("linkReports.data.option.childPaths"),
      emptyMessage: marker("linkReports.noChildPages"),
      data: this.childPathsReport,
      columns: [
        { header: marker("linkReports.th.childPath"), field: "path", type: "text" },
        { header: marker("common.modified"), field: "lastmod", type: "date" },
        { header: marker("common.status"), field: "status", type: "status" }
      ]
    },
    outLinks: {
      title: marker("linkReports.data.option.outLinks"),
      emptyMessage: marker("linkReports.noOutgoingLinks"),
      data: this.outLinksReport,
      columns: [
        { header: marker("linkReports.th.linksTo"), field: "toPath", type: "text" },
        { header: marker("linkReports.th.linkText"), field: "texts", type: "list" },
        { header: marker("linkReports.th.linkLoc"), field: "kind", type: "status" },
        { header: marker("common.status"), field: "state", type: "status" }
      ]
    },
    //QA TABLES
    refText: {
      title: marker("linkReports.qa.option.refText"),
      emptyMessage: marker("linkReports.noReferringLinks"),
      data: this.refTextReport,
      columns: [
        { header: marker("linkReports.th.referencedFrom"), field: "fromPath", type: "text" },
        { header: marker("linkReports.th.linkText"), field: "texts", type: "list" }
      ]
    },
    outText: {
      title: marker("linkReports.qa.option.outText"),
      button: { text: marker("linkReports.button.aiLinkText"), action: () => this.generateOutTextReport(), icon: "pi pi-sparkles", loading: this.judgingOutText },
      toggle: this.showProblems,
      emptyMessage: marker("linkReports.noOutgoingLinks"),
      data: this.outTextRows,
      columns: [
        { header: marker("linkReports.th.linksTo"), field: "dest", type: "text" },
        { header: marker("linkReports.th.linkText"), field: "texts", type: "list" },
        { header: marker("linkReports.th.destContext"), field: "context", type: "linkContext" },
        { header: marker("linkReports.th.linkProblem"), field: "problem", type: "textProblem" },
        { header: marker("linkReports.th.aiVerdict"), field: "verdict", type: "aiVerdict" }
      ],
      loading: this.loadingOutTextReport
    },
    //IMPACT TABLES
    h1: {
      title: marker("linkReports.impact.option.h1"),
      toggle: this.showProblems,
      emptyMessage: marker("linkReports.noReferringLinks"),
      data: this.h1ImpactRows,
      columns: [
        { header: marker("linkReports.th.linkText"), field: "refText", type: "text" },
        { header: marker("linkReports.th.aiVerdict"), field: "verdict", type: "aiVerdict" },
        { header: marker("linkReports.th.referencedFrom"), field: "paths", type: "list" }
      ]
    },
    anchor: {
      title: marker("linkReports.impact.option.anchor"),
      emptyMessage: marker("linkReports.noAnchorLinks"),
      data: this.anchorImpactReport,
      columns: [
        { header: marker("linkReports.th.anchor"), field: "anchor", type: "text" },
        { header: marker("linkReports.th.anchorContext"), field: "context", type: "linkContext" },
        { header: marker("linkReports.th.referencedFrom"), field: "refs", type: "linkAndTextList" },
        { header: marker("linkReports.th.uniqueLinkTexts"), field: "texts", type: "list" }
      ]
    }
  };
  activeTable = computed(() => {
    const table = this.selectedTable();
    if (!table)
      return null;
    const config = this.tableOptions[table];
    return config && (config.data() || config.loading?.()) ? config : null;
  }, ...ngDevMode ? [{ debugName: "activeTable" }] : (
    /* istanbul ignore next */
    []
  ));
  exportCsv(key) {
    if (!key)
      return;
    const option = this.tableOptions[key];
    if (!option)
      return;
    const page = this.enUrl() ?? "unknown";
    this.linkReportToCsvService.exportAsCsv(page, key, option.columns, option.data()?.items ?? []);
  }
  /********** END OF TABLE CONFIGURATION **********/
  /**************************************************
   ********** START OF LINK COUNT FUNCTION **********
   **************************************************/
  getLinkCounts(path) {
    return __async(this, null, function* () {
      this.resetSignals();
      try {
        const lang = getUrlLang(path);
        const url = normalizeUrl(path);
        if (!lang || !isValidUrl(url))
          throw new Error("Invalid URL");
        const oppUrl = yield this.linksService.getPair(url);
        const enUrl = lang === "en" ? url : generateUrl(normalizePath((yield this.linksService.getPair(url)) ?? "").slice(1));
        const frUrl = lang === "fr" ? url : oppUrl ? generateUrl(normalizePath(oppUrl.slice(1))) : "";
        this.enUrl.set(enUrl);
        this.frUrl.set(frUrl);
        const [en, fr] = yield Promise.all([enUrl ? this.linksService.getCounts(enUrl) : null, frUrl ? this.linksService.getCounts(frUrl) : null]);
        const countTypes = [
          { key: "referrers", label: marker("linkReports.data.option.mainRefLinks") },
          { key: "breadcrumb", label: marker("linkReports.data.option.bcRefLinks") },
          { key: "children", label: marker("linkReports.data.option.childPaths") },
          { key: "outgoing", label: marker("linkReports.data.option.outLinks") }
        ];
        this.countRows.set(countTypes.map(({ key, label }) => ({
          label,
          en: en?.[key] ?? null,
          fr: fr?.[key] ?? null
        })));
      } catch (e) {
        this.hasCountError.set(true);
      } finally {
        this.loadingCount.set(false);
      }
    });
  }
  /********** END OF LINK COUNT FUNCTION **********/
  /*************************************************
   ********** START OF RAW DATA FUNCTIONS **********
   *************************************************/
  getRawData(path, mode) {
    return __async(this, null, function* () {
      const collator = new Intl.Collator(this.translate.currentLang() ?? "EN-CA", { sensitivity: "base" });
      switch (mode) {
        case "mainRefLinks":
          if (this.mainRefLinksReport() === null) {
            const mainRefReport = yield this.linksService.getReferrers(path);
            if (mainRefReport) {
              this.mainRefLinksReport.set(__spreadProps(__spreadValues({}, mainRefReport), {
                items: [...mainRefReport.items].sort((a, b) => collator.compare(a.fromPath[0] ?? "", b.fromPath[0] ?? ""))
              }));
            }
          }
          break;
        case "bcRefLinks":
          if (this.bcRefLinksReport() === null) {
            const bcRefReport = yield this.linksService.getReferrers(path, ["breadcrumb"]);
            if (bcRefReport) {
              this.bcRefLinksReport.set(__spreadProps(__spreadValues({}, bcRefReport), {
                items: [...bcRefReport.items].sort((a, b) => collator.compare(a.fromPath[0] ?? "", b.fromPath[0] ?? ""))
              }));
            }
          }
          break;
        case "childPaths":
          if (this.childPathsReport() === null) {
            const childReport = yield this.linksService.getChildren(path);
            if (childReport) {
              this.childPathsReport.set(__spreadProps(__spreadValues({}, childReport), {
                items: [...childReport.items].sort((a, b) => collator.compare(a.path[0] ?? "", b.path[0] ?? ""))
              }));
            }
          }
          break;
        case "outLinks":
          if (this.outLinksReport() === null) {
            const outReport = yield this.linksService.getOutgoing(path);
            if (outReport) {
              this.outLinksReport.set(__spreadProps(__spreadValues({}, outReport), {
                items: [...outReport.items].sort((a, b) => collator.compare(a.toPath[0] ?? "", b.toPath[0] ?? ""))
              }));
            }
          }
          break;
      }
      return;
    });
  }
  /********** END OF RAW DATA FUNCTIONS **********/
  /******************************************************
   ********** START OF IMPACT REPORT FUNCTIONS **********
   ******************************************************/
  generateImpactReport(path, mode) {
    return __async(this, null, function* () {
      const collator = new Intl.Collator(this.translate.currentLang() ?? "EN-CA", { sensitivity: "base" });
      switch (mode) {
        case "unpublish":
          break;
        case "move":
          break;
        case "h1": {
          if (this.mainRefLinksReport() === null) {
            yield this.getRawData(path, "mainRefLinks");
          }
          const refReport = this.mainRefLinksReport();
          if (!refReport)
            break;
          const context = yield this.linkTextCheckerService.extractLinkContext(path);
          this.currentH1Context.set(context);
          this.plannedH1Context.set(context);
          const byText = /* @__PURE__ */ new Map();
          for (const ref of refReport.items) {
            for (const { hash, text } of ref.links) {
              if (hash || !text)
                continue;
              const key = normalizeText(text);
              const entry = byText.get(key) ?? { refText: text, paths: /* @__PURE__ */ new Set() };
              entry.paths.add(ref.fromPath);
              byText.set(key, entry);
            }
          }
          this.h1ImpactReport.set({
            items: [...byText.values()].map(({ refText, paths }) => ({
              refText,
              verdict: context ? this.linkTextCheckerService.judgeExactMatch(refText, context) ?? "pending" : null,
              paths: [...paths].sort(collator.compare)
            })).sort((a, b) => b.paths.length - a.paths.length || collator.compare(a.refText, b.refText)),
            nextCursor: refReport.nextCursor
          });
          break;
        }
        case "anchor": {
          if (this.mainRefLinksReport() === null) {
            yield this.getRawData(path, "mainRefLinks");
          }
          const refReport = this.mainRefLinksReport();
          if (!refReport)
            break;
          const doc = yield this.fetchService.fetchContent(path).catch(() => null);
          const targetOf = (hash) => {
            if (!doc)
              return { title: null, missingAnchor: false };
            const id = decodeURIComponent(hash);
            const el = doc.getElementById(id) ?? doc.querySelector(`[name="${CSS.escape(id)}"]`);
            if (!el)
              return { title: null, missingAnchor: true };
            const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
            return { title: text.length > 50 ? `${text.slice(0, 49)}\u2026` : text, missingAnchor: false };
          };
          const byAnchor = /* @__PURE__ */ new Map();
          for (const ref of refReport.items) {
            for (const { hash, text } of ref.links) {
              if (!hash)
                continue;
              const entry = byAnchor.get(hash) ?? { refs: /* @__PURE__ */ new Map(), texts: /* @__PURE__ */ new Set() };
              entry.refs.set(`${ref.fromPath}|${text}`, { path: ref.fromPath, text });
              if (text)
                entry.texts.add(text);
              byAnchor.set(hash, entry);
            }
          }
          this.anchorImpactReport.set({
            items: [...byAnchor].map(([hash, { refs, texts }]) => ({
              anchor: `#${hash}`,
              context: targetOf(hash),
              refs: [...refs.values()].sort((a, b) => collator.compare(a.path, b.path) || collator.compare(a.text, b.text)),
              texts: [...texts].sort(collator.compare)
            })).sort((a, b) => collator.compare(a.anchor, b.anchor)),
            nextCursor: refReport.nextCursor
          });
          break;
        }
        case "ajax":
          break;
      }
    });
  }
  /** H1 impact report: set context for planned H1 change */
  setPlannedH1Context(title) {
    this.plannedH1Context.update((context) => __spreadProps(__spreadValues({}, context ?? { source: "canada", intro: null }), { title }));
  }
  /** H1 impact report: update table for exact matches and set remainder to pending */
  updateH1Match(currentH1Context, plannedH1Context) {
    const report = this.h1ImpactReport();
    if (!plannedH1Context || currentH1Context?.title === plannedH1Context?.title || !report)
      return;
    this.h1ImpactReport.set(__spreadProps(__spreadValues({}, report), {
      items: report.items.map((item) => __spreadProps(__spreadValues({}, item), { verdict: item.refText ? this.linkTextCheckerService.judgeExactMatch(item.refText, plannedH1Context) ?? "pending" : null }))
    }));
  }
  // H1 impact: every row is judged against the same (planned) H1
  checkAiH1Match(linkContext) {
    this.judgeRows(this.h1ImpactReport, (row) => row.refText, () => linkContext);
  }
  /********** END OF IMPACT REPORT FUNCTIONS **********/
  /**************************************************
   ********** START OF QA REPORT FUNCTIONS **********
   **************************************************/
  outTextInitialRun = 0;
  generateQAReport(path, mode) {
    return __async(this, null, function* () {
      const collator = new Intl.Collator(this.translate.currentLang() ?? "EN-CA", { sensitivity: "base" });
      switch (mode) {
        case "refText": {
          if (this.mainRefLinksReport() === null) {
            yield this.getRawData(path, "mainRefLinks");
          }
          const refReport = this.mainRefLinksReport();
          if (refReport) {
            this.refTextReport.set(__spreadProps(__spreadValues({}, refReport), {
              items: [...refReport.items].sort((a, b) => collator.compare(a.texts[0] ?? "", b.texts[0] ?? ""))
            }));
          }
          break;
        }
        case "refEnFr": {
          if (this.mainRefLinksReport() === null) {
            yield this.getRawData(path, "mainRefLinks");
          }
          const refReport = this.mainRefLinksReport();
          if (refReport) {
            this.refEnFrReport.set(__spreadProps(__spreadValues({}, refReport), {
              items: [...refReport.items].sort((a, b) => collator.compare(a.texts[0] ?? "", b.texts[0] ?? ""))
            }));
          }
          break;
        }
        case "outText": {
          this.linkTextCheckerService.clearCache();
          const run = ++this.outTextInitialRun;
          this.loadingOutTextReport.set(true);
          try {
            if (this.outLinksReport() === null) {
              yield this.getRawData(path, "outLinks");
            }
            const outReport = this.outLinksReport();
            if (!outReport)
              break;
            const destOf = (row) => normalizePath(row.toPath) + (row.hash ? `#${row.hash}` : "");
            const items = outReport.items.filter((item) => item.kind !== "breadcrumb").flatMap(splitByAnchor).flatMap((row) => row.texts.map((text) => __spreadProps(__spreadValues({}, row), { texts: [text] }))).sort((a, b) => collator.compare(destOf(a), destOf(b)) || collator.compare(a.texts[0] ?? "", b.texts[0] ?? ""));
            const normText = (text) => text.trim().replace(/\s+/g, " ").toLocaleLowerCase();
            const destsByText = /* @__PURE__ */ new Map();
            const textsByDest = /* @__PURE__ */ new Map();
            for (const row of items) {
              const dest = destOf(row);
              for (const text of row.texts) {
                const key = normText(text);
                if (!key)
                  continue;
                let set = destsByText.get(key);
                if (!set)
                  destsByText.set(key, set = /* @__PURE__ */ new Set());
                set.add(dest);
                textsByDest.set(dest, (textsByDest.get(dest) ?? /* @__PURE__ */ new Set()).add(key));
              }
            }
            const contexts = [];
            for (const row of items) {
              const destContext = yield this.linkTextCheckerService.extractLinkContext(generateUrl(normalizePath(row.toPath)), row.hash);
              contexts.push(destContext ?? null);
            }
            this.outTextContexts.set(contexts);
            if (run !== this.outTextInitialRun)
              break;
            this.outTextReport.set(__spreadProps(__spreadValues({}, outReport), {
              items: items.map((row, i) => {
                const dest = destOf(row);
                const distinctTexts = new Set(row.texts.map(normText).filter(Boolean));
                const textSharedWith = /* @__PURE__ */ new Set();
                for (const t of distinctTexts) {
                  for (const other of destsByText.get(t) ?? []) {
                    if (other !== dest)
                      textSharedWith.add(other);
                  }
                }
                const sharedWith = [...textSharedWith];
                const multipleTexts = (textsByDest.get(dest)?.size ?? 0) > 1;
                const anchorMissing = !!contexts[i]?.anchorMissing;
                const notFound = !!contexts[i]?.notFound;
                const redirectedTo = contexts[i]?.redirectedTo ?? null;
                const hasProblem = sharedWith.length || multipleTexts || anchorMissing || notFound || redirectedTo;
                return __spreadProps(__spreadValues({}, row), {
                  dest: destOf(row),
                  context: contexts[i],
                  problem: hasProblem ? { sharedWith, multipleTexts, anchorMissing, notFound, redirectedTo } : null,
                  verdict: contexts[i] && !anchorMissing && !notFound ? this.linkTextCheckerService.judgeExactMatch(row.texts[0], contexts[i]) ?? "pending" : null
                });
              })
            }));
            this.loadingOutTextReport.set(false);
          } catch (error) {
            console.log(error);
          } finally {
            this.loadingOutTextReport.set(false);
          }
          break;
        }
        case "outEnFr": {
          if (this.mainRefLinksReport() === null) {
            yield this.getRawData(path, "mainRefLinks");
          }
          const outReport = this.outLinksReport();
          if (outReport) {
            this.outEnFrReport.set(__spreadProps(__spreadValues({}, outReport), {
              items: outReport.items.filter((item) => item.kind !== "breadcrumb").sort((a, b) => collator.compare(a.texts[0] ?? "", b.texts[0] ?? ""))
            }));
          }
          break;
        }
      }
    });
  }
  // outgoing link text: each row has its own destination context
  generateOutTextReport() {
    this.judgeRows(this.outTextReport, (row) => row.texts[0], (_row, i) => this.outTextContexts()[i]);
  }
  /********** END OF QA REPORT FUNCTIONS **********/
  /******************************************************
   ********** START OF SHARED REPORT FUNCTIONS **********
   ******************************************************/
  /** Sends every 'pending' row to the AI and fills in its verdict. Works for any report whose rows have a `verdict` field. */
  judgeRows(report, getText, getContext) {
    const items = report()?.items;
    if (!items)
      return;
    const run = (this.aiRuns.get(report) ?? 0) + 1;
    this.aiRuns.set(report, run);
    try {
      report.update((r) => r && __spreadProps(__spreadValues({}, r), { items: r.items.map((row) => row.verdict === "pending" ? __spreadProps(__spreadValues({}, row), { verdict: "loading" }) : row) }));
      const setVerdict = (i, verdict) => {
        if (run !== this.aiRuns.get(report))
          return;
        report.update((r) => r && __spreadProps(__spreadValues({}, r), { items: r.items.map((item, j) => j === i ? __spreadProps(__spreadValues({}, item), { verdict }) : item) }));
      };
      items.forEach((row, i) => {
        const context = getContext(row, i);
        if (!context || row.verdict !== "pending")
          return;
        this.linkTextCheckerService.judgeLinkText(getText(row), context).then((verdict) => setVerdict(i, verdict)).catch(() => setVerdict(i, null));
      });
    } catch (error) {
      console.log(error);
    }
  }
  /********** END OF SHARED REPORT FUNCTIONS **********/
  /***********************************************
   ********** START OF TRANSLATION KEYS **********
   ***********************************************/
  markForTranslation() {
    marker("linkReports.status.unpublished");
    marker("linkReports.status.published");
    marker("linkReports.status.notInSitemap");
    marker("linkReports.status.breadcrumb");
    marker("linkReports.status.main");
    marker("linkReports.verdict.match");
    marker("linkReports.verdict.mismatch");
    marker("linkReports.verdict.uncertain");
  }
  static \u0275fac = function LinkReportsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LinkReportsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LinkReportsComponent, selectors: [["aida-referring-links"]], decls: 20, vars: 18, consts: [["header", ""], ["body", ""], ["id", "wb-cont"], [1, "flex", "flex-column", "gap-2"], [1, "w-full"], ["id", "page", "fluid", "", "pInputText", "", "type", "text", "variant", "outlined", 1, "secondary-outline", 3, "ngModelChange", "blur", "ngModel"], ["for", "page"], ["text", "", 1, "h-full", "white-space-nowrap", 3, "onClick", "label", "loading"], ["icon", "pi pi-times-circle", "severity", "error"], ["icon", "pi pi-info-circle", "severity", "info"], [1, "my-0"], [1, "mt-0"], ["size", "small", "stripedRows", "", 3, "value"], [3, "valueChange", "value"], [1, "border-round-top", "hover:bg-primary-light", 3, "value"], [3, "value"], ["scope", "col"], ["scope", "row"], [1, "pi", "pi-minus", "text-color-secondary", "text-2xl"], [1, "border-round-top", "hover:bg-primary-light", 3, "click", "value"], [1, "flex", "align-content-center", "gap-2"], [1, "mb-1", "font-semibold", "block", 3, "for"], ["role", "radiogroup", 1, "flex", "flex-row", "gap-3", "my-1", 3, "id"], [1, "field-radiobutton", "flex", "flex-row", "align-items-center", "gap-2", "mt-2"], ["size", "large", 3, "ngModelChange", "inputId", "ngModel", "value"], [1, "cursor-pointer", "font-semibold", 3, "for"], [1, "flex", "justify-content-between", "w-limited"], [1, "flex-1"], [1, "mb-0"], [1, "mb-3"], [1, "flex", "gap-2", "flex-shrink-0"], ["icon", "pi pi-download", "outlined", "", "styleClass", "h-2.75rem", 3, "onClick", "label"], ["styleClass", "h-2.75rem", 3, "icon", "label", "loading"], ["offIcon", "pi pi-filter-slash", "onIcon", "pi pi-filter", 1, "h-2.75rem", "w-14rem", "min-w-max", 3, "ngModel", "offLabel", "onLabel"], [1, "pi", "pi-spinner", "pi-spin", "text-2xl", "text-primary", "mt-4"], ["size", "small", "stripedRows", "", 3, "columns", "value"], ["id", "currentH1", "disabled", "", "fluid", "", "pInputText", "", "type", "text", "variant", "outlined", 1, "secondary-outline", 3, "ngModel"], ["for", "currentH1"], ["id", "plannedH1", "fluid", "", "pInputText", "", "type", "text", "variant", "outlined", 1, "secondary-outline", 3, "blur", "ngModelChange", "ngModel"], ["for", "plannedH1"], [1, "flex-shrink-0"], ["icon", "pi pi-sparkles", 1, "h-full", "white-space-nowrap", 3, "onClick", "label", "loading"], ["styleClass", "h-2.75rem", 3, "onClick", "icon", "label", "loading"], ["offIcon", "pi pi-filter-slash", "onIcon", "pi pi-filter", 1, "h-2.75rem", "w-14rem", "min-w-max", 3, "ngModelChange", "ngModel", "offLabel", "onLabel"], [1, "vertical-align-top"], [1, "mt-0", "-ml-4"], [1, "white-space-nowrap"], [1, "text-center"], [1, "pi", "pi-check", "text-green", "text-xl"], ["severity", "danger", 3, "value"], [1, "font-semibold"], [1, "mb-1"], [1, "text-color-secondary", "white-space-nowrap", "text-sm"], [1, "m-0", "pl-4"], ["severity", "warn", 3, "value"], [1, "pi", "pi-question-circle"], [1, "pi", "pi-spin", "pi-spinner", "text-color-secondary"]], template: function LinkReportsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h1", 2);
      \u0275\u0275text(1);
      \u0275\u0275pipe(2, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "p");
      \u0275\u0275text(4);
      \u0275\u0275pipe(5, "translate");
      \u0275\u0275pipe(6, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 3)(8, "p-input-group")(9, "p-iftalabel", 4)(10, "input", 5);
      \u0275\u0275twoWayListener("ngModelChange", function LinkReportsComponent_Template_input_ngModelChange_10_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.pageUrl, $event) || (ctx.pageUrl = $event);
        return $event;
      });
      \u0275\u0275listener("blur", function LinkReportsComponent_Template_input_blur_10_listener() {
        return ctx.getLinkCounts(ctx.pageUrl);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "label", 6);
      \u0275\u0275text(12);
      \u0275\u0275pipe(13, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "p-inputgroup-addon")(15, "p-button", 7);
      \u0275\u0275pipe(16, "translate");
      \u0275\u0275listener("onClick", function LinkReportsComponent_Template_p_button_onClick_15_listener() {
        return ctx.getLinkCounts(ctx.pageUrl);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(17, LinkReportsComponent_Conditional_17_Template, 28, 16)(18, LinkReportsComponent_Conditional_18_Template, 3, 3, "p-message", 8)(19, LinkReportsComponent_Conditional_19_Template, 3, 3, "p-message", 9);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 8, "linkReports._title"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(5, 10, "linkReports.description"), "", \u0275\u0275pipeBind1(6, 12, "linkReports.description2"));
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.pageUrl);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 14, "common.path"));
      \u0275\u0275advance(3);
      \u0275\u0275property("label", \u0275\u0275pipeBind1(16, 16, "linkReports.getCount"))("loading", ctx.loadingCount());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.countRows().length > 0 ? 17 : ctx.hasCountError() ? 18 : 19);
    }
  }, dependencies: [
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    ButtonModule,
    Button,
    IftaLabelModule,
    IftaLabel,
    InputGroupAddonModule,
    InputGroupAddon,
    InputGroupModule,
    InputGroup,
    InputTextModule,
    InputText,
    MessageModule,
    Message,
    RadioButtonModule,
    RadioButton,
    TableModule,
    Table,
    TabsModule,
    Tabs,
    TabPanels,
    TabPanel,
    TabList,
    Tab,
    TagModule,
    Tag,
    ToggleButtonModule,
    ToggleButton,
    DatePipe,
    PercentPipe,
    TranslatePipe
  ], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LinkReportsComponent, [{
    type: Component,
    args: [{ selector: "aida-referring-links", imports: [
      DatePipe,
      FormsModule,
      PercentPipe,
      TranslatePipe,
      ButtonModule,
      IftaLabelModule,
      InputGroupAddonModule,
      InputGroupModule,
      InputTextModule,
      MessageModule,
      RadioButtonModule,
      TableModule,
      TabsModule,
      TagModule,
      ToggleButtonModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<h1 id="wb-cont">{{ 'linkReports._title' | translate }}</h1>
<p>{{ 'linkReports.description' | translate }}{{ 'linkReports.description2' | translate }}</p>

<div class="flex flex-column gap-2">
  <p-input-group>
    <p-iftalabel class="w-full">
      <input id="page" [(ngModel)]="pageUrl" (blur)="getLinkCounts(pageUrl)" class="secondary-outline" fluid pInputText type="text" variant="outlined" />
      <label for="page">{{ 'common.path' | translate }}</label>
    </p-iftalabel>
    <p-inputgroup-addon>
      <p-button [label]="'linkReports.getCount' | translate" [loading]="loadingCount()" (onClick)="getLinkCounts(pageUrl)" class="h-full white-space-nowrap" text />
    </p-inputgroup-addon>
  </p-input-group>

  @if (countRows().length > 0) {
    <div [class]="styleCardService.cardStyles()">
      <h2 class="my-0">{{ 'linkReports.countFor' | translate }}</h2>
      <p class="my-0">{{ enUrl() }}</p>
      <p class="mt-0">{{ frUrl() }}</p>
      <p-table [value]="countRows()" size="small" stripedRows>
        <ng-template #header>
          <tr>
            <th scope="col">{{ 'common.type' | translate }}</th>
            <th scope="col">{{ 'common.language.english' | translate }}</th>
            <th scope="col">{{ 'common.language.french' | translate }}</th>
          </tr>
        </ng-template>
        <ng-template #body let-row>
          <tr>
            <th scope="row">{{ row.label | translate }}</th>
            <td>
              @if (row.en) {
                {{ row.en }}
              } @else {
                <i class="pi pi-minus text-color-secondary text-2xl"></i>
              }
            </td>
            <td>
              @if (row.fr) {
                {{ row.fr }}
              } @else {
                <i class="pi pi-minus text-color-secondary text-2xl"></i>
              }
            </td>
          </tr>
        </ng-template>
      </p-table>
    </div>

    <div [class]="styleCardService.cardStyles()">
      <h2 class="my-0">{{ 'linkReports.reportFor' | translate }}</h2>
      <p class="my-0">{{ enUrl() }}</p>
      <p class="mt-0">{{ frUrl() }}</p>
      <p-tabs [(value)]="selectedTab">
        <p-tablist>
          @for (tab of tabs; track tab.value) {
            <p-tab [value]="tab.value" (click)="generateReport(tab)" class="border-round-top hover:bg-primary-light">
              <div class="flex align-content-center gap-2">
                {{ tab.title | translate }}
              </div>
            </p-tab>
          }
        </p-tablist>
        <p-tabpanels>
          @for (tab of tabs; track tab.value) {
            <p-tabpanel [value]="tab.value">
              <p class="mt-0">{{ tab.description | translate }}</p>
              <label [for]="tab.reportType" class="mb-1 font-semibold block">{{ 'linkReports.chooseReport' | translate }}</label>
              <div [id]="tab.reportType" class="flex flex-row gap-3 my-1" role="radiogroup">
                @for (report of tab.reportList; track report['value']; let i = $index) {
                  <div class="field-radiobutton flex flex-row align-items-center gap-2 mt-2">
                    <p-radiobutton
                      [inputId]="tab.reportType + i"
                      [ngModel]="tab.selectedReport()"
                      [value]="report['value']"
                      (ngModelChange)="tab.selectedReport.set($event); generateReport(tab)"
                      size="large"
                    />
                    <label [class.text-red]="report['devOnly']" [for]="tab.reportType + i" class="cursor-pointer font-semibold">{{ report.label | translate }}</label>
                  </div>
                }
              </div>
              @if (activeTable(); as table) {
                <div class="flex justify-content-between w-limited">
                  <div class="flex-1">
                    <h2 class="mb-0">{{ table.title | translate }}</h2>
                    <p>{{ table.description | translate }}</p>
                    @if (selectedTable() === 'h1') {
                      <p-input-group class="mb-3">
                        <p-iftalabel class="flex-1">
                          <input id="currentH1" [ngModel]="currentH1Context()?.title" class="secondary-outline" disabled fluid pInputText type="text" variant="outlined" />
                          <label for="currentH1">{{ 'common.h1.current' | translate }}</label>
                        </p-iftalabel>
                        <p-iftalabel class="flex-1">
                          <input
                            id="plannedH1"
                            [ngModel]="plannedH1Context()?.title"
                            (blur)="updateH1Match(currentH1Context(), plannedH1Context())"
                            (ngModelChange)="setPlannedH1Context($event)"
                            class="secondary-outline"
                            fluid
                            pInputText
                            type="text"
                            variant="outlined"
                          />
                          <label for="plannedH1">{{ 'common.h1.planned' | translate }}</label>
                        </p-iftalabel>
                        <p-inputgroup-addon class="flex-shrink-0">
                          <p-button
                            [label]="'linkReports.button.aiLinkText' | translate"
                            [loading]="judgingH1()"
                            (onClick)="checkAiH1Match(plannedH1Context())"
                            class="h-full white-space-nowrap"
                            icon="pi pi-sparkles"
                          />
                        </p-inputgroup-addon>
                      </p-input-group>
                    }
                  </div>
                  <div class="flex gap-2 flex-shrink-0">
                    <p-button [label]="'common.exportCSV' | translate" (onClick)="exportCsv(selectedTable())" icon="pi pi-download" outlined styleClass="h-2.75rem" />
                    @if (table.button; as btn) {
                      <p-button [icon]="btn.icon" [label]="btn.text | translate" [loading]="btn.loading?.() ?? false" (onClick)="btn.action()" styleClass="h-2.75rem" />
                    }
                    @if (table.toggle) {
                      <p-togglebutton
                        [ngModel]="table.toggle()"
                        [offLabel]="'common.toggle.showingAll' | translate"
                        [onLabel]="'common.toggle.showingProblems' | translate"
                        (ngModelChange)="table.toggle.set($event)"
                        class="h-2.75rem w-14rem min-w-max"
                        offIcon="pi pi-filter-slash"
                        onIcon="pi pi-filter"
                      />
                    }
                  </div>
                </div>
                @if (table.loading?.()) {
                  <i class="pi pi-spinner pi-spin text-2xl text-primary mt-4"></i>
                } @else if (table.data()?.items?.length) {
                  <p-table [columns]="table.columns" [value]="table.data()!.items" size="small" stripedRows>
                    <ng-template #header let-columns>
                      <tr>
                        @for (col of columns; track col.field) {
                          <th>{{ col.header | translate }}</th>
                        }
                      </tr>
                    </ng-template>
                    <ng-template #body let-columns="columns" let-row>
                      <tr>
                        @for (col of columns; track col.field) {
                          <td class="vertical-align-top">
                            @switch (col.type) {
                              @case ('list') {
                                <ul class="mt-0 -ml-4">
                                  @for (text of row[col.field]; track $index) {
                                    <li class="white-space-nowrap">{{ text }}</li>
                                  }
                                </ul>
                              }
                              @case ('date') {
                                <span class="white-space-nowrap">{{ row[col.field] | date: 'yyyy-MM-dd' }}</span>
                              }
                              @case ('boolean') {
                                <div class="text-center">
                                  @if (row[col.field]) {
                                    <i class="pi pi-check text-green text-xl"></i>
                                  } @else {
                                    <i class="pi pi-minus text-color-secondary text-2xl"></i>
                                  }
                                </div>
                              }
                              @case ('status') {
                                {{ 'linkReports.status.' + row[col.field] | translate }}
                              }
                              @case ('linkContext') {
                                @let context = row[col.field];
                                @if (context.missingAnchor) {
                                  <p-tag [value]="'linkReports.problem.anchorMissing' | translate" severity="danger" />
                                } @else if (context?.title) {
                                  <span class="font-semibold">{{ context.title }}</span>
                                } @else {
                                  <i class="pi pi-minus text-color-secondary text-2xl"></i>
                                }
                              }
                              @case ('linkAndTextList') {
                                <ul class="mt-0 -ml-4">
                                  @for (page of row[col.field]; track $index) {
                                    <li class="mb-1">
                                      <span class="font-semibold">{{ page.text }}</span>
                                      <br />
                                      <span class="text-color-secondary white-space-nowrap text-sm">{{ page.path }}</span>
                                    </li>
                                  }
                                </ul>
                              }
                              @case ('textProblem') {
                                @let path = row[col.field];
                                @if (path) {
                                  @if (path.multipleTexts) {
                                    <div>{{ 'linkReports.problem.multipleTextsForLink' | translate }}</div>
                                  }
                                  @if (path.sharedWith.length) {
                                    <div>{{ 'linkReports.problem.multipleLinksForTextLeadin' | translate }}</div>
                                    <ul class="m-0 pl-4">
                                      @for (path of path.sharedWith; track path) {
                                        <li>{{ path }}</li>
                                      }
                                    </ul>
                                  }
                                  @if (path.notFound) {
                                    <div><p-tag [value]="'linkReports.problem.notFound' | translate" severity="danger" /></div>
                                  }
                                  @if (path.redirectedTo) {
                                    <div>{{ 'linkReports.problem.redirectsTo' | translate }} {{ path.redirectedTo }}</div>
                                  }
                                  @if (path.anchorMissing) {
                                    <div><p-tag [value]="'linkReports.problem.anchorMissing' | translate" severity="warn" /></div>
                                  }
                                } @else {
                                  <i class="pi pi-minus text-color-secondary text-2xl"></i>
                                }
                              }
                              @case ('aiVerdict') {
                                @let verdict = row[col.field];
                                @if (verdict === 'pending') {
                                  <i class="pi pi-question-circle"></i>
                                } @else if (verdict === 'loading') {
                                  <i class="pi pi-spin pi-spinner text-color-secondary"></i>
                                } @else if (verdict) {
                                  {{ 'linkReports.verdict.' + verdict.verdict | translate }} ({{ verdict.confidence | percent }})
                                } @else if (row.context === null) {
                                  {{ 'linkReports.verdict.noContext' | translate }}
                                } @else if (row.problem?.anchorMissing || row.problem?.notFound) {
                                  <i class="pi pi-minus text-color-secondary text-2xl"></i>
                                } @else {
                                  {{ 'linkReports.verdict.noResponse' | translate }}
                                }
                              }
                              @default {
                                {{ row[col.field] }}
                              }
                            }
                          </td>
                        }
                      </tr>
                    </ng-template>
                  </p-table>
                } @else {
                  <p-message icon="pi pi-info-circle" severity="info">{{ table.emptyMessage | translate }}</p-message>
                }
              }
            </p-tabpanel>
          }
        </p-tabpanels>
      </p-tabs>
    </div>
  } @else if (hasCountError()) {
    <p-message icon="pi pi-times-circle" severity="error">{{ 'linkReports.countError' | translate }}</p-message>
  } @else {
    <p-message icon="pi pi-info-circle" severity="info">{{ 'linkReports.noPathMessage' | translate }}</p-message>
  }
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LinkReportsComponent, { className: "LinkReportsComponent", filePath: "src/app/views/toolbox/standalone-tools/link-reports/link-reports.component.ts", lineNumber: 139 });
})();
export {
  LinkReportsComponent
};
//# sourceMappingURL=chunk-ZFKJ4KBM.js.map
