import {
  ProjectCacheService
} from "./chunk-ML7IRJW6.js";
import {
  ProjectStateService
} from "./chunk-BR4GZ6RU.js";
import {
  SelectButton,
  SelectButtonModule
} from "./chunk-S3URLUSW.js";
import {
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-P7XVOF4I.js";
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  TranslatePipe,
  TranslateService,
  effect,
  inject,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-GGRYNGAQ.js";

// src/app/components/settings-project/settings-project.component.ts
var _c0 = ["*"];
function SettingsProjectComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 2);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p-selectbutton", 3);
    \u0275\u0275listener("ngModelChange", function SettingsProjectComponent_Conditional_1_Template_p_selectbutton_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.projectCache.setLang($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "common.language"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.projectCache.selectedLang())("options", ctx_r1.languageOptions);
  }
}
function SettingsProjectComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 2);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p-selectbutton", 3);
    \u0275\u0275listener("ngModelChange", function SettingsProjectComponent_Conditional_2_Template_p_selectbutton_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.projectCache.setLangs($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "common.language"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.projectCache.selectedLangs())("options", ctx_r1.languagesOptions);
  }
}
function SettingsProjectComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 4);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p-selectbutton", 5);
    \u0275\u0275listener("ngModelChange", function SettingsProjectComponent_Conditional_3_Template_p_selectbutton_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.projectCache.selectedScope.set($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "common.scope"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.projectCache.selectedScope())("options", ctx_r1.scopeOptions);
  }
}
function SettingsProjectComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 6);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p-selectbutton", 7);
    \u0275\u0275listener("ngModelChange", function SettingsProjectComponent_Conditional_4_Template_p_selectbutton_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.projectCache.selectedVersion.set($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "common.version"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.projectCache.selectedVersion())("options", ctx_r1.versionOptions);
  }
}
function SettingsProjectComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 8);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p-selectbutton", 9);
    \u0275\u0275listener("ngModelChange", function SettingsProjectComponent_Conditional_5_Template_p_selectbutton_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.projectCache.selectedSource.set($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "common.source"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.projectCache.selectedSource())("options", ctx_r1.sourceOptions);
  }
}
function SettingsProjectComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p-selectbutton", 11);
    \u0275\u0275listener("ngModelChange", function SettingsProjectComponent_Conditional_6_Template_p_selectbutton_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.projectCache.selectedDisplayIA.set($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "common.display"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.projectCache.selectedDisplayIA())("options", ctx_r1.displayIAOptions);
  }
}
function SettingsProjectComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 12);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p-selectbutton", 13);
    \u0275\u0275listener("ngModelChange", function SettingsProjectComponent_Conditional_7_Template_p_selectbutton_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.projectCache.selectedViewIA.set($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "common.view"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.projectCache.selectedViewIA())("options", ctx_r1.viewIAOptions);
  }
}
function SettingsProjectComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 14);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p-selectbutton", 15);
    \u0275\u0275listener("ngModelChange", function SettingsProjectComponent_Conditional_8_Template_p_selectbutton_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.projectCache.selectedMeta.set($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "common.view"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.projectCache.selectedMeta())("options", ctx_r1.metaOptions);
  }
}
function SettingsProjectComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 16);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p-selectbutton", 17);
    \u0275\u0275listener("ngModelChange", function SettingsProjectComponent_Conditional_9_Template_p_selectbutton_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.projectCache.selectedDisplay.set($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "common.display"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.projectCache.selectedDisplay())("options", ctx_r1.displayOptions);
  }
}
function SettingsProjectComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "label", 18);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p-selectbutton", 19);
    \u0275\u0275listener("ngModelChange", function SettingsProjectComponent_Conditional_10_Template_p_selectbutton_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.projectCache.selectedFilter.set($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "common.filter"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.projectCache.selectedFilter())("options", ctx_r1.filterOptions);
  }
}
var SettingsProjectComponent = class _SettingsProjectComponent {
  projectCache = inject(ProjectCacheService);
  projectState = inject(ProjectStateService);
  translate = inject(TranslateService);
  /** Set to false on parent component if a dialog is open */
  active = input(true, ...ngDevMode ? [{ debugName: "active" }] : (
    /* istanbul ignore next */
    []
  ));
  showLang = input(false, ...ngDevMode ? [{ debugName: "showLang" }] : (
    /* istanbul ignore next */
    []
  ));
  showLangs = input(false, ...ngDevMode ? [{ debugName: "showLangs" }] : (
    /* istanbul ignore next */
    []
  ));
  showScope = input(false, ...ngDevMode ? [{ debugName: "showScope" }] : (
    /* istanbul ignore next */
    []
  ));
  showVersion = input(false, ...ngDevMode ? [{ debugName: "showVersion" }] : (
    /* istanbul ignore next */
    []
  ));
  allowLive = input(false, ...ngDevMode ? [{ debugName: "allowLive" }] : (
    /* istanbul ignore next */
    []
  ));
  isPrototype = input(false, ...ngDevMode ? [{ debugName: "isPrototype" }] : (
    /* istanbul ignore next */
    []
  ));
  showSource = input(false, ...ngDevMode ? [{ debugName: "showSource" }] : (
    /* istanbul ignore next */
    []
  ));
  allowPreview = input(false, ...ngDevMode ? [{ debugName: "allowPreview" }] : (
    /* istanbul ignore next */
    []
  ));
  onlyValid = input(false, ...ngDevMode ? [{ debugName: "onlyValid" }] : (
    /* istanbul ignore next */
    []
  ));
  showFilter = input(false, ...ngDevMode ? [{ debugName: "showFilter" }] : (
    /* istanbul ignore next */
    []
  ));
  showViewIA = input(false, ...ngDevMode ? [{ debugName: "showViewIA" }] : (
    /* istanbul ignore next */
    []
  ));
  showDisplayIA = input(false, ...ngDevMode ? [{ debugName: "showDisplayIA" }] : (
    /* istanbul ignore next */
    []
  ));
  showMeta = input(false, ...ngDevMode ? [{ debugName: "showMeta" }] : (
    /* istanbul ignore next */
    []
  ));
  showDisplay = input(false, ...ngDevMode ? [{ debugName: "showDisplay" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    effect(() => {
      if (!this.active())
        return;
      if (!this.allowLive() && this.projectCache.selectedVersion() === "live") {
        this.projectCache.selectedVersion.set("prototype");
      }
    });
    effect(() => {
      if (!this.active())
        return;
      const isPrototype = this.isPrototype();
      if (isPrototype) {
        this.projectCache.selectedVersion.set("prototype");
      }
    });
    effect(() => {
      if (!this.active())
        return;
      if (!this.allowPreview() && this.projectCache.selectedSource() === "preview") {
        this.projectCache.selectedSource.set("live");
      }
    });
    effect(() => {
      if (!this.active())
        return;
      const validValues = this.sourceOptions.map((opt) => opt.value);
      if (!validValues.includes(this.projectCache.selectedSource())) {
        this.projectCache.selectedSource.set("live");
      }
    });
  }
  //Choose language
  get languageOptions() {
    const options = [];
    const primaryLang = this.projectState.detectPrimaryLanguage();
    const enLabel = { label: this.translate.instant("common.language.english"), value: "en" };
    const frLabel = { label: this.translate.instant("common.language.french"), value: "fr" };
    if (primaryLang === "en") {
      options.push(enLabel, frLabel);
    } else {
      options.push(frLabel, enLabel);
    }
    return options;
  }
  //Choose languages
  get languagesOptions() {
    const options = [];
    const primaryLang = this.projectState.detectPrimaryLanguage();
    const enLabel = { label: this.translate.instant("common.language.english"), value: "en" };
    const frLabel = { label: this.translate.instant("common.language.french"), value: "fr" };
    const bothLabel = { label: this.translate.instant("common.both"), value: "both" };
    if (primaryLang === "en") {
      options.push(enLabel, frLabel, bothLabel);
    } else {
      options.push(frLabel, enLabel, bothLabel);
    }
    return options;
  }
  //Choose scope
  get scopeOptions() {
    return [
      { label: this.translate.instant("common.scope.inScope"), value: "inScope" },
      { label: this.translate.instant("common.scope.all"), value: "all" }
    ];
  }
  //Choose version (for AIDA data storage)
  get versionOptions() {
    const options = [{ label: this.translate.instant("common.version.prototype"), value: "prototype" }];
    if (this.allowLive()) {
      options.push({ label: this.translate.instant("common.version.live"), value: "live" });
    }
    options.push({ label: this.translate.instant("common.version.baseline"), value: "baseline" });
    return options;
  }
  //Choose source (for external data storage)
  get sourceOptions() {
    const options = [{ label: this.translate.instant("common.source.live"), value: "live" }];
    if (this.projectCache.hasGitHub() || !this.onlyValid()) {
      options.push({ label: this.translate.instant("common.source.protoGH"), value: "protoGH" });
    }
    if (this.projectCache.hasLocal() || !this.onlyValid()) {
      options.push({ label: this.translate.instant("common.source.protoUT"), value: "protoUT" });
    }
    if (this.projectState.getProject().github.hasBaselineRepo) {
      if (this.projectCache.hasGitHubBL() || !this.onlyValid()) {
        options.push({ label: this.translate.instant("common.source.baseGH"), value: "baseGH" });
      }
      if (this.projectCache.hasLocalBL() || !this.onlyValid()) {
        options.push({ label: this.translate.instant("common.source.baseUT"), value: "baseUT" });
      }
    }
    if (this.allowPreview()) {
      options.push({ label: this.translate.instant("common.source.preview"), value: "preview" });
    }
    return options;
  }
  //Choose filter for changes (metadata to start)
  get filterOptions() {
    return [
      { label: this.translate.instant("common.filter.all"), value: "all" },
      { label: this.translate.instant("common.filter.changes"), value: "changes" }
    ];
  }
  //Choose view (for IA diagram)
  get viewIAOptions() {
    return [
      { label: this.translate.instant("common.view.baseline"), value: "baseline" },
      { label: this.translate.instant("common.view.changes"), value: "changes" },
      { label: this.translate.instant("common.view.final"), value: "final" }
    ];
  }
  //Choose display type (for IA diagram)
  get displayIAOptions() {
    return [
      { label: this.translate.instant("common.display.tree"), value: "tree" },
      { label: this.translate.instant("common.display.list"), value: "list" }
    ];
  }
  //Choose metadata options (for metadata table)
  get metaOptions() {
    return [
      { label: this.translate.instant("editNode.title"), value: "title" },
      { label: this.translate.instant("editNode.description"), value: "description" },
      { label: this.translate.instant("editNode.keywords"), value: "keywords" }
    ];
  }
  //Choose display (for view project urls drawer)
  get displayOptions() {
    return [
      { label: this.translate.instant("common.display.url"), value: "url" },
      { label: this.translate.instant("common.display.title"), value: "title" }
    ];
  }
  static \u0275fac = function SettingsProjectComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SettingsProjectComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SettingsProjectComponent, selectors: [["aida-settings-project"]], inputs: { active: [1, "active"], showLang: [1, "showLang"], showLangs: [1, "showLangs"], showScope: [1, "showScope"], showVersion: [1, "showVersion"], allowLive: [1, "allowLive"], isPrototype: [1, "isPrototype"], showSource: [1, "showSource"], allowPreview: [1, "allowPreview"], onlyValid: [1, "onlyValid"], showFilter: [1, "showFilter"], showViewIA: [1, "showViewIA"], showDisplayIA: [1, "showDisplayIA"], showMeta: [1, "showMeta"], showDisplay: [1, "showDisplay"] }, ngContentSelectors: _c0, decls: 12, vars: 10, consts: [[1, "flex", "flex-row", "flex-wrap", "align-items-end", "gap-2"], [1, "flex", "flex-column", "hover:text-primary"], ["for", "language", 1, "text-xs", "font-semibold", "xl:my-1"], ["id", "language", "allowEmpty", "false", "optionLabel", "label", "optionValue", "value", "styleClass", "secondary-outline white-space-nowrap text-primary h-3rem", 3, "ngModelChange", "ngModel", "options"], ["for", "scope", 1, "text-xs", "font-semibold", "xl:my-1"], ["id", "scope", "allowEmpty", "false", "optionLabel", "label", "optionValue", "value", "styleClass", "secondary-outline white-space-nowrap text-primary h-3rem", 3, "ngModelChange", "ngModel", "options"], ["for", "version", 1, "text-xs", "font-semibold", "xl:my-1"], ["id", "version", "allowEmpty", "false", "optionLabel", "label", "optionValue", "value", "styleClass", "secondary-outline white-space-nowrap text-primary h-3rem", 3, "ngModelChange", "ngModel", "options"], ["for", "source", 1, "text-xs", "font-semibold", "xl:my-1"], ["id", "source", "allowEmpty", "false", "optionLabel", "label", "optionValue", "value", "styleClass", "secondary-outline white-space-nowrap text-primary h-3rem", 3, "ngModelChange", "ngModel", "options"], ["for", "displayIA", 1, "text-xs", "font-semibold", "xl:my-1"], ["id", "displayIA", "allowEmpty", "false", "optionLabel", "label", "optionValue", "value", "styleClass", "secondary-outline white-space-nowrap text-primary h-3rem", 3, "ngModelChange", "ngModel", "options"], ["for", "viewIA", 1, "text-xs", "font-semibold", "xl:my-1"], ["id", "viewIA", "allowEmpty", "false", "optionLabel", "label", "optionValue", "value", "styleClass", "secondary-outline white-space-nowrap text-primary h-3rem", 3, "ngModelChange", "ngModel", "options"], ["for", "meta", 1, "text-xs", "font-semibold", "xl:my-1"], ["id", "meta", "allowEmpty", "true", "optionLabel", "label", "optionValue", "value", "styleClass", "secondary-outline white-space-nowrap text-primary h-3rem", 3, "ngModelChange", "ngModel", "options"], ["for", "display", 1, "text-xs", "font-semibold", "xl:my-1"], ["id", "display", "allowEmpty", "false", "optionLabel", "label", "optionValue", "value", "styleClass", "secondary-outline white-space-nowrap text-primary h-3rem", 3, "ngModelChange", "ngModel", "options"], ["for", "filter", 1, "text-xs", "font-semibold", "xl:my-1"], ["id", "filter", "allowEmpty", "false", "optionLabel", "label", "optionValue", "value", "styleClass", "secondary-outline white-space-nowrap text-primary h-3rem", 3, "ngModelChange", "ngModel", "options"]], template: function SettingsProjectComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275projectionDef();
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, SettingsProjectComponent_Conditional_1_Template, 5, 5, "div", 1);
      \u0275\u0275conditionalCreate(2, SettingsProjectComponent_Conditional_2_Template, 5, 5, "div", 1);
      \u0275\u0275conditionalCreate(3, SettingsProjectComponent_Conditional_3_Template, 5, 5, "div", 1);
      \u0275\u0275conditionalCreate(4, SettingsProjectComponent_Conditional_4_Template, 5, 5, "div", 1);
      \u0275\u0275conditionalCreate(5, SettingsProjectComponent_Conditional_5_Template, 5, 5, "div", 1);
      \u0275\u0275conditionalCreate(6, SettingsProjectComponent_Conditional_6_Template, 5, 5, "div", 1);
      \u0275\u0275conditionalCreate(7, SettingsProjectComponent_Conditional_7_Template, 5, 5, "div", 1);
      \u0275\u0275conditionalCreate(8, SettingsProjectComponent_Conditional_8_Template, 5, 5, "div", 1);
      \u0275\u0275conditionalCreate(9, SettingsProjectComponent_Conditional_9_Template, 5, 5, "div", 1);
      \u0275\u0275conditionalCreate(10, SettingsProjectComponent_Conditional_10_Template, 5, 5, "div", 1);
      \u0275\u0275projection(11);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showLang() ? 1 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showLangs() ? 2 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showScope() ? 3 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showVersion() && !ctx.isPrototype() ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showSource() && ctx.sourceOptions.length > 1 ? 5 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showDisplayIA() ? 6 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showViewIA() ? 7 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showMeta() ? 8 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showDisplay() ? 9 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showFilter() ? 10 : -1);
    }
  }, dependencies: [FormsModule, NgControlStatus, NgModel, SelectButtonModule, SelectButton, TranslatePipe], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SettingsProjectComponent, [{
    type: Component,
    args: [{ selector: "aida-settings-project", imports: [FormsModule, TranslatePipe, SelectButtonModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="flex flex-row flex-wrap align-items-end gap-2">
  <!--Choose language-->
  @if (showLang()) {
    <div class="flex flex-column hover:text-primary">
      <label class="text-xs font-semibold xl:my-1" for="language">{{ 'common.language' | translate }}</label>
      <p-selectbutton
        id="language"
        [ngModel]="projectCache.selectedLang()"
        [options]="languageOptions"
        (ngModelChange)="projectCache.setLang($event)"
        allowEmpty="false"
        optionLabel="label"
        optionValue="value"
        styleClass="secondary-outline white-space-nowrap text-primary h-3rem"
      />
    </div>
  }
  <!--Choose languages (includes 'both')-->
  @if (showLangs()) {
    <div class="flex flex-column hover:text-primary">
      <label class="text-xs font-semibold xl:my-1" for="language">{{ 'common.language' | translate }}</label>
      <p-selectbutton
        id="language"
        [ngModel]="projectCache.selectedLangs()"
        [options]="languagesOptions"
        (ngModelChange)="projectCache.setLangs($event)"
        allowEmpty="false"
        optionLabel="label"
        optionValue="value"
        styleClass="secondary-outline white-space-nowrap text-primary h-3rem"
      />
    </div>
  }

  <!--Choose scope-->
  @if (showScope()) {
    <div class="flex flex-column hover:text-primary">
      <label class="text-xs font-semibold xl:my-1" for="scope">{{ 'common.scope' | translate }}</label>
      <p-selectbutton
        id="scope"
        [ngModel]="projectCache.selectedScope()"
        [options]="scopeOptions"
        (ngModelChange)="projectCache.selectedScope.set($event)"
        allowEmpty="false"
        optionLabel="label"
        optionValue="value"
        styleClass="secondary-outline white-space-nowrap text-primary h-3rem"
      />
    </div>
  }

  <!--Choose version-->
  @if (showVersion() && !isPrototype()) {
    <div class="flex flex-column hover:text-primary">
      <label class="text-xs font-semibold xl:my-1" for="version">{{ 'common.version' | translate }}</label>
      <p-selectbutton
        id="version"
        [ngModel]="projectCache.selectedVersion()"
        [options]="versionOptions"
        (ngModelChange)="projectCache.selectedVersion.set($event)"
        allowEmpty="false"
        optionLabel="label"
        optionValue="value"
        styleClass="secondary-outline white-space-nowrap text-primary h-3rem"
      />
    </div>
  }

  <!--Choose source-->
  @if (showSource() && sourceOptions.length > 1) {
    <div class="flex flex-column hover:text-primary">
      <label class="text-xs font-semibold xl:my-1" for="source">{{ 'common.source' | translate }}</label>
      <p-selectbutton
        id="source"
        [ngModel]="projectCache.selectedSource()"
        [options]="sourceOptions"
        (ngModelChange)="projectCache.selectedSource.set($event)"
        allowEmpty="false"
        optionLabel="label"
        optionValue="value"
        styleClass="secondary-outline white-space-nowrap text-primary h-3rem"
      />
    </div>
  }

  <!-- Niche use-cases ----------------------------------------------->

  <!--Choose IA display-->
  @if (showDisplayIA()) {
    <div class="flex flex-column hover:text-primary">
      <label class="text-xs font-semibold xl:my-1" for="displayIA">{{ 'common.display' | translate }}</label>
      <p-selectbutton
        id="displayIA"
        [ngModel]="projectCache.selectedDisplayIA()"
        [options]="displayIAOptions"
        (ngModelChange)="projectCache.selectedDisplayIA.set($event)"
        allowEmpty="false"
        optionLabel="label"
        optionValue="value"
        styleClass="secondary-outline white-space-nowrap text-primary h-3rem"
      />
    </div>
  }

  <!--Choose IA view-->
  @if (showViewIA()) {
    <div class="flex flex-column hover:text-primary">
      <label class="text-xs font-semibold xl:my-1" for="viewIA">{{ 'common.view' | translate }}</label>
      <p-selectbutton
        id="viewIA"
        [ngModel]="projectCache.selectedViewIA()"
        [options]="viewIAOptions"
        (ngModelChange)="projectCache.selectedViewIA.set($event)"
        allowEmpty="false"
        optionLabel="label"
        optionValue="value"
        styleClass="secondary-outline white-space-nowrap text-primary h-3rem"
      />
    </div>
  }

  <!--Choose metadata view-->
  @if (showMeta()) {
    <div class="flex flex-column hover:text-primary">
      <label class="text-xs font-semibold xl:my-1" for="meta">{{ 'common.view' | translate }}</label>
      <p-selectbutton
        id="meta"
        [ngModel]="projectCache.selectedMeta()"
        [options]="metaOptions"
        (ngModelChange)="projectCache.selectedMeta.set($event)"
        allowEmpty="true"
        optionLabel="label"
        optionValue="value"
        styleClass="secondary-outline white-space-nowrap text-primary h-3rem"
      />
    </div>
  }

  <!--Choose display-->
  @if (showDisplay()) {
    <div class="flex flex-column hover:text-primary">
      <label class="text-xs font-semibold xl:my-1" for="display">{{ 'common.display' | translate }}</label>
      <p-selectbutton
        id="display"
        [ngModel]="projectCache.selectedDisplay()"
        [options]="displayOptions"
        (ngModelChange)="projectCache.selectedDisplay.set($event)"
        allowEmpty="false"
        optionLabel="label"
        optionValue="value"
        styleClass="secondary-outline white-space-nowrap text-primary h-3rem"
      />
    </div>
  }

  <!--Choose filter-->
  @if (showFilter()) {
    <div class="flex flex-column hover:text-primary">
      <label class="text-xs font-semibold xl:my-1" for="filter">{{ 'common.filter' | translate }}</label>
      <p-selectbutton
        id="filter"
        [ngModel]="projectCache.selectedFilter()"
        [options]="filterOptions"
        (ngModelChange)="projectCache.selectedFilter.set($event)"
        allowEmpty="false"
        optionLabel="label"
        optionValue="value"
        styleClass="secondary-outline white-space-nowrap text-primary h-3rem"
      />
    </div>
  }

  <!--Custom space to insert component-specific content-->
  <ng-content />
</div>
` }]
  }], () => [], { active: [{ type: Input, args: [{ isSignal: true, alias: "active", required: false }] }], showLang: [{ type: Input, args: [{ isSignal: true, alias: "showLang", required: false }] }], showLangs: [{ type: Input, args: [{ isSignal: true, alias: "showLangs", required: false }] }], showScope: [{ type: Input, args: [{ isSignal: true, alias: "showScope", required: false }] }], showVersion: [{ type: Input, args: [{ isSignal: true, alias: "showVersion", required: false }] }], allowLive: [{ type: Input, args: [{ isSignal: true, alias: "allowLive", required: false }] }], isPrototype: [{ type: Input, args: [{ isSignal: true, alias: "isPrototype", required: false }] }], showSource: [{ type: Input, args: [{ isSignal: true, alias: "showSource", required: false }] }], allowPreview: [{ type: Input, args: [{ isSignal: true, alias: "allowPreview", required: false }] }], onlyValid: [{ type: Input, args: [{ isSignal: true, alias: "onlyValid", required: false }] }], showFilter: [{ type: Input, args: [{ isSignal: true, alias: "showFilter", required: false }] }], showViewIA: [{ type: Input, args: [{ isSignal: true, alias: "showViewIA", required: false }] }], showDisplayIA: [{ type: Input, args: [{ isSignal: true, alias: "showDisplayIA", required: false }] }], showMeta: [{ type: Input, args: [{ isSignal: true, alias: "showMeta", required: false }] }], showDisplay: [{ type: Input, args: [{ isSignal: true, alias: "showDisplay", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SettingsProjectComponent, { className: "SettingsProjectComponent", filePath: "src/app/components/settings-project/settings-project.component.ts", lineNumber: 17 });
})();

// src/app/common/aidaLinks.config.ts
var AidaLinks;
(function(AidaLinks2) {
  AidaLinks2["Home"] = "/";
  AidaLinks2["AllProjects"] = "/project/all";
  AidaLinks2["NewProject"] = "/project/new";
  AidaLinks2["ProjectDashboard"] = "/active-project";
  AidaLinks2["ProjectSettings"] = "/active-project/settings";
  AidaLinks2["ProjectAdd"] = "/active-project/add-pages";
  AidaLinks2["ProjectTasks"] = "/active-project/tasks";
  AidaLinks2["ProjectProblems"] = "/active-project/problems";
  AidaLinks2["ProjectSearch"] = "/active-project/search";
  AidaLinks2["ProjectDiagram"] = "/active-project/ia-diagram";
  AidaLinks2["ProjectInventory"] = "/active-project/inventory";
  AidaLinks2["ProjectMetadata"] = "/active-project/metadata";
  AidaLinks2["ProjectExport"] = "/active-project/export-pages";
  AidaLinks2["ProjectEdit"] = "/active-project/edit-pages";
  AidaLinks2["ProjectCompare"] = "/active-project/compare-pages";
  AidaLinks2["ProjectLanguages"] = "/active-project/compare-languages";
  AidaLinks2["PhaseDiscover"] = "/phase/discover";
  AidaLinks2["PhaseAssess"] = "/phase/assess";
  AidaLinks2["PhaseDesign"] = "/phase/design";
  AidaLinks2["PhaseApprove"] = "/phase/approve";
  AidaLinks2["Standalone"] = "/standalone";
  AidaLinks2["StandaloneCompare"] = "/standalone/compare-pages";
  AidaLinks2["StandaloneScratchPad"] = "/standalone/scratch-pad";
  AidaLinks2["StandaloneLinkReports"] = "/standalone/link-reports";
  AidaLinks2["Dev"] = "/dev";
  AidaLinks2["DevMonitoring"] = "/dev/monitoring";
  AidaLinks2["DevUpload"] = "/dev/upload-report";
  AidaLinks2["DevColours"] = "/dev/colour-generator";
  AidaLinks2["DevPatterns"] = "/dev/design-patterns";
  AidaLinks2["DevPrompts"] = "/dev/prompt-editor";
  AidaLinks2["DevPromptsBackup"] = "/dev/prompt-backup-editor";
  AidaLinks2["Help"] = "/help";
  AidaLinks2["About"] = "/about-us";
  AidaLinks2["Contact"] = "/contact";
  AidaLinks2["Import"] = "/import-page";
  AidaLinks2["OAuth"] = "/auth/callback";
})(AidaLinks || (AidaLinks = {}));

export {
  SettingsProjectComponent,
  AidaLinks
};
//# sourceMappingURL=chunk-SJKRK3FD.js.map
