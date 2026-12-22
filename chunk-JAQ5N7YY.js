import {
  rowsPerPageOptions,
  trackStuck
} from "./chunk-R2W5NXWJ.js";
import {
  TableTasksService
} from "./chunk-2X7SY7AL.js";
import {
  TooltipDirective
} from "./chunk-JD7LS3RO.js";
import "./chunk-J5TTWW34.js";
import {
  SortIcon,
  SortableColumn,
  Table,
  TableModule
} from "./chunk-R3K7FNON.js";
import "./chunk-TUZPKI7O.js";
import "./chunk-O7ZB6MOE.js";
import "./chunk-FQFI3AVP.js";
import "./chunk-WPFFAGKO.js";
import {
  StyleCardService
} from "./chunk-QMQFXJD2.js";
import "./chunk-NJX644NS.js";
import "./chunk-7T6CRZMS.js";
import {
  ProjectCacheService
} from "./chunk-YELB4ARA.js";
import "./chunk-G47NRW6E.js";
import {
  ProjectStateService
} from "./chunk-QLZSET65.js";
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
import {
  CommonModule,
  PercentPipe
} from "./chunk-P7XVOF4I.js";
import {
  ChangeDetectionStrategy,
  Component,
  TranslatePipe,
  computed,
  inject,
  resource,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-GGRYNGAQ.js";
import "./chunk-DKTF6WIM.js";
import "./chunk-G55EJPVD.js";
import "./chunk-7XEOGBZ2.js";
import "./chunk-3RPP55HA.js";
import "./chunk-DBOW7BSZ.js";
import "./chunk-XMWDIV4O.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-YCXP4XZS.js";

// src/app/views/project/table-tasks/table-tasks.component.ts
var _c0 = (a0, a1) => [a0, a1];
var _forTrack0 = ($index, $item) => $item.en.path;
function TableTasksComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "tasks.loading"), " ");
  }
}
function TableTasksComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th", 9)(2, "div", 10);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275element(5, "p-sortIcon", 11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "th", 12)(7, "div", 13);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275element(10, "p-sortIcon", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "th", 15)(12, "div", 13);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275element(15, "p-sortIcon", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "th", 17)(17, "div", 13);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "translate");
    \u0275\u0275element(20, "p-sortIcon", 18);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("pSortableColumn", "label." + ctx_r0.projectCache.uiLang());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 6, "tasks.header.task"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("field", "label." + ctx_r0.projectCache.uiLang());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 8, "tasks.header.includedPages"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 10, "tasks.header.missingPages"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 12, "tasks.header.ratio"), " ");
  }
}
function TableTasksComponent_ng_template_17_For_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275element(1, "i", 24);
    \u0275\u0275elementEnd();
  }
}
function TableTasksComponent_ng_template_17_For_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275element(1, "i", 25);
    \u0275\u0275elementEnd();
  }
}
function TableTasksComponent_ng_template_17_For_5_Conditional_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 29)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 30);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const page_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(page_r2[ctx_r0.projectCache.uiLang()].h1 || \u0275\u0275pipeBind1(3, 3, "tasks.h1Unavailable"));
    \u0275\u0275advance(2);
    \u0275\u0275property("aidaTooltip", page_r2[ctx_r0.projectCache.uiLang()].path);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", "/" + page_r2[ctx_r0.projectCache.uiLang()].path.split("/").pop(), " ");
  }
}
function TableTasksComponent_ng_template_17_For_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 28);
    \u0275\u0275repeaterCreate(1, TableTasksComponent_ng_template_17_For_5_Conditional_3_For_2_Template, 6, 5, "li", 29, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pages_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(pages_r3);
  }
}
function TableTasksComponent_ng_template_17_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 27);
    \u0275\u0275conditionalCreate(1, TableTasksComponent_ng_template_17_For_5_Conditional_1_Template, 2, 0, "div", 23)(2, TableTasksComponent_ng_template_17_For_5_Conditional_2_Template, 2, 0, "div", 23)(3, TableTasksComponent_ng_template_17_For_5_Conditional_3_Template, 3, 0, "ul", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pages_r3 = ctx.$implicit;
    const \u0275$index_70_r4 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("border-left-1", !(\u0275$index_70_r4 === 0))("border-left-3", \u0275$index_70_r4 === 0);
    \u0275\u0275advance();
    \u0275\u0275conditional(!(\u0275$index_70_r4 === 0) && ctx_r0.taskDetails.isLoading() ? 1 : !(pages_r3 == null ? null : pages_r3.length) ? 2 : 3);
  }
}
function TableTasksComponent_ng_template_17_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 24);
  }
}
function TableTasksComponent_ng_template_17_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 25);
  }
}
function TableTasksComponent_ng_template_17_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "percent");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind3(2, 1, row_r5.ratio, "1.0-0", ctx_r0.projectCache.numberLocale()));
  }
}
function TableTasksComponent_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th", 19)(2, "div", 20);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(4, TableTasksComponent_ng_template_17_For_5_Template, 4, 5, "td", 21, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(6, "td", 22)(7, "div", 23);
    \u0275\u0275conditionalCreate(8, TableTasksComponent_ng_template_17_Conditional_8_Template, 1, 0, "i", 24)(9, TableTasksComponent_ng_template_17_Conditional_9_Template, 1, 0, "i", 25)(10, TableTasksComponent_ng_template_17_Conditional_10_Template, 3, 5, "span", 26);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(row_r5.label[ctx_r0.projectCache.uiLang()]);
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction2(2, _c0, row_r5.includedPages, row_r5.missingPages));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r0.taskDetails.isLoading() ? 8 : row_r5.ratio === void 0 ? 9 : 10);
  }
}
function TableTasksComponent_ng_template_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 31);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "tasks.emptyMessage"));
  }
}
var TableTasksComponent = class _TableTasksComponent {
  projectState = inject(ProjectStateService);
  projectCache = inject(ProjectCacheService);
  tableTasks = inject(TableTasksService);
  styleCardService = inject(StyleCardService);
  /* Search term for filtering table rows */
  searchTerm = signal("", ...ngDevMode ? [{ debugName: "searchTerm" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Tracks if sticky content is currently stuck to X or Y axis*/
  stuck = trackStuck();
  /** Count of how many filters are applied */
  filterCount = computed(() => (this.searchTerm() ? 1 : 0).toString(), ...ngDevMode ? [{ debugName: "filterCount" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Controls visibility of row and column filter drawer */
  showDrawer = false;
  /** All table rows */
  rows = computed(() => {
    return this.tableTasks.flattenTasks(this.projectState.getProject().projectData);
  }, ...ngDevMode ? [{ debugName: "rows" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Rows with missing pages and ratio merged in (loads after initial rows) */
  taskDetails = resource(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "taskDetails" } : (
    /* istanbul ignore next */
    {}
  )), {
    params: () => this.rows(),
    loader: ({ params }) => this.tableTasks.mergeMissingPages(params)
  }));
  /** Merged rows once loaded, initial rows until then */
  displayRows = computed(() => this.taskDetails.value() ?? this.rows(), ...ngDevMode ? [{ debugName: "displayRows" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Set max rows per page to the total tasks in project */
  get rowsPerPageOptions() {
    return rowsPerPageOptions(this.rows().length);
  }
  /** Filters on task label in the current UI language */
  filterFields = computed(() => [`label.${this.projectCache.uiLang()}`], ...ngDevMode ? [{ debugName: "filterFields" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function TableTasksComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TableTasksComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TableTasksComponent, selectors: [["aida-tasks"]], decls: 21, vars: 23, consts: [["dt", ""], ["header", ""], ["body", ""], ["emptymessage", ""], [1, "min-w-min"], [1, "sticky-content"], ["id", "wb-cont"], ["role", "status", 1, "sr-only"], ["dataKey", "label.en", "sortField", "ratio", "stripedRows", "", 3, "globalFilterFields", "paginator", "rows", "rowsPerPageOptions", "scrollable", "sortOrder", "value"], [1, "text-xl", "sticky-table", "sticky-table-group-header", "sticky-table-column", "px-3", 3, "pSortableColumn"], [1, "flex", "justify-content-between", "gap-2", "w-23rem"], [3, "field"], ["pSortableColumn", "includedPages.length", 1, "text-xl", "border-left-3", "sticky-table", "sticky-table-group-header"], [1, "flex", "justify-content-between", "gap-2"], ["field", "includedPages.length"], ["pSortableColumn", "missingPages.length", 1, "text-xl", "border-left-1", "sticky-table", "sticky-table-group-header"], ["field", "missingPages.length"], ["pSortableColumn", "ratio", 1, "text-xl", "border-left-1", "sticky-table", "sticky-table-group-header"], ["field", "ratio"], [1, "sticky-table", "sticky-table-column", "border-bottom-1", "border-300", "py-2", "px-3"], [1, "text-left", "text-xl", "w-23rem"], [1, "p-0", "min-w-min", 3, "border-left-1", "border-left-3"], [1, "border-left-1", "p-0"], [1, "flex", "justify-content-center", "my-5", "px-1"], ["aria-hidden", "true", 1, "pi", "pi-spin", "pi-spinner", "text-2xl"], [1, "pi", "pi-minus", "text-gray-400", "text-2xl"], [1, "tabular-nums"], [1, "p-0", "min-w-min"], [1, "m-0", "p-2", "pl-4"], [1, "mb-1"], [1, "block", "text-sm", "font-medium", "text-color-secondary", 3, "aidaTooltip"], ["colspan", "4", 1, "text-center", "p-4"]], template: function TableTasksComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "h1", 6);
      \u0275\u0275text(3);
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p");
      \u0275\u0275text(6);
      \u0275\u0275pipe(7, "translate");
      \u0275\u0275pipe(8, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div")(10, "div")(11, "p", 7);
      \u0275\u0275conditionalCreate(12, TableTasksComponent_Conditional_12_Template, 2, 3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "p-table", 8, 0);
      \u0275\u0275template(15, TableTasksComponent_ng_template_15_Template, 21, 14, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(17, TableTasksComponent_ng_template_17_Template, 11, 5, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(19, TableTasksComponent_ng_template_19_Template, 4, 3, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 17, "tasks._title"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(7, 19, "tasks.description"), "", \u0275\u0275pipeBind1(8, 21, "tasks.description2"));
      \u0275\u0275advance(3);
      \u0275\u0275classMap(ctx.styleCardService.cardStyles());
      \u0275\u0275advance();
      \u0275\u0275classProp("stuck-x", ctx.stuck.stuckX())("stuck-y", ctx.stuck.stuckY());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.taskDetails.isLoading() ? 12 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("globalFilterFields", ctx.filterFields())("paginator", ctx.displayRows().length > 25)("rows", 50)("rowsPerPageOptions", ctx.rowsPerPageOptions)("scrollable", false)("sortOrder", -1)("value", ctx.displayRows());
    }
  }, dependencies: [CommonModule, TableModule, Table, SortableColumn, SortIcon, TooltipDirective, PercentPipe, TranslatePipe], styles: ['\n[_nghost-%COMP%] {\n  --group-header-height: 3rem;\n  --checkbox-width: 5rem;\n  --padding-left: 1.5rem;\n  --margin-left: -1.5rem;\n}\ntd[_ngcontent-%COMP%], \nth[_ngcontent-%COMP%] {\n  vertical-align: top;\n}\n  .p-datatable-table-container {\n  overflow: visible !important;\n}\n[_nghost-%COMP%]     .p-datatable-thead {\n  z-index: 10;\n}\n.sticky-table[_ngcontent-%COMP%] {\n  margin-left: calc(var(--margin-left));\n  padding-left: calc(var(--padding-left));\n  position: sticky;\n}\n.sticky-table[_ngcontent-%COMP%]:not(.sticky-table-header):not(.sticky-table-group-header) {\n  background-color: inherit;\n}\n[_nghost-%COMP%]     .p-datatable-tbody > tr.p-datatable-row-selected > .sticky-table {\n  background-color: var(--p-content-background);\n  background-image: linear-gradient(var(--p-highlight-background), var(--p-highlight-background));\n}\n.sticky-table-checkbox[_ngcontent-%COMP%] {\n  left: var(--mobile-nav-width);\n  width: var(--checkbox-width);\n  z-index: 2;\n}\n.sticky-table-column[_ngcontent-%COMP%] {\n  left: calc(var(--mobile-nav-width) + var(--checkbox-width));\n  z-index: 1;\n}\n.sticky-table-group-header[_ngcontent-%COMP%] {\n  top: 0;\n  height: var(--group-header-height);\n  z-index: 2;\n}\n.sticky-table-header[_ngcontent-%COMP%] {\n  top: var(--group-header-height);\n  z-index: 1;\n}\n.sticky-table-column.sticky-table-header[_ngcontent-%COMP%], \n.sticky-table-column.sticky-table-group-header[_ngcontent-%COMP%], \n.sticky-table-checkbox.sticky-table-header[_ngcontent-%COMP%], \n.sticky-table-checkbox.sticky-table-group-header[_ngcontent-%COMP%] {\n  z-index: 3;\n}\n.icon-toggle[_ngcontent-%COMP%]   .icon-preview[_ngcontent-%COMP%] {\n  display: none;\n}\n.icon-toggle[_ngcontent-%COMP%]:not(.no-preview):hover   .icon-current[_ngcontent-%COMP%] {\n  display: none;\n}\n.icon-toggle[_ngcontent-%COMP%]:not(.no-preview):hover   .icon-preview[_ngcontent-%COMP%] {\n  display: inline-block;\n}\n.sticky-table[_ngcontent-%COMP%]::before, \n.sticky-table[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  pointer-events: none;\n  opacity: 0;\n  transition: opacity 0.15s;\n}\n.sticky-table-column[_ngcontent-%COMP%]::after {\n  top: 0;\n  bottom: 0;\n  right: 0;\n  width: 8px;\n  transform: translateX(100%);\n  background:\n    linear-gradient(\n      to right,\n      rgb(0 0 0 / 0.16),\n      transparent);\n}\n.sticky-table-header[_ngcontent-%COMP%]::before, \n.sticky-table-group-header[rowspan="2"][_ngcontent-%COMP%]::before {\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: 8px;\n  transform: translateY(100%);\n  background:\n    linear-gradient(\n      to bottom,\n      rgb(0 0 0 / 0.16),\n      transparent);\n}\n.stuck-x[_ngcontent-%COMP%]   .sticky-table-column[_ngcontent-%COMP%]::after, \n.stuck-y[_ngcontent-%COMP%]   .sticky-table-header[_ngcontent-%COMP%]::before, \n.stuck-y[_ngcontent-%COMP%]   .sticky-table-group-header[rowspan="2"][_ngcontent-%COMP%]::before {\n  opacity: 1;\n}\n.legend-box[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  border-radius: 4px;\n  flex-shrink: 0;\n}\ntd[_ngcontent-%COMP%]:has([data-tooltip]:hover), \nth[_ngcontent-%COMP%]:has([data-tooltip]:hover) {\n  z-index: 20;\n}\n.sticky-container[_ngcontent-%COMP%] {\n  width: calc(100vw - var(--mobile-nav-width) - 3rem);\n}\n.sticky-content[_ngcontent-%COMP%] {\n  position: sticky;\n  width: fit-content;\n  left: var(--mobile-nav-width);\n  margin-left: calc(var(--margin-left));\n  padding-left: calc(var(--padding-left));\n}\n@media screen and (min-width: 768px) {\n  .sticky-table-column[_ngcontent-%COMP%] {\n    left: calc(var(--desktop-nav-width) + var(--checkbox-width));\n  }\n  .sticky-table-checkbox[_ngcontent-%COMP%], \n   .sticky-content[_ngcontent-%COMP%] {\n    left: var(--desktop-nav-width);\n  }\n  .sticky-container[_ngcontent-%COMP%] {\n    width: calc(100vw - var(--desktop-nav-width) - 10rem);\n  }\n}\n/*# sourceMappingURL=sticky-Q3DK2DNG.css.map */'], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TableTasksComponent, [{
    type: Component,
    args: [{ selector: "aida-tasks", imports: [CommonModule, TranslatePipe, TableModule, TooltipDirective], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="min-w-min">
  <div class="sticky-content">
    <h1 id="wb-cont">{{ 'tasks._title' | translate }}</h1>
    <p>{{ 'tasks.description' | translate }}{{ 'tasks.description2' | translate }}</p>
  </div>

  <div [class]="styleCardService.cardStyles()">
    <div [class.stuck-x]="stuck.stuckX()" [class.stuck-y]="stuck.stuckY()">
      <p class="sr-only" role="status">
        @if (taskDetails.isLoading()) {
          {{ 'tasks.loading' | translate }}
        }
      </p>
      <p-table
        [globalFilterFields]="filterFields()"
        [paginator]="displayRows().length > 25"
        [rows]="50"
        [rowsPerPageOptions]="rowsPerPageOptions"
        [scrollable]="false"
        [sortOrder]="-1"
        [value]="displayRows()"
        #dt
        dataKey="label.en"
        sortField="ratio"
        stripedRows
      >
        <ng-template #header>
          <tr>
            <th [pSortableColumn]="'label.' + projectCache.uiLang()" class="text-xl sticky-table sticky-table-group-header sticky-table-column px-3">
              <div class="flex justify-content-between gap-2 w-23rem">
                {{ 'tasks.header.task' | translate }}
                <p-sortIcon [field]="'label.' + projectCache.uiLang()" />
              </div>
            </th>
            <th class="text-xl border-left-3 sticky-table sticky-table-group-header" pSortableColumn="includedPages.length">
              <div class="flex justify-content-between gap-2">
                {{ 'tasks.header.includedPages' | translate }}
                <p-sortIcon field="includedPages.length" />
              </div>
            </th>
            <th class="text-xl border-left-1 sticky-table sticky-table-group-header" pSortableColumn="missingPages.length">
              <div class="flex justify-content-between gap-2">
                {{ 'tasks.header.missingPages' | translate }}
                <p-sortIcon field="missingPages.length" />
              </div>
            </th>
            <th class="text-xl border-left-1 sticky-table sticky-table-group-header" pSortableColumn="ratio">
              <div class="flex justify-content-between gap-2">
                {{ 'tasks.header.ratio' | translate }}
                <p-sortIcon field="ratio" />
              </div>
            </th>
          </tr>
        </ng-template>

        <ng-template #body let-row>
          <tr>
            <th class="sticky-table sticky-table-column border-bottom-1 border-300 py-2 px-3">
              <div class="text-left text-xl w-23rem">{{ row.label[projectCache.uiLang()] }}</div>
            </th>

            @for (pages of [row.includedPages, row.missingPages]; track $index) {
              <td [class.border-left-1]="!$first" [class.border-left-3]="$first" class="p-0 min-w-min">
                @if (!$first && taskDetails.isLoading()) {
                  <div class="flex justify-content-center my-5 px-1">
                    <i class="pi pi-spin pi-spinner text-2xl" aria-hidden="true"></i>
                  </div>
                } @else if (!pages?.length) {
                  <div class="flex justify-content-center my-5 px-1">
                    <i class="pi pi-minus text-gray-400 text-2xl"></i>
                  </div>
                } @else {
                  <ul class="m-0 p-2 pl-4">
                    @for (page of pages; track page.en.path) {
                      <li class="mb-1">
                        <span>{{ page[projectCache.uiLang()].h1 || ('tasks.h1Unavailable' | translate) }}</span>
                        <span [aidaTooltip]="page[projectCache.uiLang()].path" class="block text-sm font-medium text-color-secondary">
                          {{ '/' + page[projectCache.uiLang()].path.split('/').pop() }}
                        </span>
                      </li>
                    }
                  </ul>
                }
              </td>
            }

            <td class="border-left-1 p-0">
              <div class="flex justify-content-center my-5 px-1">
                @if (taskDetails.isLoading()) {
                  <i class="pi pi-spin pi-spinner text-2xl" aria-hidden="true"></i>
                } @else if (row.ratio === undefined) {
                  <i class="pi pi-minus text-gray-400 text-2xl"></i>
                } @else {
                  <span class="tabular-nums">{{ row.ratio | percent: '1.0-0' : projectCache.numberLocale() }}</span>
                }
              </div>
            </td>
          </tr>
        </ng-template>

        <ng-template #emptymessage>
          <tr>
            <td class="text-center p-4" colspan="4">{{ 'tasks.emptyMessage' | translate }}</td>
          </tr>
        </ng-template>
      </p-table>
    </div>
  </div>
</div>
`, styles: ['/* src/sticky.css */\n:host {\n  --group-header-height: 3rem;\n  --checkbox-width: 5rem;\n  --padding-left: 1.5rem;\n  --margin-left: -1.5rem;\n}\ntd,\nth {\n  vertical-align: top;\n}\n::ng-deep .p-datatable-table-container {\n  overflow: visible !important;\n}\n:host ::ng-deep .p-datatable-thead {\n  z-index: 10;\n}\n.sticky-table {\n  margin-left: calc(var(--margin-left));\n  padding-left: calc(var(--padding-left));\n  position: sticky;\n}\n.sticky-table:not(.sticky-table-header):not(.sticky-table-group-header) {\n  background-color: inherit;\n}\n:host ::ng-deep .p-datatable-tbody > tr.p-datatable-row-selected > .sticky-table {\n  background-color: var(--p-content-background);\n  background-image: linear-gradient(var(--p-highlight-background), var(--p-highlight-background));\n}\n.sticky-table-checkbox {\n  left: var(--mobile-nav-width);\n  width: var(--checkbox-width);\n  z-index: 2;\n}\n.sticky-table-column {\n  left: calc(var(--mobile-nav-width) + var(--checkbox-width));\n  z-index: 1;\n}\n.sticky-table-group-header {\n  top: 0;\n  height: var(--group-header-height);\n  z-index: 2;\n}\n.sticky-table-header {\n  top: var(--group-header-height);\n  z-index: 1;\n}\n.sticky-table-column.sticky-table-header,\n.sticky-table-column.sticky-table-group-header,\n.sticky-table-checkbox.sticky-table-header,\n.sticky-table-checkbox.sticky-table-group-header {\n  z-index: 3;\n}\n.icon-toggle .icon-preview {\n  display: none;\n}\n.icon-toggle:not(.no-preview):hover .icon-current {\n  display: none;\n}\n.icon-toggle:not(.no-preview):hover .icon-preview {\n  display: inline-block;\n}\n.sticky-table::before,\n.sticky-table::after {\n  content: "";\n  position: absolute;\n  pointer-events: none;\n  opacity: 0;\n  transition: opacity 0.15s;\n}\n.sticky-table-column::after {\n  top: 0;\n  bottom: 0;\n  right: 0;\n  width: 8px;\n  transform: translateX(100%);\n  background:\n    linear-gradient(\n      to right,\n      rgb(0 0 0 / 0.16),\n      transparent);\n}\n.sticky-table-header::before,\n.sticky-table-group-header[rowspan="2"]::before {\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: 8px;\n  transform: translateY(100%);\n  background:\n    linear-gradient(\n      to bottom,\n      rgb(0 0 0 / 0.16),\n      transparent);\n}\n.stuck-x .sticky-table-column::after,\n.stuck-y .sticky-table-header::before,\n.stuck-y .sticky-table-group-header[rowspan="2"]::before {\n  opacity: 1;\n}\n.legend-box {\n  width: 20px;\n  height: 20px;\n  border-radius: 4px;\n  flex-shrink: 0;\n}\ntd:has([data-tooltip]:hover),\nth:has([data-tooltip]:hover) {\n  z-index: 20;\n}\n.sticky-container {\n  width: calc(100vw - var(--mobile-nav-width) - 3rem);\n}\n.sticky-content {\n  position: sticky;\n  width: fit-content;\n  left: var(--mobile-nav-width);\n  margin-left: calc(var(--margin-left));\n  padding-left: calc(var(--padding-left));\n}\n@media screen and (min-width: 768px) {\n  .sticky-table-column {\n    left: calc(var(--desktop-nav-width) + var(--checkbox-width));\n  }\n  .sticky-table-checkbox,\n  .sticky-content {\n    left: var(--desktop-nav-width);\n  }\n  .sticky-container {\n    width: calc(100vw - var(--desktop-nav-width) - 10rem);\n  }\n}\n/*# sourceMappingURL=sticky-Q3DK2DNG.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TableTasksComponent, { className: "TableTasksComponent", filePath: "src/app/views/project/table-tasks/table-tasks.component.ts", lineNumber: 23 });
})();
export {
  TableTasksComponent
};
//# sourceMappingURL=chunk-JAQ5N7YY.js.map
