import {
  AlertContextService,
  AlertRewriteExamples,
  DOORMAT_SEVERITY_RANK,
  DoormatAnalysisService,
  DoormatService,
  MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_ATTRIBUTE,
  MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_KEY,
  MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_VALUE,
  MISSING_FEATURE_DESCRIPTION_PLACEHOLDER_VALUE,
  coerceInteractiveResultLeadIns,
  computeDoormatMaxSeverity,
  countStructurallyStandaloneLinks,
  extractIntroductionParagraphs,
  getDoormatEvidenceI18nKey,
  getDoormatIssueI18nKey,
  getDoormatRecommendationI18nKey,
  getExpectedAlertHeadingTag,
  getReportableAlerts,
  getReportableAlertsFromHtml,
  removeAlertRewritePlacementReviewNotices
} from "./chunk-AEDZD6TH.js";
import {
  PagePrompts,
  ProblemPrompts
} from "./chunk-7DK4QPN5.js";
import {
  CompareRenderedComponent,
  CompareSourceComponent
} from "./chunk-LVKRCYEJ.js";
import {
  CompareLanguagesComponent
} from "./chunk-HVQ7EX6M.js";
import "./chunk-SYWQZNPR.js";
import "./chunk-323ZETOO.js";
import {
  Tree,
  TreeModule
} from "./chunk-MWTW3FTP.js";
import {
  CompareSelectComponent
} from "./chunk-3DCLCVKB.js";
import {
  TableMetadataService
} from "./chunk-HJQB22LZ.js";
import {
  CompareService
} from "./chunk-SDLROLT6.js";
import {
  AI_ALERT_TRANSLATION_MODEL,
  AI_FREE_MODELS,
  AI_PAID_MODELS,
  CraTerminologyEntries,
  CraTerminologyInstructions,
  OpenRouterService,
  OutputFragment,
  PagePromptKey,
  ProblemsPromptKey,
  RoleFragment,
  ToolsPromptKey,
  ToolsPrompts,
  findCraTerminologyViolations,
  getCanadaCaStylePromptRules,
  getLinkWritingPromptRules,
  getMatchedCraTerminology,
  getPromptTaskText,
  resolveCraTerminologyEntries
} from "./chunk-UAXKWPIG.js";
import {
  Popover,
  PopoverModule
} from "./chunk-FMBFQBY2.js";
import {
  ProgressSpinner,
  ProgressSpinnerModule
} from "./chunk-6Q42UTDL.js";
import {
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  TabsModule
} from "./chunk-EO3MUAZ3.js";
import "./chunk-UNRCH6FZ.js";
import {
  Drawer,
  DrawerModule
} from "./chunk-WQG4AJ2C.js";
import "./chunk-ZNVERGTE.js";
import {
  EditNodeComponent
} from "./chunk-EQXBT55V.js";
import {
  Fieldset,
  FieldsetModule
} from "./chunk-UY4B7V5P.js";
import {
  Textarea,
  TextareaModule
} from "./chunk-DJ7NSBBP.js";
import "./chunk-ICZYANJ4.js";
import "./chunk-NJ4NJG2V.js";
import {
  StyleTreeNodeService
} from "./chunk-OKXHGORZ.js";
import {
  Chip,
  ChipModule
} from "./chunk-T2MMDPSS.js";
import "./chunk-WMOZANF7.js";
import {
  ProgressBar,
  ProgressBarModule
} from "./chunk-GDRO253A.js";
import {
  RowToggler,
  SelectableRow,
  Table,
  TableCheckbox,
  TableHeaderCheckbox,
  TableModule
} from "./chunk-N2YZA6N2.js";
import "./chunk-ABL4A6GL.js";
import {
  RadioButton,
  RadioButtonModule
} from "./chunk-TDDOWNFG.js";
import {
  InputNumber,
  InputNumberModule
} from "./chunk-QFHXIYI5.js";
import "./chunk-FV3R5M5A.js";
import {
  StyleCardService
} from "./chunk-HX2B4USI.js";
import {
  marker
} from "./chunk-NJX644NS.js";
import {
  AidaLinks
} from "./chunk-JLEQMYTT.js";
import {
  Dialog,
  DialogModule
} from "./chunk-NDURBXHZ.js";
import {
  Message,
  MessageModule
} from "./chunk-2DL4U3FG.js";
import {
  IftaLabel,
  IftaLabelModule
} from "./chunk-NWVRDJVP.js";
import {
  ChevronUpIcon
} from "./chunk-HGLI5Z4L.js";
import {
  ProjectCacheService
} from "./chunk-SGMXV5QI.js";
import "./chunk-AOEKIIJ6.js";
import {
  ProjectStateService,
  UpdService
} from "./chunk-IPN5VBEW.js";
import "./chunk-CSYQYRCC.js";
import {
  FetchService,
  HtmlNormalizationService,
  hashString,
  stringToDoc
} from "./chunk-SBDZBXEU.js";
import {
  getHTMLReadability
} from "./chunk-JFBTM4UU.js";
import "./chunk-RMME53OG.js";
import "./chunk-FHHSNGMJ.js";
import {
  generateUrl,
  getUrlLang
} from "./chunk-MWP4UNX5.js";
import "./chunk-OBNVG5IQ.js";
import "./chunk-NIIE5FJ5.js";
import "./chunk-QRQ5OLUX.js";
import {
  Checkbox,
  CheckboxModule
} from "./chunk-GYTDHF3O.js";
import "./chunk-KHSUUY6W.js";
import "./chunk-MJ5CYMAY.js";
import "./chunk-PL7LJVMP.js";
import {
  ChevronDownIcon,
  Motion,
  MotionModule,
  Tooltip,
  TooltipModule,
  UserSettingsService,
  environment,
  transformToBoolean
} from "./chunk-CZGD6J2G.js";
import {
  BaseComponent,
  BaseStyle,
  Bind,
  BindModule,
  Button,
  ButtonDirective,
  ButtonLabel,
  ButtonModule,
  CommonModule,
  ConfirmationService,
  DecimalPipe,
  DefaultValueAccessor,
  FormsModule,
  MessageService,
  NgClass,
  NgControlStatus,
  NgIf,
  NgModel,
  NgTemplateOutlet,
  PARENT_INSTANCE,
  PrimeTemplate,
  Q,
  Ripple,
  Router,
  SharedModule,
  TreeDragDropService,
  Z,
  bt,
  isActive,
  s2 as s
} from "./chunk-BVFCPHZM.js";
import {
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  DestroyRef,
  EventEmitter,
  HostListener,
  Injectable,
  InjectionToken,
  Input,
  NgModule,
  Output,
  TranslatePipe,
  TranslateService,
  ViewChild,
  ViewEncapsulation,
  computed,
  effect,
  firstValueFrom,
  forwardRef,
  inject,
  input,
  model,
  output,
  setClassMetadata,
  signal,
  untracked,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵHostDirectivesFeature,
  ɵɵInheritDefinitionFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontentQuery,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵinterpolate,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵqueryAdvance,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵstyleMap,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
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

// node_modules/@primeuix/styles/dist/accordion/index.mjs
var style = "\n    .p-accordionpanel {\n        display: flex;\n        flex-direction: column;\n        border-style: solid;\n        border-width: dt('accordion.panel.border.width');\n        border-color: dt('accordion.panel.border.color');\n    }\n\n    .p-accordionheader {\n        all: unset;\n        cursor: pointer;\n        display: flex;\n        align-items: center;\n        justify-content: space-between;\n        padding: dt('accordion.header.padding');\n        color: dt('accordion.header.color');\n        background: dt('accordion.header.background');\n        border-style: solid;\n        border-width: dt('accordion.header.border.width');\n        border-color: dt('accordion.header.border.color');\n        font-weight: dt('accordion.header.font.weight');\n        border-radius: dt('accordion.header.border.radius');\n        transition:\n            background dt('accordion.transition.duration'),\n            color dt('accordion.transition.duration'),\n            outline-color dt('accordion.transition.duration'),\n            box-shadow dt('accordion.transition.duration');\n        outline-color: transparent;\n    }\n\n    .p-accordionpanel:first-child > .p-accordionheader {\n        border-width: dt('accordion.header.first.border.width');\n        border-start-start-radius: dt('accordion.header.first.top.border.radius');\n        border-start-end-radius: dt('accordion.header.first.top.border.radius');\n    }\n\n    .p-accordionpanel:last-child > .p-accordionheader {\n        border-end-start-radius: dt('accordion.header.last.bottom.border.radius');\n        border-end-end-radius: dt('accordion.header.last.bottom.border.radius');\n    }\n\n    .p-accordionpanel:last-child.p-accordionpanel-active > .p-accordionheader {\n        border-end-start-radius: dt('accordion.header.last.active.bottom.border.radius');\n        border-end-end-radius: dt('accordion.header.last.active.bottom.border.radius');\n    }\n\n    .p-accordionheader-toggle-icon {\n        color: dt('accordion.header.toggle.icon.color');\n    }\n\n    .p-accordionpanel:not(.p-disabled) .p-accordionheader:focus-visible {\n        box-shadow: dt('accordion.header.focus.ring.shadow');\n        outline: dt('accordion.header.focus.ring.width') dt('accordion.header.focus.ring.style') dt('accordion.header.focus.ring.color');\n        outline-offset: dt('accordion.header.focus.ring.offset');\n    }\n\n    .p-accordionpanel:not(.p-accordionpanel-active):not(.p-disabled) > .p-accordionheader:hover {\n        background: dt('accordion.header.hover.background');\n        color: dt('accordion.header.hover.color');\n    }\n\n    .p-accordionpanel:not(.p-accordionpanel-active):not(.p-disabled) .p-accordionheader:hover .p-accordionheader-toggle-icon {\n        color: dt('accordion.header.toggle.icon.hover.color');\n    }\n\n    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader {\n        background: dt('accordion.header.active.background');\n        color: dt('accordion.header.active.color');\n    }\n\n    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader .p-accordionheader-toggle-icon {\n        color: dt('accordion.header.toggle.icon.active.color');\n    }\n\n    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader:hover {\n        background: dt('accordion.header.active.hover.background');\n        color: dt('accordion.header.active.hover.color');\n    }\n\n    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader:hover .p-accordionheader-toggle-icon {\n        color: dt('accordion.header.toggle.icon.active.hover.color');\n    }\n\n    .p-accordioncontent {\n        display: grid;\n        grid-template-rows: 1fr;\n    }\n\n    .p-accordioncontent-wrapper {\n        min-height: 0;\n    }\n\n    .p-accordioncontent-content {\n        border-style: solid;\n        border-width: dt('accordion.content.border.width');\n        border-color: dt('accordion.content.border.color');\n        background-color: dt('accordion.content.background');\n        color: dt('accordion.content.color');\n        padding: dt('accordion.content.padding');\n    }\n";

// node_modules/primeng/fesm2022/primeng-accordion.mjs
var _c0 = ["*"];
var _c1 = ["toggleicon"];
var _c2 = (a0) => ({
  active: a0
});
function AccordionHeader_Conditional_1_0_ng_template_0_Template(rf, ctx) {
}
function AccordionHeader_Conditional_1_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AccordionHeader_Conditional_1_0_ng_template_0_Template, 0, 0, "ng-template");
  }
}
function AccordionHeader_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AccordionHeader_Conditional_1_0_Template, 1, 0, null, 0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngTemplateOutlet", ctx_r0.toggleicon)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c2, ctx_r0.active()));
  }
}
function AccordionHeader_Conditional_2_ng_container_0_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 4);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classMap(ctx_r0.cn(ctx_r0.cx("toggleicon"), ctx_r0.pcAccordion.collapseIcon));
    \u0275\u0275property("pBind", ctx_r0.ptm("toggleicon"));
    \u0275\u0275attribute("aria-hidden", true);
  }
}
function AccordionHeader_Conditional_2_ng_container_0__svg_svg_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "svg", 5);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classMap(ctx_r0.cx("toggleicon"));
    \u0275\u0275property("pBind", ctx_r0.ptm("toggleicon"));
    \u0275\u0275attribute("aria-hidden", true);
  }
}
function AccordionHeader_Conditional_2_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AccordionHeader_Conditional_2_ng_container_0_span_1_Template, 1, 4, "span", 2)(2, AccordionHeader_Conditional_2_ng_container_0__svg_svg_2_Template, 1, 4, "svg", 3);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.pcAccordion.collapseIcon);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.pcAccordion.collapseIcon);
  }
}
function AccordionHeader_Conditional_2_ng_container_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 4);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classMap(ctx_r0.cn(ctx_r0.cx("toggleicon"), ctx_r0.pcAccordion.expandIcon));
    \u0275\u0275property("pBind", ctx_r0.ptm("toggleicon"));
    \u0275\u0275attribute("aria-hidden", true);
  }
}
function AccordionHeader_Conditional_2_ng_container_1__svg_svg_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "svg", 7);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("pBind", ctx_r0.ptm("toggleicon"));
    \u0275\u0275attribute("aria-hidden", true);
  }
}
function AccordionHeader_Conditional_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AccordionHeader_Conditional_2_ng_container_1_span_1_Template, 1, 4, "span", 2)(2, AccordionHeader_Conditional_2_ng_container_1__svg_svg_2_Template, 1, 2, "svg", 6);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.pcAccordion.expandIcon);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.pcAccordion.expandIcon);
  }
}
function AccordionHeader_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AccordionHeader_Conditional_2_ng_container_0_Template, 3, 2, "ng-container", 1)(1, AccordionHeader_Conditional_2_ng_container_1_Template, 3, 2, "ng-container", 1);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngIf", ctx_r0.active());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.active());
  }
}
var style2 = (
  /*css*/
  `
${style}

/* For PrimeNG */
.p-accordionheader-toggle-icon.icon-start {
    order: -1;
}

.p-accordionheader:has(.p-accordionheader-toggle-icon.icon-start) {
    justify-content: flex-start;
    gap: dt('accordion.header.padding');
}

.p-accordionheader.p-ripple {
    overflow: hidden;
    position: relative;
}

.p-accordioncontent .p-motion {
    display: grid;
    grid-template-rows: 1fr;
}
`
);
var classes = {
  root: "p-accordion p-component",
  panel: ({
    instance
  }) => ["p-accordionpanel", {
    "p-accordionpanel-active": instance.active(),
    "p-disabled": instance.disabled()
  }],
  header: "p-accordionheader",
  toggleicon: "p-accordionheader-toggle-icon",
  contentContainer: "p-accordioncontent",
  contentWrapper: "p-accordioncontent-wrapper",
  content: "p-accordioncontent-content"
};
var AccordionStyle = class _AccordionStyle extends BaseStyle {
  name = "accordion";
  style = style2;
  classes = classes;
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275AccordionStyle_BaseFactory;
    return function AccordionStyle_Factory(__ngFactoryType__) {
      return (\u0275AccordionStyle_BaseFactory || (\u0275AccordionStyle_BaseFactory = \u0275\u0275getInheritedFactory(_AccordionStyle)))(__ngFactoryType__ || _AccordionStyle);
    };
  })();
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _AccordionStyle,
    factory: _AccordionStyle.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccordionStyle, [{
    type: Injectable
  }], null, null);
})();
var AccordionClasses;
(function(AccordionClasses2) {
  AccordionClasses2["root"] = "p-accordion";
  AccordionClasses2["contentwrapper"] = "p-accordioncontent";
  AccordionClasses2["content"] = "p-accordioncontent-content";
  AccordionClasses2["header"] = "p-accordionheader";
  AccordionClasses2["toggleicon"] = "p-accordionheader-toggle-icon";
  AccordionClasses2["panel"] = "p-accordionpanel";
})(AccordionClasses || (AccordionClasses = {}));
var ACCORDION_PANEL_INSTANCE = new InjectionToken("ACCORDION_PANEL_INSTANCE");
var ACCORDION_HEADER_INSTANCE = new InjectionToken("ACCORDION_HEADER_INSTANCE");
var ACCORDION_CONTENT_INSTANCE = new InjectionToken("ACCORDION_CONTENT_INSTANCE");
var ACCORDION_INSTANCE = new InjectionToken("ACCORDION_INSTANCE");
var AccordionPanel = class _AccordionPanel extends BaseComponent {
  $pcAccordionPanel = inject(ACCORDION_PANEL_INSTANCE, {
    optional: true,
    skipSelf: true
  }) ?? void 0;
  bindDirectiveInstance = inject(Bind, {
    self: true
  });
  componentName = "AccordionPanel";
  onAfterViewChecked() {
    this.bindDirectiveInstance.setAttrs(this.ptm("root"));
  }
  pcAccordion = inject(forwardRef(() => Accordion));
  /**
   * Value of the active tab.
   * @defaultValue undefined
   * @group Props
   */
  value = model(void 0, ...ngDevMode ? [{
    debugName: "value"
  }] : (
    /* istanbul ignore next */
    []
  ));
  /**
   * Disables the tab when enabled.
   * @defaultValue false
   * @group Props
   */
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: (v) => transformToBoolean(v)
  }));
  active = computed(() => this.pcAccordion.multiple() ? this.valueEquals(this.pcAccordion.value(), this.value()) : this.pcAccordion.value() === this.value(), ...ngDevMode ? [{
    debugName: "active"
  }] : (
    /* istanbul ignore next */
    []
  ));
  valueEquals(currentValue, value) {
    if (Array.isArray(currentValue)) {
      return currentValue.includes(value);
    }
    return currentValue === value;
  }
  _componentStyle = inject(AccordionStyle);
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275AccordionPanel_BaseFactory;
    return function AccordionPanel_Factory(__ngFactoryType__) {
      return (\u0275AccordionPanel_BaseFactory || (\u0275AccordionPanel_BaseFactory = \u0275\u0275getInheritedFactory(_AccordionPanel)))(__ngFactoryType__ || _AccordionPanel);
    };
  })();
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _AccordionPanel,
    selectors: [["p-accordion-panel"], ["p-accordionpanel"]],
    hostVars: 4,
    hostBindings: function AccordionPanel_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("data-p-disabled", ctx.disabled())("data-p-active", ctx.active());
        \u0275\u0275classMap(ctx.cx("panel"));
      }
    },
    inputs: {
      value: [1, "value"],
      disabled: [1, "disabled"]
    },
    outputs: {
      value: "valueChange"
    },
    features: [\u0275\u0275ProvidersFeature([AccordionStyle, {
      provide: ACCORDION_PANEL_INSTANCE,
      useExisting: _AccordionPanel
    }, {
      provide: PARENT_INSTANCE,
      useExisting: _AccordionPanel
    }]), \u0275\u0275HostDirectivesFeature([Bind]), \u0275\u0275InheritDefinitionFeature],
    ngContentSelectors: _c0,
    decls: 1,
    vars: 0,
    template: function AccordionPanel_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275projection(0);
      }
    },
    dependencies: [CommonModule, BindModule],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccordionPanel, [{
    type: Component,
    args: [{
      selector: "p-accordion-panel, p-accordionpanel",
      imports: [CommonModule, BindModule],
      standalone: true,
      template: `<ng-content />`,
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      host: {
        "[class]": 'cx("panel")',
        "[attr.data-p-disabled]": "disabled()",
        "[attr.data-p-active]": "active()"
      },
      hostDirectives: [Bind],
      providers: [AccordionStyle, {
        provide: ACCORDION_PANEL_INSTANCE,
        useExisting: AccordionPanel
      }, {
        provide: PARENT_INSTANCE,
        useExisting: AccordionPanel
      }]
    }]
  }], null, {
    value: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "value",
        required: false
      }]
    }, {
      type: Output,
      args: ["valueChange"]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }]
  });
})();
var AccordionHeader = class _AccordionHeader extends BaseComponent {
  $pcAccordionHeader = inject(ACCORDION_HEADER_INSTANCE, {
    optional: true,
    skipSelf: true
  }) ?? void 0;
  bindDirectiveInstance = inject(Bind, {
    self: true
  });
  componentName = "AccordionHeader";
  onAfterViewChecked() {
    this.bindDirectiveInstance.setAttrs(this.ptm("root"));
  }
  pcAccordion = inject(forwardRef(() => Accordion));
  pcAccordionPanel = inject(forwardRef(() => AccordionPanel));
  id = computed(() => `${this.pcAccordion.id()}_accordionheader_${this.pcAccordionPanel.value()}`, ...ngDevMode ? [{
    debugName: "id"
  }] : (
    /* istanbul ignore next */
    []
  ));
  active = computed(() => this.pcAccordionPanel.active(), ...ngDevMode ? [{
    debugName: "active"
  }] : (
    /* istanbul ignore next */
    []
  ));
  disabled = computed(() => this.pcAccordionPanel.disabled(), ...ngDevMode ? [{
    debugName: "disabled"
  }] : (
    /* istanbul ignore next */
    []
  ));
  ariaControls = computed(() => `${this.pcAccordion.id()}_accordioncontent_${this.pcAccordionPanel.value()}`, ...ngDevMode ? [{
    debugName: "ariaControls"
  }] : (
    /* istanbul ignore next */
    []
  ));
  /**
   * Toggle icon template.
   * @type {TemplateRef<AccordionToggleIconTemplateContext>} context - Context of the template
   * @example
   * ```html
   * <ng-template #toggleicon let-active="active"> </ng-template>
   * ```
   * @see {@link AccordionToggleIconTemplateContext}
   * @group Templates
   */
  toggleicon;
  onClick(event) {
    if (this.disabled()) {
      return;
    }
    const wasActive = this.active();
    this.changeActiveValue();
    const isActive2 = this.active();
    const index = this.pcAccordionPanel.value();
    if (!wasActive && isActive2) {
      this.pcAccordion.onOpen.emit({
        originalEvent: event,
        index
      });
    } else if (wasActive && !isActive2) {
      this.pcAccordion.onClose.emit({
        originalEvent: event,
        index
      });
    }
  }
  onFocus() {
    if (!this.disabled() && this.pcAccordion.selectOnFocus()) {
      this.changeActiveValue();
    }
  }
  onKeydown(event) {
    switch (event.code) {
      case "ArrowDown":
        this.arrowDownKey(event);
        break;
      case "ArrowUp":
        this.arrowUpKey(event);
        break;
      case "Home":
        this.onHomeKey(event);
        break;
      case "End":
        this.onEndKey(event);
        break;
      case "Enter":
      case "Space":
      case "NumpadEnter":
        this.onEnterKey(event);
        break;
      default:
        break;
    }
  }
  _componentStyle = inject(AccordionStyle);
  changeActiveValue() {
    this.pcAccordion.updateValue(this.pcAccordionPanel.value());
  }
  findPanel(headerElement) {
    return headerElement?.closest('[data-pc-name="accordionpanel"]');
  }
  findHeader(panelElement) {
    return Z(panelElement, '[data-pc-name="accordionheader"]');
  }
  findNextPanel(panelElement, selfCheck = false) {
    const element = selfCheck ? panelElement : panelElement.nextElementSibling;
    return element ? Q(element, "data-p-disabled") ? this.findNextPanel(element) : this.findHeader(element) : null;
  }
  findPrevPanel(panelElement, selfCheck = false) {
    const element = selfCheck ? panelElement : panelElement.previousElementSibling;
    return element ? Q(element, "data-p-disabled") ? this.findPrevPanel(element) : this.findHeader(element) : null;
  }
  findFirstPanel() {
    return this.findNextPanel(this.pcAccordion.el.nativeElement.firstElementChild, true);
  }
  findLastPanel() {
    return this.findPrevPanel(this.pcAccordion.el.nativeElement.lastElementChild, true);
  }
  changeFocusedPanel(event, element) {
    bt(element);
  }
  arrowDownKey(event) {
    const nextPanel = this.findNextPanel(this.findPanel(event.currentTarget));
    nextPanel ? this.changeFocusedPanel(event, nextPanel) : this.onHomeKey(event);
    event.preventDefault();
  }
  arrowUpKey(event) {
    const prevPanel = this.findPrevPanel(this.findPanel(event.currentTarget));
    prevPanel ? this.changeFocusedPanel(event, prevPanel) : this.onEndKey(event);
    event.preventDefault();
  }
  onHomeKey(event) {
    const firstPanel = this.findFirstPanel();
    this.changeFocusedPanel(event, firstPanel);
    event.preventDefault();
  }
  onEndKey(event) {
    const lastPanel = this.findLastPanel();
    this.changeFocusedPanel(event, lastPanel);
    event.preventDefault();
  }
  onEnterKey(event) {
    if (!this.disabled()) {
      this.changeActiveValue();
    }
    event.preventDefault();
  }
  get dataP() {
    return this.cn({
      active: this.active()
    });
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275AccordionHeader_BaseFactory;
    return function AccordionHeader_Factory(__ngFactoryType__) {
      return (\u0275AccordionHeader_BaseFactory || (\u0275AccordionHeader_BaseFactory = \u0275\u0275getInheritedFactory(_AccordionHeader)))(__ngFactoryType__ || _AccordionHeader);
    };
  })();
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _AccordionHeader,
    selectors: [["p-accordion-header"], ["p-accordionheader"]],
    contentQueries: function AccordionHeader_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuery(dirIndex, _c1, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.toggleicon = _t.first);
      }
    },
    hostVars: 13,
    hostBindings: function AccordionHeader_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function AccordionHeader_click_HostBindingHandler($event) {
          return ctx.onClick($event);
        })("focus", function AccordionHeader_focus_HostBindingHandler() {
          return ctx.onFocus();
        })("keydown", function AccordionHeader_keydown_HostBindingHandler($event) {
          return ctx.onKeydown($event);
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("id", ctx.id())("aria-expanded", ctx.active())("aria-controls", ctx.ariaControls())("aria-disabled", ctx.disabled())("role", "button")("tabindex", ctx.disabled() ? "-1" : "0")("data-p-active", ctx.active())("data-p-disabled", ctx.disabled())("data-p", ctx.dataP);
        \u0275\u0275classMap(ctx.cx("header"));
        \u0275\u0275styleProp("user-select", "none");
      }
    },
    features: [\u0275\u0275ProvidersFeature([AccordionStyle, {
      provide: ACCORDION_HEADER_INSTANCE,
      useExisting: _AccordionHeader
    }, {
      provide: PARENT_INSTANCE,
      useExisting: _AccordionHeader
    }]), \u0275\u0275HostDirectivesFeature([Ripple, Bind]), \u0275\u0275InheritDefinitionFeature],
    ngContentSelectors: _c0,
    decls: 3,
    vars: 1,
    consts: [[4, "ngTemplateOutlet", "ngTemplateOutletContext"], [4, "ngIf"], [3, "class", "pBind", 4, "ngIf"], ["data-p-icon", "chevron-up", 3, "class", "pBind", 4, "ngIf"], [3, "pBind"], ["data-p-icon", "chevron-up", 3, "pBind"], ["data-p-icon", "chevron-down", 3, "pBind", 4, "ngIf"], ["data-p-icon", "chevron-down", 3, "pBind"]],
    template: function AccordionHeader_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275projection(0);
        \u0275\u0275conditionalCreate(1, AccordionHeader_Conditional_1_Template, 1, 4)(2, AccordionHeader_Conditional_2_Template, 2, 2);
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.toggleicon ? 1 : 2);
      }
    },
    dependencies: [CommonModule, NgIf, NgTemplateOutlet, ChevronDownIcon, ChevronUpIcon, BindModule, Bind],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccordionHeader, [{
    type: Component,
    args: [{
      selector: "p-accordion-header, p-accordionheader",
      imports: [CommonModule, ChevronDownIcon, ChevronUpIcon, BindModule],
      standalone: true,
      template: `
        <ng-content />
        @if (toggleicon) {
            <ng-template *ngTemplateOutlet="toggleicon; context: { active: active() }"></ng-template>
        } @else {
            <ng-container *ngIf="active()">
                <span *ngIf="pcAccordion.collapseIcon" [class]="cn(cx('toggleicon'), pcAccordion.collapseIcon)" [attr.aria-hidden]="true" [pBind]="ptm('toggleicon')"></span>
                <svg data-p-icon="chevron-up" *ngIf="!pcAccordion.collapseIcon" [class]="cx('toggleicon')" [pBind]="ptm('toggleicon')" [attr.aria-hidden]="true" />
            </ng-container>
            <ng-container *ngIf="!active()">
                <span *ngIf="pcAccordion.expandIcon" [class]="cn(cx('toggleicon'), pcAccordion.expandIcon)" [attr.aria-hidden]="true" [pBind]="ptm('toggleicon')"></span>
                <svg data-p-icon="chevron-down" *ngIf="!pcAccordion.expandIcon" [attr.aria-hidden]="true" [pBind]="ptm('toggleicon')" />
            </ng-container>
        }
    `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      host: {
        "[class]": "cx('header')",
        "[attr.id]": "id()",
        "[attr.aria-expanded]": "active()",
        "[attr.aria-controls]": "ariaControls()",
        "[attr.aria-disabled]": "disabled()",
        "[attr.role]": '"button"',
        "[attr.tabindex]": 'disabled()?"-1":"0"',
        "[attr.data-p-active]": "active()",
        "[attr.data-p-disabled]": "disabled()",
        "[style.user-select]": '"none"',
        "[attr.data-p]": "dataP"
      },
      hostDirectives: [Ripple, Bind],
      providers: [AccordionStyle, {
        provide: ACCORDION_HEADER_INSTANCE,
        useExisting: AccordionHeader
      }, {
        provide: PARENT_INSTANCE,
        useExisting: AccordionHeader
      }]
    }]
  }], null, {
    toggleicon: [{
      type: ContentChild,
      args: ["toggleicon"]
    }],
    onClick: [{
      type: HostListener,
      args: ["click", ["$event"]]
    }],
    onFocus: [{
      type: HostListener,
      args: ["focus"]
    }],
    onKeydown: [{
      type: HostListener,
      args: ["keydown", ["$event"]]
    }]
  });
})();
var AccordionContent = class _AccordionContent extends BaseComponent {
  $pcAccordionContent = inject(ACCORDION_CONTENT_INSTANCE, {
    optional: true,
    skipSelf: true
  }) ?? void 0;
  bindDirectiveInstance = inject(Bind, {
    self: true
  });
  componentName = "AccordionContent";
  onAfterViewChecked() {
    this.bindDirectiveInstance.setAttrs(this.ptm("root"));
  }
  pcAccordion = inject(forwardRef(() => Accordion));
  pcAccordionPanel = inject(forwardRef(() => AccordionPanel));
  active = computed(() => this.pcAccordionPanel.active(), ...ngDevMode ? [{
    debugName: "active"
  }] : (
    /* istanbul ignore next */
    []
  ));
  ariaLabelledby = computed(() => `${this.pcAccordion.id()}_accordionheader_${this.pcAccordionPanel.value()}`, ...ngDevMode ? [{
    debugName: "ariaLabelledby"
  }] : (
    /* istanbul ignore next */
    []
  ));
  id = computed(() => `${this.pcAccordion.id()}_accordioncontent_${this.pcAccordionPanel.value()}`, ...ngDevMode ? [{
    debugName: "id"
  }] : (
    /* istanbul ignore next */
    []
  ));
  _componentStyle = inject(AccordionStyle);
  ptParams = computed(() => ({
    context: this.active()
  }), ...ngDevMode ? [{
    debugName: "ptParams"
  }] : (
    /* istanbul ignore next */
    []
  ));
  computedMotionOptions = computed(() => {
    return __spreadValues(__spreadValues({}, this.ptm("motion", this.ptParams())), this.pcAccordion.computedMotionOptions());
  }, ...ngDevMode ? [{
    debugName: "computedMotionOptions"
  }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275AccordionContent_BaseFactory;
    return function AccordionContent_Factory(__ngFactoryType__) {
      return (\u0275AccordionContent_BaseFactory || (\u0275AccordionContent_BaseFactory = \u0275\u0275getInheritedFactory(_AccordionContent)))(__ngFactoryType__ || _AccordionContent);
    };
  })();
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _AccordionContent,
    selectors: [["p-accordion-content"], ["p-accordioncontent"]],
    hostVars: 6,
    hostBindings: function AccordionContent_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("id", ctx.id())("role", "region")("data-p-active", ctx.active())("aria-labelledby", ctx.ariaLabelledby());
        \u0275\u0275classMap(ctx.cx("contentContainer"));
      }
    },
    features: [\u0275\u0275ProvidersFeature([AccordionStyle, {
      provide: ACCORDION_CONTENT_INSTANCE,
      useExisting: _AccordionContent
    }, {
      provide: PARENT_INSTANCE,
      useExisting: _AccordionContent
    }]), \u0275\u0275HostDirectivesFeature([Bind]), \u0275\u0275InheritDefinitionFeature],
    ngContentSelectors: _c0,
    decls: 4,
    vars: 10,
    consts: [["name", "p-collapsible", "hideStrategy", "visibility", 3, "visible", "mountOnEnter", "unmountOnLeave", "options"], [3, "pBind"]],
    template: function AccordionContent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "p-motion", 0)(1, "div", 1)(2, "div", 1);
        \u0275\u0275projection(3);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275property("visible", ctx.active())("mountOnEnter", false)("unmountOnLeave", false)("options", ctx.computedMotionOptions());
        \u0275\u0275advance();
        \u0275\u0275classMap(ctx.cx("contentWrapper"));
        \u0275\u0275property("pBind", ctx.ptm("contentWrapper", ctx.ptParams()));
        \u0275\u0275advance();
        \u0275\u0275classMap(ctx.cx("content"));
        \u0275\u0275property("pBind", ctx.ptm("content", ctx.ptParams()));
      }
    },
    dependencies: [CommonModule, BindModule, Bind, MotionModule, Motion],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccordionContent, [{
    type: Component,
    args: [{
      selector: "p-accordion-content, p-accordioncontent",
      imports: [CommonModule, BindModule, MotionModule],
      standalone: true,
      template: `
        <p-motion [visible]="active()" name="p-collapsible" hideStrategy="visibility" [mountOnEnter]="false" [unmountOnLeave]="false" [options]="computedMotionOptions()">
            <div [pBind]="ptm('contentWrapper', ptParams())" [class]="cx('contentWrapper')">
                <div [pBind]="ptm('content', ptParams())" [class]="cx('content')">
                    <ng-content />
                </div>
            </div>
        </p-motion>
    `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      host: {
        "[class]": 'cx("contentContainer")',
        "[attr.id]": "id()",
        "[attr.role]": '"region"',
        "[attr.data-p-active]": "active()",
        "[attr.aria-labelledby]": "ariaLabelledby()"
      },
      hostDirectives: [Bind],
      providers: [AccordionStyle, {
        provide: ACCORDION_CONTENT_INSTANCE,
        useExisting: AccordionContent
      }, {
        provide: PARENT_INSTANCE,
        useExisting: AccordionContent
      }]
    }]
  }], null, null);
})();
var Accordion = class _Accordion extends BaseComponent {
  componentName = "Accordion";
  $pcAccordion = inject(ACCORDION_INSTANCE, {
    optional: true,
    skipSelf: true
  }) ?? void 0;
  bindDirectiveInstance = inject(Bind, {
    self: true
  });
  onAfterViewChecked() {
    this.bindDirectiveInstance.setAttrs(this.ptm("root"));
  }
  /**
   * Value of the active tab.
   * @defaultValue undefined
   * @group Props
   */
  value = model(void 0, ...ngDevMode ? [{
    debugName: "value"
  }] : (
    /* istanbul ignore next */
    []
  ));
  /**
   * When enabled, multiple tabs can be activated at the same time.
   * @defaultValue false
   * @group Props
   */
  multiple = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "multiple"
  } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: (v) => transformToBoolean(v)
  }));
  /**
   * Class of the element.
   * @deprecated since v20.0.0, use `class` instead.
   * @group Props
   */
  styleClass;
  /**
   * Icon of a collapsed tab.
   * @group Props
   */
  expandIcon;
  /**
   * Icon of an expanded tab.
   * @group Props
   */
  collapseIcon;
  /**
   * When enabled, the focused tab is activated.
   * @defaultValue false
   * @group Props
   */
  selectOnFocus = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "selectOnFocus"
  } : (
    /* istanbul ignore next */
    {}
  )), {
    transform: (v) => transformToBoolean(v)
  }));
  /**
   * Transition options of the animation.
   * @group Props
   * @deprecated since v21.0.0, use `motionOptions` instead.
   */
  transitionOptions = "400ms cubic-bezier(0.86, 0, 0.07, 1)";
  /**
   * The motion options.
   * @group Props
   */
  motionOptions = input(void 0, ...ngDevMode ? [{
    debugName: "motionOptions"
  }] : (
    /* istanbul ignore next */
    []
  ));
  computedMotionOptions = computed(() => {
    return __spreadValues(__spreadValues({}, this.ptm("motion")), this.motionOptions());
  }, ...ngDevMode ? [{
    debugName: "computedMotionOptions"
  }] : (
    /* istanbul ignore next */
    []
  ));
  /**
   * Callback to invoke when an active tab is collapsed by clicking on the header.
   * @param {AccordionTabCloseEvent} event - Custom tab close event.
   * @group Emits
   */
  onClose = new EventEmitter();
  /**
   * Callback to invoke when a tab gets expanded.
   * @param {AccordionTabOpenEvent} event - Custom tab open event.
   * @group Emits
   */
  onOpen = new EventEmitter();
  id = signal(s("pn_id_"), ...ngDevMode ? [{
    debugName: "id"
  }] : (
    /* istanbul ignore next */
    []
  ));
  _componentStyle = inject(AccordionStyle);
  onKeydown(event) {
    switch (event.code) {
      case "ArrowDown":
        this.onTabArrowDownKey(event);
        break;
      case "ArrowUp":
        this.onTabArrowUpKey(event);
        break;
      case "Home":
        if (!event.shiftKey) {
          this.onTabHomeKey(event);
        }
        break;
      case "End":
        if (!event.shiftKey) {
          this.onTabEndKey(event);
        }
        break;
    }
  }
  onTabArrowDownKey(event) {
    const nextHeaderAction = this.findNextHeaderAction(event.target.parentElement);
    nextHeaderAction ? this.changeFocusedTab(nextHeaderAction) : this.onTabHomeKey(event);
    event.preventDefault();
  }
  onTabArrowUpKey(event) {
    const prevHeaderAction = this.findPrevHeaderAction(event.target.parentElement);
    prevHeaderAction ? this.changeFocusedTab(prevHeaderAction) : this.onTabEndKey(event);
    event.preventDefault();
  }
  onTabHomeKey(event) {
    const firstHeaderAction = this.findFirstHeaderAction();
    this.changeFocusedTab(firstHeaderAction);
    event.preventDefault();
  }
  changeFocusedTab(element) {
    if (element) {
      bt(element);
    }
  }
  findNextHeaderAction(tabElement, selfCheck = false) {
    const nextTabElement = selfCheck ? tabElement : tabElement.nextElementSibling;
    const headerElement = Z(nextTabElement, '[data-pc-section="accordionheader"]');
    return headerElement ? Q(headerElement, "data-p-disabled") ? this.findNextHeaderAction(headerElement.parentElement) : Z(headerElement.parentElement, '[data-pc-section="accordionheader"]') : null;
  }
  findPrevHeaderAction(tabElement, selfCheck = false) {
    const prevTabElement = selfCheck ? tabElement : tabElement.previousElementSibling;
    const headerElement = Z(prevTabElement, '[data-pc-section="accordionheader"]');
    return headerElement ? Q(headerElement, "data-p-disabled") ? this.findPrevHeaderAction(headerElement.parentElement) : Z(headerElement.parentElement, '[data-pc-section="accordionheader"]') : null;
  }
  findFirstHeaderAction() {
    const firstEl = this.el.nativeElement.firstElementChild;
    return this.findNextHeaderAction(firstEl, true);
  }
  findLastHeaderAction() {
    const lastEl = this.el.nativeElement.lastElementChild;
    return this.findPrevHeaderAction(lastEl, true);
  }
  onTabEndKey(event) {
    const lastHeaderAction = this.findLastHeaderAction();
    this.changeFocusedTab(lastHeaderAction);
    event.preventDefault();
  }
  getBlockableElement() {
    return this.el.nativeElement.children[0];
  }
  updateValue(value) {
    const currentValue = this.value();
    if (this.multiple()) {
      const newValue = Array.isArray(currentValue) ? [...currentValue] : [];
      const index = newValue.indexOf(value);
      if (index !== -1) {
        newValue.splice(index, 1);
      } else {
        newValue.push(value);
      }
      this.value.set(newValue);
    } else {
      if (currentValue === value) {
        this.value.set(void 0);
      } else {
        this.value.set(value);
      }
    }
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275Accordion_BaseFactory;
    return function Accordion_Factory(__ngFactoryType__) {
      return (\u0275Accordion_BaseFactory || (\u0275Accordion_BaseFactory = \u0275\u0275getInheritedFactory(_Accordion)))(__ngFactoryType__ || _Accordion);
    };
  })();
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _Accordion,
    selectors: [["p-accordion"]],
    hostVars: 2,
    hostBindings: function Accordion_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function Accordion_keydown_HostBindingHandler($event) {
          return ctx.onKeydown($event);
        });
      }
      if (rf & 2) {
        \u0275\u0275classMap(ctx.cn(ctx.cx("root"), ctx.styleClass));
      }
    },
    inputs: {
      value: [1, "value"],
      multiple: [1, "multiple"],
      styleClass: "styleClass",
      expandIcon: "expandIcon",
      collapseIcon: "collapseIcon",
      selectOnFocus: [1, "selectOnFocus"],
      transitionOptions: "transitionOptions",
      motionOptions: [1, "motionOptions"]
    },
    outputs: {
      value: "valueChange",
      onClose: "onClose",
      onOpen: "onOpen"
    },
    features: [\u0275\u0275ProvidersFeature([AccordionStyle, {
      provide: ACCORDION_INSTANCE,
      useExisting: _Accordion
    }, {
      provide: PARENT_INSTANCE,
      useExisting: _Accordion
    }]), \u0275\u0275HostDirectivesFeature([Bind]), \u0275\u0275InheritDefinitionFeature],
    ngContentSelectors: _c0,
    decls: 1,
    vars: 0,
    template: function Accordion_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275projection(0);
      }
    },
    dependencies: [CommonModule, SharedModule, BindModule],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Accordion, [{
    type: Component,
    args: [{
      selector: "p-accordion",
      standalone: true,
      imports: [CommonModule, SharedModule, BindModule],
      template: ` <ng-content />`,
      host: {
        "[class]": "cn(cx('root'), styleClass)"
      },
      hostDirectives: [Bind],
      changeDetection: ChangeDetectionStrategy.OnPush,
      providers: [AccordionStyle, {
        provide: ACCORDION_INSTANCE,
        useExisting: Accordion
      }, {
        provide: PARENT_INSTANCE,
        useExisting: Accordion
      }]
    }]
  }], null, {
    value: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "value",
        required: false
      }]
    }, {
      type: Output,
      args: ["valueChange"]
    }],
    multiple: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "multiple",
        required: false
      }]
    }],
    styleClass: [{
      type: Input
    }],
    expandIcon: [{
      type: Input
    }],
    collapseIcon: [{
      type: Input
    }],
    selectOnFocus: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectOnFocus",
        required: false
      }]
    }],
    transitionOptions: [{
      type: Input
    }],
    motionOptions: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "motionOptions",
        required: false
      }]
    }],
    onClose: [{
      type: Output
    }],
    onOpen: [{
      type: Output
    }],
    onKeydown: [{
      type: HostListener,
      args: ["keydown", ["$event"]]
    }]
  });
})();
var AccordionModule = class _AccordionModule {
  static \u0275fac = function AccordionModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccordionModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _AccordionModule,
    imports: [Accordion, SharedModule, AccordionPanel, AccordionHeader, AccordionContent, BindModule],
    exports: [Accordion, SharedModule, AccordionPanel, AccordionHeader, AccordionContent, BindModule]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [Accordion, SharedModule, AccordionPanel, AccordionHeader, AccordionContent, BindModule, SharedModule, BindModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccordionModule, [{
    type: NgModule,
    args: [{
      imports: [Accordion, SharedModule, AccordionPanel, AccordionHeader, AccordionContent, BindModule],
      exports: [Accordion, SharedModule, AccordionPanel, AccordionHeader, AccordionContent, BindModule]
    }]
  }], null, null);
})();

// src/app/components/compare/compare-problems/compare-page-data/compare-page-data.component.ts
var ComparePageDataComponent = class _ComparePageDataComponent {
  static \u0275fac = function ComparePageDataComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ComparePageDataComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ComparePageDataComponent, selectors: [["aida-compare-page-data"]], decls: 2, vars: 0, template: function ComparePageDataComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "p");
      \u0275\u0275text(1, "ADD DATA PROBLEMS HERE, BROKEN LINKS, IA ORPHANS ETC.");
      \u0275\u0275domElementEnd();
    }
  }, encapsulation: 2, changeDetection: 0 });
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ComparePageDataComponent, factory: _ComparePageDataComponent.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ComparePageDataComponent, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }, {
    type: Component,
    args: [{ selector: "aida-compare-page-data", imports: [], changeDetection: ChangeDetectionStrategy.OnPush, template: "<p>ADD DATA PROBLEMS HERE, BROKEN LINKS, IA ORPHANS ETC.</p>\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ComparePageDataComponent, { className: "ComparePageDataComponent", filePath: "src/app/components/compare/compare-problems/compare-page-data/compare-page-data.component.ts", lineNumber: 12 });
})();

// src/app/components/compare/compare-problems/design-components/alerts/alert.config.ts
var ALERT_SEVERITY_RANK = {
  high: 3,
  medium: 2,
  low: 1
};
var ALERT_CATEGORY_I18N_KEYS = {
  misuse: "problems.alerts.categoryValue.misuse",
  "too wordy": "problems.alerts.categoryValue.tooWordy",
  "generic titles": "problems.alerts.categoryValue.genericTitles",
  "generic title": "problems.alerts.categoryValue.genericTitles",
  "unclear impact": "problems.alerts.categoryValue.unclearImpact",
  outdated: "problems.alerts.categoryValue.outdated",
  "missing heading": "problems.alerts.categoryValue.missingHeading",
  "wrong type": "problems.alerts.categoryValue.wrongType",
  "hidden content": "problems.alerts.categoryValue.hiddenContent",
  "wrong component": "problems.alerts.categoryValue.wrongComponent",
  "too many links": "problems.alerts.categoryValue.tooManyLinks",
  "wrong placement": "problems.alerts.categoryValue.wrongPlacement",
  "alert overload": "problems.alerts.categoryValue.alertOverload",
  "low relevance": "problems.alerts.categoryValue.lowRelevance",
  "incorrect hierarchy": "problems.alerts.categoryValue.incorrectHierarchy",
  "nothing actionable": "problems.alerts.categoryValue.nothingActionable",
  "focus order": "problems.alerts.categoryValue.focusOrder",
  "content clarity": "problems.alerts.categoryValue.contentClarity",
  "non-text content": "problems.alerts.categoryValue.nonTextContent",
  "missing alert semantics": "problems.alerts.categoryValue.missingAlertSemantics",
  "accessibility/code": "problems.alerts.categoryValue.accessibilityCode",
  "no issues": "problems.alerts.categoryValue.noIssues"
};
var ALERT_SEVERITY_I18N_KEYS = {
  high: "problems.alerts.severityValue.high",
  medium: "problems.alerts.severityValue.medium",
  low: "problems.alerts.severityValue.low",
  "n/a": "problems.alerts.severityValue.notApplicable",
  na: "problems.alerts.severityValue.notApplicable",
  unknown: "problems.alerts.severityValue.unknown"
};
function getAlertCategoryI18nKey(category) {
  return ALERT_CATEGORY_I18N_KEYS[(category || "").trim().toLowerCase()] ?? category;
}
function getAlertSeverityI18nKey(severity) {
  return ALERT_SEVERITY_I18N_KEYS[(severity || "").trim().toLowerCase()] ?? severity;
}
function isNoAlertIssue(issue) {
  return (issue.category || "").trim().toLowerCase() === "no issues";
}
function computeAlertCategories(issues) {
  const bestSeverity = /* @__PURE__ */ new Map();
  for (const issue of issues) {
    if (isNoAlertIssue(issue) || !issue.category)
      continue;
    const current = bestSeverity.get(issue.category);
    const currentRank = current ? ALERT_SEVERITY_RANK[current.toLowerCase()] ?? 0 : -1;
    const nextRank = ALERT_SEVERITY_RANK[issue.severity.toLowerCase()] ?? 0;
    if (nextRank >= currentRank)
      bestSeverity.set(issue.category, issue.severity);
  }
  return Array.from(bestSeverity.entries()).map(([label, severity]) => ({ label, severity }));
}
function computeAlertMaxSeverity(issues) {
  let maximum = null;
  let maximumRank = -1;
  for (const issue of issues) {
    if (isNoAlertIssue(issue))
      continue;
    const rank = ALERT_SEVERITY_RANK[issue.severity.toLowerCase()] ?? -1;
    if (rank > maximumRank) {
      maximumRank = rank;
      maximum = issue.severity;
    }
  }
  return maximum;
}

// src/app/components/compare/compare-problems/design-components/alerts/severity-include-fallback.json
var severity_include_fallback_default = {
  Misuse: { severity: "Medium" },
  "Too wordy": { severity: "Medium" },
  "Generic titles": { severity: "High" },
  "Generic title": { severity: "High" },
  "Unclear impact": { severity: "Low" },
  Outdated: { severity: "Medium" },
  "Missing heading": { severity: "High" },
  "Wrong type": { severity: "Medium" },
  "Hidden content": { severity: "Medium" },
  "Wrong component": { severity: "Medium" },
  "Missing alert semantics": { severity: "Low", include: false, display: false, severityOverride: true, recommendationOverride: "problems.alerts.recommendation.missingAlertSemantics" },
  "Accessibility/code": { severity: "High", include: false },
  "Too many links": { severity: "Medium" },
  "Wrong placement": { severity: "Medium" },
  "Alert overload": { severity: "High" },
  "Low relevance": { severity: "High" },
  "Incorrect hierarchy": { severity: "High" },
  "Nothing actionable": { severity: "Low" },
  "Focus order": { severity: "High" },
  "Content clarity": { severity: "Medium" },
  "Non-text content": { severity: "High" }
};

// src/app/components/compare/compare-problems/design-components/alerts/alert.service.ts
var ALERT_SEVERITY_ALIASES = {
  high: "High",
  critical: "High",
  severe: "High",
  major: "High",
  urgent: "High",
  medium: "Medium",
  med: "Medium",
  moderate: "Medium",
  important: "Medium",
  low: "Low",
  minor: "Low"
};
var AlertService = class _AlertService {
  openRouter = inject(OpenRouterService);
  alertContext = inject(AlertContextService);
  projectState = inject(ProjectStateService);
  translate = inject(TranslateService);
  translationRunIds = /* @__PURE__ */ new Map();
  frenchTranslationStates = signal({}, ...ngDevMode ? [{ debugName: "frenchTranslationStates" }] : (
    /* istanbul ignore next */
    []
  ));
  fallbackSeverities = Object.fromEntries(Object.entries(severity_include_fallback_default).map(([key, value]) => {
    if (typeof value === "string")
      return [key.toLowerCase(), { severity: value }];
    return [
      key.toLowerCase(),
      {
        severity: value.severity ?? "",
        include: value.include,
        display: value.display,
        severityOverride: value.severityOverride,
        recommendationOverride: value.recommendationOverride
      }
    ];
  }));
  analyze(sourceHtml, pagePath, preferredModel, force = false) {
    return __async(this, null, function* () {
      if (!force) {
        const cached = this.getRetainedAnalysis(sourceHtml, pagePath);
        if (cached !== null)
          return cached.issues;
      }
      const translationRunId = (this.translationRunIds.get(pagePath) ?? 0) + 1;
      this.translationRunIds.set(pagePath, translationRunId);
      this.setFrenchTranslationStatus(pagePath, translationRunId, "idle");
      this.clearTranslations(pagePath);
      const payload = this.alertContext.buildCompactAlertsIssuesPayload(sourceHtml);
      const alerts = payload["alerts"];
      if (!Array.isArray(alerts) || alerts.length === 0) {
        this.saveAnalysis(sourceHtml, pagePath, [], preferredModel);
        yield this.persistProject();
        this.setFrenchTranslationStatus(pagePath, translationRunId, "complete");
        return [];
      }
      const responseText = yield this.openRouter.getTextFromAI(ProblemPrompts[ProblemsPromptKey.AlertsProblems], JSON.stringify(payload), preferredModel, 0);
      const parsedIssues = this.parseIssues(responseText);
      const visibleIssues = this.suppressDeferredIssues(parsedIssues);
      const contextValidatedIssues = this.suppressStructurallyInvalidHierarchyIssues(visibleIssues, payload);
      const clusterValidatedIssues = this.suppressDuplicateAlertOverloadIssues(contextValidatedIssues, payload);
      const validatedIssues = this.validateAlertIssuesAgainstHtml(clusterValidatedIssues, sourceHtml);
      const issues = this.addNoIssuePlaceholders(validatedIssues, alerts.length);
      const report = this.saveAnalysis(sourceHtml, pagePath, issues, preferredModel);
      yield this.persistProject();
      this.requestFrenchTranslation(pagePath, report, translationRunId);
      return this.cloneIssues(report.issues);
    });
  }
  getRetainedAnalysis(sourceHtml, pagePath) {
    const report = this.projectState.getAlertIssuesReport(pagePath);
    if (!report)
      return null;
    return __spreadProps(__spreadValues({}, report), {
      issues: this.cloneIssues(report.issues),
      isCurrent: report.analyzedHtmlHash === hashString(sourceHtml)
    });
  }
  getSelectedIssues(sourceHtml, pagePath) {
    return (this.getRetainedAnalysis(sourceHtml, pagePath)?.issues ?? []).filter((issue) => issue.include && !isNoAlertIssue(issue));
  }
  getFrenchTranslationStatus(pagePath) {
    return this.frenchTranslationStates()[pagePath]?.status ?? "idle";
  }
  clearAnalysis(pagePath) {
    return __async(this, null, function* () {
      const translationRunId = (this.translationRunIds.get(pagePath) ?? 0) + 1;
      this.translationRunIds.set(pagePath, translationRunId);
      this.setFrenchTranslationStatus(pagePath, translationRunId, "idle");
      if (!this.projectState.clearIssueReport(pagePath, "alerts"))
        return;
      if (!(yield this.projectState.saveProject()))
        throw new Error(this.translate.instant("problems.alerts.clearError"));
    });
  }
  hasCompleteFrenchTranslation(report) {
    const reportableIssues = report.issues.filter((issue) => !isNoAlertIssue(issue));
    if (!reportableIssues.length)
      return true;
    const translations = new Map((report.translations?.fr?.issues ?? []).map((translation) => [translation.translationId, translation]));
    return reportableIssues.every((issue) => {
      if (!issue.translationId)
        return false;
      const translation = translations.get(issue.translationId);
      return !!translation?.description.trim() && !!translation.recommendation.trim();
    });
  }
  updateIssues(pagePath, issues) {
    const report = this.projectState.getAlertIssuesReport(pagePath);
    if (!report)
      return;
    const incomingByTranslationId = new Map(issues.filter((issue) => issue.translationId).map((issue) => [issue.translationId, issue]));
    const incomingByIdentity = /* @__PURE__ */ new Map();
    for (const issue of issues) {
      const identity = this.getIssueIdentity(issue);
      incomingByIdentity.set(identity, [...incomingByIdentity.get(identity) ?? [], issue]);
    }
    const updatedIssues = report.issues.map((issue) => {
      const byId = issue.translationId ? incomingByTranslationId.get(issue.translationId) : void 0;
      const identityMatches = incomingByIdentity.get(this.getIssueIdentity(issue)) ?? [];
      const incoming = byId ?? identityMatches.shift();
      return incoming ? __spreadProps(__spreadValues({}, issue), { include: isNoAlertIssue(issue) ? false : incoming.include }) : issue;
    });
    this.projectState.setAlertIssuesReport(pagePath, __spreadProps(__spreadValues({}, report), {
      issues: this.cloneIssues(updatedIssues)
    }));
  }
  getIssuesForDisplay(report, language) {
    const issues = this.cloneIssues(report.issues);
    if (!(language ?? "en").toLowerCase().startsWith("fr")) {
      return issues.map((issue) => __spreadProps(__spreadValues({}, issue), {
        recommendation: this.lookupRecommendationOverride(issue.category, "en") ?? issue.recommendation
      }));
    }
    const translations = new Map((report.translations?.fr?.issues ?? []).map((translation) => [translation.translationId, translation]));
    return issues.map((issue) => {
      if (isNoAlertIssue(issue)) {
        return __spreadProps(__spreadValues({}, issue), {
          description: this.translate.instant("problems.alerts.noIssueDescription", { index: issue.alertIndex ?? "" }, "fr"),
          recommendation: this.translate.instant("problems.alerts.noChangesRequired", void 0, "fr")
        });
      }
      const translation = issue.translationId ? translations.get(issue.translationId) : void 0;
      return __spreadProps(__spreadValues({}, issue), {
        description: translation?.description ?? issue.description,
        recommendation: this.lookupRecommendationOverride(issue.category, "fr") ?? translation?.recommendation ?? issue.recommendation
      });
    });
  }
  normalizeAlertIssues(issues) {
    return issues.map((issue) => {
      const category = this.cleanString(issue.category);
      const noIssues = category.toLowerCase() === "no issues";
      return __spreadProps(__spreadValues({}, issue), {
        alertIndex: Number.isFinite(Number(issue.alertIndex)) ? Number(issue.alertIndex) : void 0,
        category,
        description: this.cleanString(issue.description),
        recommendation: this.cleanString(issue.recommendation),
        severity: noIssues ? "N/A" : this.normalizeSeverity(issue.severity, category),
        include: noIssues ? false : typeof issue.include === "boolean" ? issue.include : this.getDefaultInclude(category)
      });
    });
  }
  parseIssuesFromText(text) {
    return this.parseIssues(text);
  }
  parseIssues(text) {
    const parsed = this.looseJsonParse(this.stripCodeFences(text));
    const root = parsed && typeof parsed === "object" ? parsed : null;
    const rawIssues = Array.isArray(root?.["issues"]) ? root["issues"] : Array.isArray(root) ? root : [];
    const issues = rawIssues.map((raw) => {
      if (!raw || typeof raw !== "object")
        return null;
      const item = raw;
      const alertIndex = Number.parseInt(String(item["alert_index"] ?? item["alertIndex"] ?? ""), 10);
      const category = this.cleanString(item["issue_category"] ?? item["category"]);
      const description = this.cleanString(item["description"]);
      const recommendation = this.cleanString(item["recommendation"]);
      if (!category || !description || !recommendation)
        return null;
      return {
        alertIndex: Number.isFinite(alertIndex) ? alertIndex : void 0,
        category,
        description,
        recommendation,
        severity: this.normalizeSeverity(item["severity"], category),
        include: this.getDefaultInclude(category)
      };
    }).filter((issue) => issue !== null);
    return this.normalizeAlertIssues(issues);
  }
  validateAlertIssuesAgainstHtml(issues, sourceHtml) {
    if (!issues.length || !sourceHtml)
      return issues;
    const doc = new DOMParser().parseFromString(sourceHtml, "text/html");
    const alerts = getReportableAlerts(doc.body, { interactiveResultLeadIns: this.getInteractiveResultLeadIns() });
    if (!alerts.length)
      return [];
    return issues.filter((issue) => {
      if (!this.claimsTargetBlankWithoutRel(issue))
        return true;
      const alertIndex = issue.alertIndex;
      if (!alertIndex || !Number.isInteger(alertIndex))
        return true;
      const alert = alerts[alertIndex - 1];
      if (!alert)
        return true;
      const claimIsTrue = Array.from(alert.querySelectorAll("a[target]")).some((anchor) => {
        const target = (anchor.getAttribute("target") || "").trim().toLowerCase();
        return target === "_blank" && !(anchor.getAttribute("rel") || "").trim();
      });
      if (claimIsTrue)
        return true;
      return false;
    });
  }
  suppressStructurallyInvalidHierarchyIssues(issues, payload) {
    const signals = Array.isArray(payload["alertSignals"]) ? payload["alertSignals"] : [];
    const signalsByAlertIndex = /* @__PURE__ */ new Map();
    for (const signal2 of signals) {
      const record = this.asRecord(signal2);
      const alertIndex = Number(record?.["alert_index"]);
      if (record && Number.isInteger(alertIndex))
        signalsByAlertIndex.set(alertIndex, record);
    }
    const suppressedAlertIndexes = [];
    const validatedIssues = issues.filter((issue) => {
      if (this.cleanString(issue.category).toLowerCase() !== "incorrect hierarchy")
        return true;
      const alertIndex = Number(issue.alertIndex);
      if (!Number.isInteger(alertIndex))
        return true;
      const signal2 = signalsByAlertIndex.get(alertIndex);
      if (!signal2)
        return true;
      const expectedHeadingTag = this.cleanString(signal2["expected_heading_tag"]).toLowerCase();
      const headingTag = this.cleanString(signal2["heading_tag"]).toLowerCase();
      const hasValidSemanticHierarchy = !!expectedHeadingTag && signal2["heading_hierarchy_valid"] === true && this.cleanString(signal2["heading_source"]).toLowerCase() === "semantic" && headingTag === expectedHeadingTag;
      if (!hasValidSemanticHierarchy)
        return true;
      suppressedAlertIndexes.push(alertIndex);
      return false;
    });
    if (suppressedAlertIndexes.length) {
      console.info("[Alert analysis] Suppressed structurally invalid hierarchy findings.", {
        count: suppressedAlertIndexes.length,
        alertIndexes: suppressedAlertIndexes
      });
    }
    return validatedIssues;
  }
  suppressDuplicateAlertOverloadIssues(issues, payload) {
    const signals = Array.isArray(payload["alertSignals"]) ? payload["alertSignals"] : [];
    const signalsByAlertIndex = /* @__PURE__ */ new Map();
    for (const signal2 of signals) {
      const record = this.asRecord(signal2);
      const alertIndex = Number(record?.["alert_index"]);
      if (record && Number.isInteger(alertIndex))
        signalsByAlertIndex.set(alertIndex, record);
    }
    const clusterStartByAlertIndex = /* @__PURE__ */ new Map();
    for (const alertIndex of signalsByAlertIndex.keys()) {
      let clusterStart = alertIndex;
      while (clusterStart > 1 && signalsByAlertIndex.get(clusterStart)?.["previous_sibling_is_alert"] === true) {
        clusterStart -= 1;
      }
      clusterStartByAlertIndex.set(alertIndex, clusterStart);
    }
    const lowestIssueIndexByCluster = /* @__PURE__ */ new Map();
    for (const issue of issues) {
      if (this.cleanString(issue.category).toLowerCase() !== "alert overload")
        continue;
      const alertIndex = Number(issue.alertIndex);
      if (!Number.isInteger(alertIndex))
        continue;
      const clusterStart = clusterStartByAlertIndex.get(alertIndex);
      if (clusterStart === void 0)
        continue;
      const lowestIssueIndex = lowestIssueIndexByCluster.get(clusterStart);
      if (lowestIssueIndex === void 0 || alertIndex < lowestIssueIndex) {
        lowestIssueIndexByCluster.set(clusterStart, alertIndex);
      }
    }
    const retainedClusters = /* @__PURE__ */ new Set();
    const suppressedAlertIndexes = [];
    const validatedIssues = issues.filter((issue) => {
      if (this.cleanString(issue.category).toLowerCase() !== "alert overload")
        return true;
      const alertIndex = Number(issue.alertIndex);
      if (!Number.isInteger(alertIndex))
        return true;
      const clusterStart = clusterStartByAlertIndex.get(alertIndex);
      if (clusterStart === void 0)
        return true;
      if (lowestIssueIndexByCluster.get(clusterStart) !== alertIndex) {
        suppressedAlertIndexes.push(alertIndex);
        return false;
      }
      if (!retainedClusters.has(clusterStart)) {
        retainedClusters.add(clusterStart);
        return true;
      }
      suppressedAlertIndexes.push(alertIndex);
      return false;
    });
    if (suppressedAlertIndexes.length) {
      console.info("[Alert analysis] Suppressed duplicate alert overload findings.", {
        count: suppressedAlertIndexes.length,
        alertIndexes: suppressedAlertIndexes
      });
    }
    return validatedIssues;
  }
  asRecord(value) {
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  }
  addNoIssuePlaceholders(issues, alertCount) {
    const realIssues = issues.filter((issue) => !isNoAlertIssue(issue));
    const alertIndexesWithIssues = new Set(realIssues.map((issue) => issue.alertIndex).filter((alertIndex) => Number.isInteger(alertIndex)));
    for (let alertIndex = 1; alertIndex <= alertCount; alertIndex += 1) {
      if (alertIndexesWithIssues.has(alertIndex))
        continue;
      realIssues.push({
        alertIndex,
        category: "No issues",
        severity: "N/A",
        description: `Alert ${alertIndex}: No issues found for this alert.`,
        recommendation: "No changes required.",
        include: false
      });
    }
    return realIssues;
  }
  suppressDeferredIssues(issues) {
    const visibleIssues = [];
    const suppressedIssues = [];
    for (const issue of issues) {
      const display = this.fallbackSeverities[this.cleanString(issue.category).toLowerCase()]?.display;
      (display === false ? suppressedIssues : visibleIssues).push(issue);
    }
    if (suppressedIssues.length) {
      console.info("[Alert analysis] Suppressed deferred issues.", {
        count: suppressedIssues.length,
        categories: [...new Set(suppressedIssues.map((issue) => issue.category))],
        alertIndexes: suppressedIssues.map((issue) => issue.alertIndex).filter((alertIndex) => Number.isInteger(alertIndex))
      });
    }
    return visibleIssues;
  }
  claimsTargetBlankWithoutRel(issue) {
    if (issue.category.trim().toLowerCase() !== "accessibility/code")
      return false;
    const claim = `${issue.description} ${issue.recommendation}`;
    return /target\s*=\s*["']?_blank["']?/i.test(claim) && (/(?:no|without|missing|lacks?)\s+(?:an?\s+)?rel\b/i.test(claim) || /\badd\s+rel\b/i.test(claim));
  }
  normalizeSeverity(value, category) {
    const fallback = this.fallbackSeverities[this.cleanString(category).toLowerCase()];
    if (fallback?.severityOverride && fallback.severity)
      return this.normalizeSeverity(fallback.severity);
    const raw = this.cleanString(value).toLowerCase();
    if (!raw)
      return this.lookupFallbackSeverity(category) ?? "Unknown";
    return ALERT_SEVERITY_ALIASES[raw] ?? this.lookupFallbackSeverity(category) ?? "Unknown";
  }
  lookupFallbackSeverity(category) {
    const severity = this.fallbackSeverities[this.cleanString(category).toLowerCase()]?.severity;
    return severity ? this.normalizeSeverity(severity) : null;
  }
  lookupFallbackInclude(category) {
    const include = this.fallbackSeverities[this.cleanString(category).toLowerCase()]?.include;
    return typeof include === "boolean" ? include : null;
  }
  getDefaultInclude(category) {
    return this.lookupFallbackInclude(category) ?? true;
  }
  lookupRecommendationOverride(category, language) {
    const key = this.fallbackSeverities[this.cleanString(category).toLowerCase()]?.recommendationOverride;
    return key ? this.cleanString(this.translate.instant(key, void 0, language)) || null : null;
  }
  getInteractiveResultLeadIns() {
    return coerceInteractiveResultLeadIns(this.translate.instant("problems.alerts.interactiveResultLeadIns"));
  }
  clearTranslations(pagePath) {
    const report = this.projectState.getAlertIssuesReport(pagePath);
    if (!report?.translations)
      return;
    const updated = __spreadValues({}, report);
    delete updated.translations;
    this.projectState.setAlertIssuesReport(pagePath, updated);
  }
  requestFrenchTranslation(pagePath, report, translationRunId) {
    const items = report.issues.filter((issue) => !isNoAlertIssue(issue) && !!issue.translationId).map((issue) => ({
      translation_id: issue.translationId,
      description: issue.description,
      recommendation: issue.recommendation
    }));
    if (!items.length) {
      this.setFrenchTranslationStatus(pagePath, translationRunId, "complete");
      return;
    }
    this.setFrenchTranslationStatus(pagePath, translationRunId, "pending");
    void this.translateFrenchIssues(pagePath, report, items, translationRunId).catch((error) => {
      console.warn("Unable to translate alert issues into French.", error);
      this.setFrenchTranslationStatus(pagePath, translationRunId, "failed");
    });
  }
  translateFrenchIssues(pagePath, report, items, translationRunId) {
    return __async(this, null, function* () {
      console.log("[Alert translation] Requesting", {
        preferredModel: AI_ALERT_TRANSLATION_MODEL,
        itemCount: items.length
      });
      const response = yield this.openRouter.sendToAI(ToolsPrompts[ToolsPromptKey.TranslateIssueDetails], JSON.stringify({ target_language: "fr-CA", items }), AI_ALERT_TRANSLATION_MODEL, 0);
      const responseText = response.choices?.[0]?.message?.content ?? "";
      const translatedIssues = this.parseFrenchTranslations(responseText, items);
      if (translatedIssues.length !== items.length) {
        console.warn("Unable to translate all alert issue details into French. The English report remains available.");
        this.setFrenchTranslationStatus(pagePath, translationRunId, "failed");
        return;
      }
      if (this.translationRunIds.get(pagePath) !== translationRunId) {
        return;
      }
      const current = this.projectState.getAlertIssuesReport(pagePath);
      if (current?.analyzedAt !== report.analyzedAt || current?.analyzedHtmlHash !== report.analyzedHtmlHash) {
        this.setFrenchTranslationStatus(pagePath, translationRunId, "failed");
        return;
      }
      this.projectState.setAlertIssuesReport(pagePath, __spreadProps(__spreadValues({}, current), {
        translations: __spreadProps(__spreadValues({}, current.translations), {
          fr: {
            translatedAt: (/* @__PURE__ */ new Date()).toISOString(),
            model: response.model ?? AI_ALERT_TRANSLATION_MODEL,
            issues: translatedIssues
          }
        })
      }));
      yield this.persistProject();
      this.setFrenchTranslationStatus(pagePath, translationRunId, "complete");
      console.log("[Alert translation] Completed", {
        requestedModel: AI_ALERT_TRANSLATION_MODEL,
        respondingModel: response.model ?? "unknown",
        translatedItemCount: translatedIssues.length
      });
    });
  }
  parseFrenchTranslations(responseText, expectedItems) {
    const parsed = this.looseJsonParse(this.stripCodeFences(responseText));
    const root = parsed && typeof parsed === "object" ? parsed : null;
    const rawItems = Array.isArray(root?.["items"]) ? root["items"] : [];
    const expectedById = new Map(expectedItems.map((item) => [item.translation_id, item]));
    const seen = /* @__PURE__ */ new Set();
    const translations = [];
    for (const raw of rawItems) {
      if (!raw || typeof raw !== "object")
        continue;
      const item = raw;
      const translationId = String(item["translation_id"] ?? "").trim();
      const expected = expectedById.get(translationId);
      if (!expected || seen.has(translationId))
        continue;
      const description = this.cleanString(item["description"]);
      const recommendation = this.cleanString(item["recommendation"]);
      if (!description || !recommendation)
        continue;
      if (!this.preservesProtectedTokens(expected.description, description) || !this.preservesProtectedTokens(expected.recommendation, recommendation))
        continue;
      seen.add(translationId);
      translations.push({ translationId, description, recommendation });
    }
    return translations;
  }
  setFrenchTranslationStatus(pagePath, runId, status) {
    if (this.translationRunIds.get(pagePath) !== runId)
      return;
    this.frenchTranslationStates.update((states) => __spreadProps(__spreadValues({}, states), { [pagePath]: { runId, status } }));
  }
  preservesProtectedTokens(source, translation) {
    const protectedTokens = source.match(/<\/?[^>]+>|https?:\/\/[^\s"'<>]+|\{\{[^}]+\}\}|`[^`]+`|\b(?:alert|aria|wb)-[a-z0-9_-]+\b/gi) ?? [];
    return protectedTokens.every((token) => translation.includes(token));
  }
  getIssueIdentity(issue) {
    return `${issue.alertIndex ?? ""}\0${this.cleanString(issue.category).toLowerCase()}`;
  }
  stripCodeFences(value) {
    return value.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
  }
  looseJsonParse(value) {
    try {
      return JSON.parse(value);
    } catch (e) {
      const objectMatch = value.match(/\{[\s\S]*\}/);
      if (!objectMatch)
        return null;
      try {
        return JSON.parse(objectMatch[0]);
      } catch (e2) {
        return null;
      }
    }
  }
  cleanString(value) {
    return typeof value === "string" ? value.trim() : "";
  }
  saveAnalysis(sourceHtml, pagePath, issues, model2) {
    const report = {
      analyzedHtmlHash: hashString(sourceHtml),
      analyzedAt: (/* @__PURE__ */ new Date()).toISOString(),
      model: model2,
      issues: this.normalizeAlertIssues(issues).map((issue, index) => __spreadProps(__spreadValues({}, issue), { translationId: String(index + 1) }))
    };
    const saved = this.projectState.setAlertIssuesReport(pagePath, report);
    if (!saved)
      throw new Error(this.translate.instant("problems.alerts.analysisError"));
    return report;
  }
  persistProject() {
    return __async(this, null, function* () {
      if (!(yield this.projectState.saveProject())) {
        throw new Error(this.translate.instant("problems.alerts.saveError"));
      }
    });
  }
  cloneIssues(issues) {
    return issues.map((issue) => __spreadValues({}, issue));
  }
  static \u0275fac = function AlertService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AlertService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AlertService, factory: _AlertService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AlertService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/components/compare/compare-problems/design-components/alerts/alerts.component.ts
var _c02 = (a0) => ({ count: a0 });
function AlertsComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "problems.alerts.noPage"));
  }
}
function AlertsComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "problems.alerts.noAlerts"));
  }
}
function AlertsComponent_Conditional_2_Conditional_3_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th", 12);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "th", 13);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 14);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th", 14);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 5, "problems.alerts.include"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 7, "problems.alerts.severity"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 9, "problems.alerts.category"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 11, "problems.alerts.issueDescription"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 13, "problems.alerts.recommendation"));
  }
}
function AlertsComponent_Conditional_2_Conditional_3_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 12)(2, "p-checkbox", 15);
    \u0275\u0275twoWayListener("ngModelChange", function AlertsComponent_Conditional_2_Conditional_3_ng_template_2_Template_p_checkbox_ngModelChange_2_listener($event) {
      const issue_r3 = \u0275\u0275restoreView(_r2).$implicit;
      \u0275\u0275twoWayBindingSet(issue_r3.include, $event) || (issue_r3.include = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("onChange", function AlertsComponent_Conditional_2_Conditional_3_ng_template_2_Template_p_checkbox_onChange_2_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onIncludeToggle());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "td", 13)(4, "span", 16);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 14);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 14);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const issue_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", issue_r3.include);
    \u0275\u0275property("binary", true)("disabled", ctx_r3.isNoIssueRow(issue_r3) || ctx_r3.loading());
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r3.severityClass(issue_r3.severity));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 8, ctx_r3.severityI18nKey(issue_r3.severity)));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 10, ctx_r3.categoryI18nKey(issue_r3.category)));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(issue_r3.description);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(issue_r3.recommendation);
  }
}
function AlertsComponent_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-table", 2);
    \u0275\u0275template(1, AlertsComponent_Conditional_2_Conditional_3_ng_template_1_Template, 16, 15, "ng-template", 10)(2, AlertsComponent_Conditional_2_Conditional_3_ng_template_2_Template, 14, 12, "ng-template", 11);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", ctx_r3.issues());
  }
}
function AlertsComponent_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 3);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "problems.alerts.noIssues"));
  }
}
function AlertsComponent_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 4);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("text", ctx_r3.error());
  }
}
function AlertsComponent_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 5);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "problems.alerts.translationUnavailable"));
  }
}
function AlertsComponent_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "p-progressspinner");
    \u0275\u0275elementEnd();
  }
}
function AlertsComponent_Conditional_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-button", 17);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function AlertsComponent_Conditional_2_Conditional_9_Template_p_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.clearResults());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r3.analysisLoading() || ctx_r3.clearingResults())("label", \u0275\u0275pipeBind1(1, 2, "problems.clearResults"));
  }
}
function AlertsComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 1);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, AlertsComponent_Conditional_2_Conditional_3_Template, 3, 1, "p-table", 2)(4, AlertsComponent_Conditional_2_Conditional_4_Template, 2, 3, "p-message", 3);
    \u0275\u0275conditionalCreate(5, AlertsComponent_Conditional_2_Conditional_5_Template, 1, 1, "p-message", 4);
    \u0275\u0275conditionalCreate(6, AlertsComponent_Conditional_2_Conditional_6_Template, 2, 3, "p-message", 5);
    \u0275\u0275conditionalCreate(7, AlertsComponent_Conditional_2_Conditional_7_Template, 2, 0, "div", 6);
    \u0275\u0275elementStart(8, "div", 7);
    \u0275\u0275conditionalCreate(9, AlertsComponent_Conditional_2_Conditional_9_Template, 2, 4, "p-button", 8);
    \u0275\u0275elementStart(10, "p-button", 9);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275listener("click", function AlertsComponent_Conditional_2_Template_p_button_click_10_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.analyze());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 9, "problems.alerts.found", \u0275\u0275pureFunction1(14, _c02, ctx_r3.alertCount())));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.issues().length ? 3 : ctx_r3.hasAnalysis() && !ctx_r3.hasHiddenFrenchIssues() ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.error() ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.translationUnavailable() ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.loading() ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.hasAnalysis() ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.analysisLoading() || ctx_r3.clearingResults())("label", \u0275\u0275pipeBind1(11, 12, ctx_r3.hasAnalysis() ? "problems.alerts.reanalyze" : "problems.alerts.analyze"))("severity", ctx_r3.reanalysisRecommended() ? "primary" : "secondary");
  }
}
var AlertsComponent = class _AlertsComponent {
  alertService = inject(AlertService);
  translate = inject(TranslateService);
  sourceHtml = input("", ...ngDevMode ? [{ debugName: "sourceHtml" }] : (
    /* istanbul ignore next */
    []
  ));
  pagePath = input.required(...ngDevMode ? [{ debugName: "pagePath" }] : (
    /* istanbul ignore next */
    []
  ));
  preferredModel = input(...ngDevMode ? [void 0, { debugName: "preferredModel" }] : (
    /* istanbul ignore next */
    []
  ));
  selectAll = input(true, ...ngDevMode ? [{ debugName: "selectAll" }] : (
    /* istanbul ignore next */
    []
  ));
  analysisTrigger = input(0, ...ngDevMode ? [{ debugName: "analysisTrigger" }] : (
    /* istanbul ignore next */
    []
  ));
  stateChange = output();
  resultsCleared = output();
  issues = signal([], ...ngDevMode ? [{ debugName: "issues" }] : (
    /* istanbul ignore next */
    []
  ));
  analysisLoading = signal(false, ...ngDevMode ? [{ debugName: "analysisLoading" }] : (
    /* istanbul ignore next */
    []
  ));
  clearingResults = signal(false, ...ngDevMode ? [{ debugName: "clearingResults" }] : (
    /* istanbul ignore next */
    []
  ));
  error = signal(null, ...ngDevMode ? [{ debugName: "error" }] : (
    /* istanbul ignore next */
    []
  ));
  analyzedHtmlHash = signal("", ...ngDevMode ? [{ debugName: "analyzedHtmlHash" }] : (
    /* istanbul ignore next */
    []
  ));
  analysisCurrent = signal(false, ...ngDevMode ? [{ debugName: "analysisCurrent" }] : (
    /* istanbul ignore next */
    []
  ));
  canonicalReportableIssueCount = signal(0, ...ngDevMode ? [{ debugName: "canonicalReportableIssueCount" }] : (
    /* istanbul ignore next */
    []
  ));
  frenchReportComplete = signal(false, ...ngDevMode ? [{ debugName: "frenchReportComplete" }] : (
    /* istanbul ignore next */
    []
  ));
  lastFrenchIssues = signal([], ...ngDevMode ? [{ debugName: "lastFrenchIssues" }] : (
    /* istanbul ignore next */
    []
  ));
  lastFrenchPagePath = "";
  handledAnalysisTrigger = 0;
  selectAllInitialized = false;
  isFrench = computed(() => (this.translate.currentLang() ?? "en").toLowerCase().startsWith("fr"), ...ngDevMode ? [{ debugName: "isFrench" }] : (
    /* istanbul ignore next */
    []
  ));
  translationStatus = computed(() => this.alertService.getFrenchTranslationStatus(this.pagePath()), ...ngDevMode ? [{ debugName: "translationStatus" }] : (
    /* istanbul ignore next */
    []
  ));
  waitingForFrench = computed(() => this.isFrench() && this.translationStatus() === "pending", ...ngDevMode ? [{ debugName: "waitingForFrench" }] : (
    /* istanbul ignore next */
    []
  ));
  translationUnavailable = computed(() => this.isFrench() && this.canonicalReportableIssueCount() > 0 && !this.frenchReportComplete() && !this.analysisLoading() && (this.translationStatus() === "idle" || this.translationStatus() === "failed"), ...ngDevMode ? [{ debugName: "translationUnavailable" }] : (
    /* istanbul ignore next */
    []
  ));
  loading = computed(() => this.analysisLoading() || this.waitingForFrench(), ...ngDevMode ? [{ debugName: "loading" }] : (
    /* istanbul ignore next */
    []
  ));
  hasHiddenFrenchIssues = computed(() => this.isFrench() && this.canonicalReportableIssueCount() > 0 && this.issues().length === 0, ...ngDevMode ? [{ debugName: "hasHiddenFrenchIssues" }] : (
    /* istanbul ignore next */
    []
  ));
  alertCount = computed(() => {
    const html = this.sourceHtml();
    if (!html)
      return 0;
    return getReportableAlertsFromHtml(html, {
      interactiveResultLeadIns: coerceInteractiveResultLeadIns(this.translate.instant("problems.alerts.interactiveResultLeadIns"))
    }).length;
  }, ...ngDevMode ? [{ debugName: "alertCount" }] : (
    /* istanbul ignore next */
    []
  ));
  hasAnalysis = computed(() => !!this.analyzedHtmlHash(), ...ngDevMode ? [{ debugName: "hasAnalysis" }] : (
    /* istanbul ignore next */
    []
  ));
  reanalysisRecommended = computed(() => !this.hasAnalysis() || !this.analysisCurrent(), ...ngDevMode ? [{ debugName: "reanalysisRecommended" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    effect(() => {
      const html = this.sourceHtml();
      const pagePath = this.pagePath();
      const analysisTrigger = this.analysisTrigger();
      const currentLanguage = this.translate.currentLang();
      const cached = html && pagePath ? this.alertService.getRetainedAnalysis(html, pagePath) : null;
      if (this.lastFrenchPagePath !== pagePath) {
        this.lastFrenchPagePath = pagePath;
        this.lastFrenchIssues.set([]);
      }
      this.canonicalReportableIssueCount.set(cached?.issues.filter((issue) => !isNoAlertIssue(issue)).length ?? 0);
      const hasCompleteFrenchReport = !!cached && this.alertService.hasCompleteFrenchTranslation(cached);
      this.frenchReportComplete.set(hasCompleteFrenchReport);
      const completeFrenchIssues = cached && hasCompleteFrenchReport ? this.sortIssues(this.alertService.getIssuesForDisplay(cached, "fr")) : null;
      if (completeFrenchIssues)
        this.lastFrenchIssues.set(completeFrenchIssues);
      this.issues.set(this.isFrench() ? completeFrenchIssues ?? this.lastFrenchIssues() : cached ? this.sortIssues(this.alertService.getIssuesForDisplay(cached, currentLanguage)) : []);
      this.analyzedHtmlHash.set(cached?.analyzedHtmlHash ?? "");
      this.analysisCurrent.set(cached?.isCurrent ?? false);
      this.error.set(null);
      untracked(() => this.emitState());
      if (analysisTrigger > this.handledAnalysisTrigger) {
        this.handledAnalysisTrigger = analysisTrigger;
        if (html && cached === null && this.alertCount() > 0)
          untracked(() => void this.analyze());
      }
    });
    effect(() => {
      const selectAll = this.selectAll();
      if (!this.selectAllInitialized) {
        this.selectAllInitialized = true;
        return;
      }
      untracked(() => this.applySelectAll(selectAll));
    });
    effect(() => {
      this.loading();
      untracked(() => this.emitState());
    });
  }
  analyze() {
    return __async(this, null, function* () {
      const requestHtml = this.sourceHtml();
      const requestPagePath = this.pagePath();
      if (!requestHtml || !this.alertCount() || this.analysisLoading())
        return;
      this.analysisLoading.set(true);
      this.error.set(null);
      this.emitState();
      try {
        yield this.alertService.analyze(requestHtml, requestPagePath, this.preferredModel(), true);
        if (this.sourceHtml() !== requestHtml || this.pagePath() !== requestPagePath)
          return;
        const report = this.alertService.getRetainedAnalysis(requestHtml, requestPagePath);
        this.analyzedHtmlHash.set(report?.analyzedHtmlHash ?? "");
        this.analysisCurrent.set(report?.isCurrent ?? false);
        this.emitState();
      } catch (error) {
        this.error.set(error instanceof Error ? error.message : this.translate.instant("problems.alerts.analysisError"));
        this.emitState();
      } finally {
        this.analysisLoading.set(false);
        this.emitState();
      }
    });
  }
  clearResults() {
    return __async(this, null, function* () {
      if (!this.hasAnalysis() || this.analysisLoading() || this.clearingResults())
        return;
      const pagePath = this.pagePath();
      this.resultsCleared.emit();
      this.clearingResults.set(true);
      this.error.set(null);
      try {
        yield this.alertService.clearAnalysis(pagePath);
        if (this.pagePath() !== pagePath)
          return;
        this.issues.set([]);
        this.analyzedHtmlHash.set("");
        this.analysisCurrent.set(false);
        this.canonicalReportableIssueCount.set(0);
        this.frenchReportComplete.set(false);
        this.lastFrenchIssues.set([]);
      } catch (error) {
        this.error.set(error instanceof Error ? error.message : this.translate.instant("problems.alerts.clearError"));
      } finally {
        this.clearingResults.set(false);
        this.emitState();
      }
    });
  }
  onIncludeToggle() {
    const sorted = this.sortIssues(this.issues());
    this.issues.set(sorted);
    this.alertService.updateIssues(this.pagePath(), sorted);
    this.emitState();
  }
  isNoIssueRow(issue) {
    return isNoAlertIssue(issue);
  }
  severityClass(severity) {
    const normalized = severity.toLowerCase();
    if (normalized === "low")
      return "chip-minor";
    if (normalized === "medium")
      return "chip-med";
    if (normalized === "high")
      return "chip-severe";
    return "chip-unk";
  }
  categoryI18nKey(category) {
    return getAlertCategoryI18nKey(category);
  }
  severityI18nKey(severity) {
    return getAlertSeverityI18nKey(severity);
  }
  sortIssues(issues) {
    return [...issues].sort((left, right) => {
      const severityDifference = (ALERT_SEVERITY_RANK[right.severity.toLowerCase()] ?? -1) - (ALERT_SEVERITY_RANK[left.severity.toLowerCase()] ?? -1);
      if (severityDifference)
        return severityDifference;
      if ((left.alertIndex ?? 0) !== (right.alertIndex ?? 0))
        return (left.alertIndex ?? 0) - (right.alertIndex ?? 0);
      return left.category.localeCompare(right.category, void 0, { sensitivity: "base" });
    });
  }
  applySelectAll(selectAll) {
    if (!this.issues().length)
      return;
    const updated = this.issues().map((issue) => __spreadProps(__spreadValues({}, issue), {
      include: isNoAlertIssue(issue) ? false : selectAll
    }));
    this.issues.set(updated);
    if (this.analyzedHtmlHash())
      this.alertService.updateIssues(this.pagePath(), updated);
    this.emitState();
  }
  emitState() {
    const issues = this.issues();
    this.stateChange.emit({
      categories: computeAlertCategories(issues),
      maxSeverity: computeAlertMaxSeverity(issues),
      loading: this.loading(),
      error: this.error() !== null,
      hasAnalysis: this.hasAnalysis()
    });
  }
  static \u0275fac = function AlertsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AlertsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AlertsComponent, selectors: [["aida-alerts"]], inputs: { sourceHtml: [1, "sourceHtml"], pagePath: [1, "pagePath"], preferredModel: [1, "preferredModel"], selectAll: [1, "selectAll"], analysisTrigger: [1, "analysisTrigger"] }, outputs: { stateChange: "stateChange", resultsCleared: "resultsCleared" }, decls: 3, vars: 1, consts: [["severity", "info", 3, "text"], [1, "mt-0"], ["styleClass", "p-datatable-sm alert-table", 3, "value"], ["severity", "success", 3, "text"], ["severity", "error", 3, "text"], ["severity", "warn", 3, "text"], [1, "flex", "justify-content-center", "mt-3"], [1, "alert-table-actions"], ["icon", "pi pi-trash", "severity", "secondary", 3, "disabled", "label"], ["icon", "pi pi-refresh", 3, "click", "disabled", "label", "severity"], ["pTemplate", "header"], ["pTemplate", "body"], [1, "include-col"], [1, "severity-col"], [1, "wrap-col"], [3, "ngModelChange", "onChange", "ngModel", "binary", "disabled"], [1, "chip", 3, "ngClass"], ["icon", "pi pi-trash", "severity", "secondary", 3, "click", "disabled", "label"]], template: function AlertsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, AlertsComponent_Conditional_0_Template, 2, 3, "p-message", 0)(1, AlertsComponent_Conditional_1_Template, 2, 3, "p-message", 0)(2, AlertsComponent_Conditional_2_Template, 12, 16);
    }
    if (rf & 2) {
      \u0275\u0275conditional(!ctx.sourceHtml() ? 0 : !ctx.alertCount() ? 1 : 2);
    }
  }, dependencies: [CommonModule, NgClass, FormsModule, NgControlStatus, NgModel, ButtonModule, Button, PrimeTemplate, CheckboxModule, Checkbox, MessageModule, Message, ProgressSpinnerModule, ProgressSpinner, TableModule, Table, TranslatePipe], styles: ["\n[_nghost-%COMP%]     .alert-table .p-datatable-tbody > tr > td, \n[_nghost-%COMP%]     .alert-table .p-datatable-thead > tr > th {\n  white-space: normal;\n  overflow-wrap: normal;\n  vertical-align: top;\n}\n[_nghost-%COMP%]     .alert-table .p-datatable-table {\n  width: 100%;\n  table-layout: auto;\n  border: 1px solid var(--p-content-border-color);\n  border-radius: 6px;\n}\n[_nghost-%COMP%]     .alert-table .p-datatable-wrapper {\n  width: 100%;\n  overflow-x: auto;\n}\n.alert-table[_ngcontent-%COMP%]   .wrap-col[_ngcontent-%COMP%] {\n  min-width: 140px;\n}\n.alert-table[_ngcontent-%COMP%]   .severity-col[_ngcontent-%COMP%]   .chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.15rem 0.55rem;\n  border: 1px solid transparent;\n  border-radius: 9999px;\n  font-weight: 500;\n  line-height: 1.1;\n  white-space: nowrap;\n}\n.chip-severe[_ngcontent-%COMP%] {\n  color: #b91c1c;\n  background: #fee2e2;\n  border-color: #fecaca;\n}\n.chip-med[_ngcontent-%COMP%] {\n  color: #9a4a00;\n  background: #fde7c3;\n  border-color: #f9d29b;\n}\n.chip-minor[_ngcontent-%COMP%] {\n  color: #92400e;\n  background: #fef3c7;\n  border-color: #fde68a;\n}\n.chip-unk[_ngcontent-%COMP%] {\n  color: #334155;\n  background: #e5e7eb;\n  border-color: #cbd5e1;\n}\n.alert-table[_ngcontent-%COMP%]   .include-col[_ngcontent-%COMP%] {\n  width: 140px;\n  text-align: center;\n}\n.alert-table-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  justify-content: flex-end;\n  margin-top: 0.75rem;\n}\n/*# sourceMappingURL=alerts.component-HBJNNZNA.css.map */"], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AlertsComponent, [{
    type: Component,
    args: [{ selector: "aida-alerts", imports: [CommonModule, FormsModule, TranslatePipe, ButtonModule, CheckboxModule, MessageModule, ProgressSpinnerModule, TableModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `@if (!sourceHtml()) {
  <p-message [text]="'problems.alerts.noPage' | translate" severity="info" />
} @else if (!alertCount()) {
  <p-message [text]="'problems.alerts.noAlerts' | translate" severity="info" />
} @else {
  <p class="mt-0">{{ 'problems.alerts.found' | translate: { count: alertCount() } }}</p>

  @if (issues().length) {
    <p-table [value]="issues()" styleClass="p-datatable-sm alert-table">
      <ng-template pTemplate="header">
        <tr>
          <th class="include-col">{{ 'problems.alerts.include' | translate }}</th>
          <th class="severity-col">{{ 'problems.alerts.severity' | translate }}</th>
          <th>{{ 'problems.alerts.category' | translate }}</th>
          <th class="wrap-col">{{ 'problems.alerts.issueDescription' | translate }}</th>
          <th class="wrap-col">{{ 'problems.alerts.recommendation' | translate }}</th>
        </tr>
      </ng-template>
      <ng-template let-issue pTemplate="body">
        <tr>
          <td class="include-col">
            <p-checkbox [(ngModel)]="issue.include" [binary]="true" [disabled]="isNoIssueRow(issue) || loading()" (onChange)="onIncludeToggle()" />
          </td>
          <td class="severity-col">
            <span [ngClass]="severityClass(issue.severity)" class="chip">{{ severityI18nKey(issue.severity) | translate }}</span>
          </td>
          <td>{{ categoryI18nKey(issue.category) | translate }}</td>
          <td class="wrap-col">{{ issue.description }}</td>
          <td class="wrap-col">{{ issue.recommendation }}</td>
        </tr>
      </ng-template>
    </p-table>
  } @else if (hasAnalysis() && !hasHiddenFrenchIssues()) {
    <p-message [text]="'problems.alerts.noIssues' | translate" severity="success" />
  }

  @if (error()) {
    <p-message [text]="error()!" severity="error" />
  }
  @if (translationUnavailable()) {
    <p-message [text]="'problems.alerts.translationUnavailable' | translate" severity="warn" />
  }
  @if (loading()) {
    <div class="flex justify-content-center mt-3"><p-progressspinner /></div>
  }

  <div class="alert-table-actions">
    @if (hasAnalysis()) {
      <p-button [disabled]="analysisLoading() || clearingResults()" [label]="'problems.clearResults' | translate" (click)="clearResults()" icon="pi pi-trash" severity="secondary" />
    }
    <p-button
      [disabled]="analysisLoading() || clearingResults()"
      [label]="(hasAnalysis() ? 'problems.alerts.reanalyze' : 'problems.alerts.analyze') | translate"
      [severity]="reanalysisRecommended() ? 'primary' : 'secondary'"
      (click)="analyze()"
      icon="pi pi-refresh"
    />
  </div>
}
`, styles: ["/* src/app/components/compare/compare-problems/design-components/alerts/alerts.component.css */\n:host ::ng-deep .alert-table .p-datatable-tbody > tr > td,\n:host ::ng-deep .alert-table .p-datatable-thead > tr > th {\n  white-space: normal;\n  overflow-wrap: normal;\n  vertical-align: top;\n}\n:host ::ng-deep .alert-table .p-datatable-table {\n  width: 100%;\n  table-layout: auto;\n  border: 1px solid var(--p-content-border-color);\n  border-radius: 6px;\n}\n:host ::ng-deep .alert-table .p-datatable-wrapper {\n  width: 100%;\n  overflow-x: auto;\n}\n.alert-table .wrap-col {\n  min-width: 140px;\n}\n.alert-table .severity-col .chip {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.15rem 0.55rem;\n  border: 1px solid transparent;\n  border-radius: 9999px;\n  font-weight: 500;\n  line-height: 1.1;\n  white-space: nowrap;\n}\n.chip-severe {\n  color: #b91c1c;\n  background: #fee2e2;\n  border-color: #fecaca;\n}\n.chip-med {\n  color: #9a4a00;\n  background: #fde7c3;\n  border-color: #f9d29b;\n}\n.chip-minor {\n  color: #92400e;\n  background: #fef3c7;\n  border-color: #fde68a;\n}\n.chip-unk {\n  color: #334155;\n  background: #e5e7eb;\n  border-color: #cbd5e1;\n}\n.alert-table .include-col {\n  width: 140px;\n  text-align: center;\n}\n.alert-table-actions {\n  display: flex;\n  gap: 0.5rem;\n  justify-content: flex-end;\n  margin-top: 0.75rem;\n}\n/*# sourceMappingURL=alerts.component-HBJNNZNA.css.map */\n"] }]
  }], () => [], { sourceHtml: [{ type: Input, args: [{ isSignal: true, alias: "sourceHtml", required: false }] }], pagePath: [{ type: Input, args: [{ isSignal: true, alias: "pagePath", required: true }] }], preferredModel: [{ type: Input, args: [{ isSignal: true, alias: "preferredModel", required: false }] }], selectAll: [{ type: Input, args: [{ isSignal: true, alias: "selectAll", required: false }] }], analysisTrigger: [{ type: Input, args: [{ isSignal: true, alias: "analysisTrigger", required: false }] }], stateChange: [{ type: Output, args: ["stateChange"] }], resultsCleared: [{ type: Output, args: ["resultsCleared"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AlertsComponent, { className: "AlertsComponent", filePath: "src/app/components/compare/compare-problems/design-components/alerts/alerts.component.ts", lineNumber: 26 });
})();

// src/app/components/compare/compare-problems/design-components/doormats/doormats.component.ts
var _c03 = (a0) => ({ count: a0 });
var _c12 = (a0, a1) => ({ number: a0, title: a1 });
var _c22 = (a0) => ({ number: a0 });
var _c3 = (a0) => ({ sections: a0 });
var _forTrack0 = ($index, $item) => $item.sectionIndex;
var _forTrack1 = ($index, $item) => $item.doormatIndex;
var _forTrack2 = ($index, $item) => $item.metric;
function DoormatsComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "problems.doormats.noPage"));
  }
}
function DoormatsComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "problems.doormats.noneFound"));
  }
}
function DoormatsComponent_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 1);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, "problems.doormats.found", \u0275\u0275pureFunction1(4, _c03, ctx_r1.analysis().summaries.length)));
  }
}
function DoormatsComponent_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "problems.doormats.savedReport"));
  }
}
function DoormatsComponent_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "problems.doormats.reviewPending"));
  }
}
function DoormatsComponent_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 2);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "problems.doormats.staleReport"));
  }
}
function DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_12_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th", 18);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "th", 19);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 5, "problems.doormats.include"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 7, "problems.doormats.severityLabel"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 9, "problems.doormats.problem"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 11, "problems.doormats.evidence"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 13, "problems.doormats.recommendation"));
  }
}
function DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_12_ng_template_2_Conditional_11_For_2_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const metric_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(8);
    \u0275\u0275property("ngClass", ctx_r1.severityClass(metric_r5.severity));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(metric_r5.metric);
  }
}
function DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_12_ng_template_2_Conditional_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(4, DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_12_ng_template_2_Conditional_11_For_2_For_5_Template, 2, 2, "span", 25, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r6 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(3, 1, "problems.doormats.doormatNumber", \u0275\u0275pureFunction1(4, _c22, item_r6.doormatIndex)), ":");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(item_r6.metricParts);
  }
}
function DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_12_ng_template_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 23);
    \u0275\u0275repeaterCreate(1, DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_12_ng_template_2_Conditional_11_For_2_Template, 6, 6, "li", null, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const finding_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(finding_r4.evidenceItems);
  }
}
function DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_12_ng_template_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const finding_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.evidence(finding_r4), " ");
  }
}
function DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_12_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 20)(1, "td", 18)(2, "p-checkbox", 21);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("ngModelChange", function DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_12_ng_template_2_Template_p_checkbox_ngModelChange_2_listener($event) {
      const finding_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.onIncludeToggle(finding_r4, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td", 19)(5, "span", 22);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275conditionalCreate(11, DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_12_ng_template_2_Conditional_11_Template, 3, 0, "ul", 23)(12, DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_12_ng_template_2_Conditional_12_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 24);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const finding_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(2);
    \u0275\u0275property("ariaLabel", \u0275\u0275pipeBind1(3, 9, "problems.doormats.include"))("binary", true)("disabled", finding_r4.severity === "OK" || ctx_r1.displayLoading() || ctx_r1.savingIncludes() || ctx_r1.clearingResults())("ngModel", finding_r4.include);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.severityClass(finding_r4.severity));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 11, ctx_r1.severityI18nKey(finding_r4.severity)));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.issueLabel(finding_r4));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((finding_r4.evidenceItems == null ? null : finding_r4.evidenceItems.length) ? 11 : 12);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.recommendation(finding_r4));
  }
}
function DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-table", 14);
    \u0275\u0275template(1, DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_12_ng_template_1_Template, 16, 15, "ng-template", 16)(2, DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_12_ng_template_2_Template, 15, 13, "ng-template", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("value", section_r7.sectionFindings);
  }
}
function DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "problems.doormats.noSectionIssues"));
  }
}
function DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_18_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th", 18);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "th", 26);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 19);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th");
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 7, "problems.doormats.include"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 9, "problems.doormats.numberLabel"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 11, "problems.doormats.doormatLabel"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 13, "problems.doormats.severityLabel"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 15, "problems.doormats.problem"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 17, "problems.doormats.evidence"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(21, 19, "problems.doormats.recommendation"));
  }
}
function DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_18_ng_template_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", ctx, ")");
  }
}
function DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_18_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 18)(2, "p-checkbox", 21);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("ngModelChange", function DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_18_ng_template_2_Template_p_checkbox_ngModelChange_2_listener($event) {
      const finding_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.onIncludeToggle(finding_r9, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td", 26)(5, "div");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_18_ng_template_2_Conditional_7_Template, 2, 1, "div", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 19)(11, "span", 22);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "td", 24);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_20_0;
    const finding_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(2);
    \u0275\u0275property("ariaLabel", \u0275\u0275pipeBind1(3, 12, "problems.doormats.include"))("binary", true)("disabled", finding_r9.severity === "OK" || ctx_r1.displayLoading() || ctx_r1.savingIncludes() || ctx_r1.clearingResults())("ngModel", finding_r9.include);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.doormatNumber(finding_r9) ?? "\u2014");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_20_0 = ctx_r1.destinationMeta(finding_r9)) ? 7 : -1, tmp_20_0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.location(finding_r9));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.severityClass(finding_r9.severity));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 14, ctx_r1.severityI18nKey(finding_r9.severity)));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.issueLabel(finding_r9));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.evidence(finding_r9));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.recommendation(finding_r9));
  }
}
function DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-table", 14);
    \u0275\u0275template(1, DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_18_ng_template_1_Template, 22, 21, "ng-template", 16)(2, DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_18_ng_template_2_Template, 20, 16, "ng-template", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("value", section_r7.doormatFindings);
  }
}
function DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 15);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "problems.doormats.noDoormatIssues"));
  }
}
function DoormatsComponent_Conditional_2_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 10)(1, "header", 11)(2, "h4");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 12);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 13)(9, "h5");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_12_Template, 3, 1, "p-table", 14)(13, DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_13_Template, 3, 3, "p", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 13)(15, "h5");
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(18, DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_18_Template, 3, 1, "p-table", 14)(19, DoormatsComponent_Conditional_2_Conditional_4_For_2_Conditional_19_Template, 3, 3, "p", 15);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const section_r7 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(4, 6, "problems.doormats.sectionHeading", \u0275\u0275pureFunction2(16, _c12, section_r7.sectionIndex, section_r7.sectionTitle)));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 9, "problems.doormats.sectionCount", \u0275\u0275pureFunction1(19, _c03, section_r7.doormatCount)));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 12, "problems.doormats.sectionIssuesHeading"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(section_r7.sectionFindings.length ? 12 : 13);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 14, "problems.doormats.doormatIssuesHeading"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(section_r7.doormatFindings.length ? 18 : 19);
  }
}
function DoormatsComponent_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275repeaterCreate(1, DoormatsComponent_Conditional_2_Conditional_4_For_2_Template, 20, 21, "section", 10, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.reportSections());
  }
}
function DoormatsComponent_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 4);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "problems.doormats.noIssuesFullAnalysis"));
  }
}
function DoormatsComponent_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "problems.doormats.runAnalysis"));
  }
}
function DoormatsComponent_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 5);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("text", ctx_r1.error());
  }
}
function DoormatsComponent_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 2);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "problems.doormats.localFallback"));
  }
}
function DoormatsComponent_Conditional_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 2);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("text", \u0275\u0275pipeBind2(1, 1, "problems.doormats.partialFallback", \u0275\u0275pureFunction1(4, _c3, ctx_r1.failedModelSectionIndexes().join(", "))));
  }
}
function DoormatsComponent_Conditional_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 2);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "problems.doormats.translationUnavailable"));
  }
}
function DoormatsComponent_Conditional_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "p-progressspinner");
    \u0275\u0275elementEnd();
  }
}
function DoormatsComponent_Conditional_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-button", 28);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("click", function DoormatsComponent_Conditional_2_Conditional_13_Template_p_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.confirmClearResults());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.displayLoading() || ctx_r1.savingIncludes() || ctx_r1.clearingResults())("label", \u0275\u0275pipeBind1(1, 2, "problems.clearResults"));
  }
}
function DoormatsComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275conditionalCreate(0, DoormatsComponent_Conditional_2_Conditional_0_Template, 3, 6, "p", 1)(1, DoormatsComponent_Conditional_2_Conditional_1_Template, 2, 3, "p-message", 0);
    \u0275\u0275conditionalCreate(2, DoormatsComponent_Conditional_2_Conditional_2_Template, 2, 3, "p-message", 0)(3, DoormatsComponent_Conditional_2_Conditional_3_Template, 2, 3, "p-message", 2);
    \u0275\u0275conditionalCreate(4, DoormatsComponent_Conditional_2_Conditional_4_Template, 3, 0, "div", 3)(5, DoormatsComponent_Conditional_2_Conditional_5_Template, 2, 3, "p-message", 4)(6, DoormatsComponent_Conditional_2_Conditional_6_Template, 2, 3, "p-message", 0);
    \u0275\u0275conditionalCreate(7, DoormatsComponent_Conditional_2_Conditional_7_Template, 1, 1, "p-message", 5);
    \u0275\u0275conditionalCreate(8, DoormatsComponent_Conditional_2_Conditional_8_Template, 2, 3, "p-message", 2);
    \u0275\u0275conditionalCreate(9, DoormatsComponent_Conditional_2_Conditional_9_Template, 2, 6, "p-message", 2);
    \u0275\u0275conditionalCreate(10, DoormatsComponent_Conditional_2_Conditional_10_Template, 2, 3, "p-message", 2);
    \u0275\u0275conditionalCreate(11, DoormatsComponent_Conditional_2_Conditional_11_Template, 2, 0, "div", 6);
    \u0275\u0275elementStart(12, "div", 7);
    \u0275\u0275conditionalCreate(13, DoormatsComponent_Conditional_2_Conditional_13_Template, 2, 4, "p-button", 8);
    \u0275\u0275elementStart(14, "p-button", 9);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275listener("click", function DoormatsComponent_Conditional_2_Template_p_button_click_14_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.analyze());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.sourceHtml() ? 0 : 1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.sourceHtml() && ctx_r1.reviewPending() ? 2 : ctx_r1.sourceHtml() && ctx_r1.hasAnalysis() && !ctx_r1.analysisCurrent() ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.findings().length ? 4 : ctx_r1.hasAnalysis() && !ctx_r1.error() && !ctx_r1.hasHiddenFrenchIssues() ? 5 : !ctx_r1.error() ? 6 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.error() ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.usedLocalFallback() ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.usedLocalFallback() && ctx_r1.failedModelSectionIndexes().length ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.translationUnavailable() ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.displayLoading() ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.hasAnalysis() ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.displayLoading() || ctx_r1.savingIncludes() || ctx_r1.clearingResults() || ctx_r1.reviewPending() || !ctx_r1.sourceHtml())("label", \u0275\u0275pipeBind1(15, 12, ctx_r1.hasAnalysis() ? "problems.doormats.reanalyze" : "problems.doormats.analyze"))("severity", !ctx_r1.hasAnalysis() || !ctx_r1.analysisCurrent() ? "primary" : "secondary");
  }
}
var DoormatsComponent = class _DoormatsComponent {
  doormatService = inject(DoormatService);
  doormatAnalysisService = inject(DoormatAnalysisService);
  translate = inject(TranslateService);
  confirmation = inject(ConfirmationService);
  destroyRef = inject(DestroyRef);
  sourceHtml = input("", ...ngDevMode ? [{ debugName: "sourceHtml" }] : (
    /* istanbul ignore next */
    []
  ));
  analysisTrigger = input(0, ...ngDevMode ? [{ debugName: "analysisTrigger" }] : (
    /* istanbul ignore next */
    []
  ));
  pagePath = input.required(...ngDevMode ? [{ debugName: "pagePath" }] : (
    /* istanbul ignore next */
    []
  ));
  pageUrl = input(...ngDevMode ? [void 0, { debugName: "pageUrl" }] : (
    /* istanbul ignore next */
    []
  ));
  sourceVersion = input(...ngDevMode ? [void 0, { debugName: "sourceVersion" }] : (
    /* istanbul ignore next */
    []
  ));
  preferredModel = input(...ngDevMode ? [void 0, { debugName: "preferredModel" }] : (
    /* istanbul ignore next */
    []
  ));
  stateChange = output();
  resultsCleared = output();
  analysis = computed(() => this.doormatService.analyze(this.sourceHtml()), ...ngDevMode ? [{ debugName: "analysis" }] : (
    /* istanbul ignore next */
    []
  ));
  issues = signal([], ...ngDevMode ? [{ debugName: "issues" }] : (
    /* istanbul ignore next */
    []
  ));
  loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
    /* istanbul ignore next */
    []
  ));
  clearingResults = signal(false, ...ngDevMode ? [{ debugName: "clearingResults" }] : (
    /* istanbul ignore next */
    []
  ));
  savingIncludes = signal(false, ...ngDevMode ? [{ debugName: "savingIncludes" }] : (
    /* istanbul ignore next */
    []
  ));
  error = signal(null, ...ngDevMode ? [{ debugName: "error" }] : (
    /* istanbul ignore next */
    []
  ));
  hasAnalysis = signal(false, ...ngDevMode ? [{ debugName: "hasAnalysis" }] : (
    /* istanbul ignore next */
    []
  ));
  analysisCurrent = signal(false, ...ngDevMode ? [{ debugName: "analysisCurrent" }] : (
    /* istanbul ignore next */
    []
  ));
  reviewPending = signal(false, ...ngDevMode ? [{ debugName: "reviewPending" }] : (
    /* istanbul ignore next */
    []
  ));
  usedLocalFallback = signal(false, ...ngDevMode ? [{ debugName: "usedLocalFallback" }] : (
    /* istanbul ignore next */
    []
  ));
  failedModelSectionIndexes = signal([], ...ngDevMode ? [{ debugName: "failedModelSectionIndexes" }] : (
    /* istanbul ignore next */
    []
  ));
  modelIssueCount = signal(0, ...ngDevMode ? [{ debugName: "modelIssueCount" }] : (
    /* istanbul ignore next */
    []
  ));
  frenchReportComplete = signal(false, ...ngDevMode ? [{ debugName: "frenchReportComplete" }] : (
    /* istanbul ignore next */
    []
  ));
  handledAnalysisTrigger = 0;
  isFrench = computed(() => (this.translate.currentLang() ?? "en").toLowerCase().startsWith("fr"), ...ngDevMode ? [{ debugName: "isFrench" }] : (
    /* istanbul ignore next */
    []
  ));
  translationStatus = computed(() => this.doormatAnalysisService.getFrenchTranslationStatus(this.pagePath()), ...ngDevMode ? [{ debugName: "translationStatus" }] : (
    /* istanbul ignore next */
    []
  ));
  waitingForFrench = computed(() => this.isFrench() && this.modelIssueCount() > 0 && !this.frenchReportComplete() && this.translationStatus() === "pending", ...ngDevMode ? [{ debugName: "waitingForFrench" }] : (
    /* istanbul ignore next */
    []
  ));
  translationUnavailable = computed(() => this.isFrench() && this.modelIssueCount() > 0 && !this.frenchReportComplete() && !this.loading() && ["idle", "failed"].includes(this.translationStatus()), ...ngDevMode ? [{ debugName: "translationUnavailable" }] : (
    /* istanbul ignore next */
    []
  ));
  displayLoading = computed(() => this.loading() || this.waitingForFrench(), ...ngDevMode ? [{ debugName: "displayLoading" }] : (
    /* istanbul ignore next */
    []
  ));
  hasHiddenFrenchIssues = computed(() => this.isFrench() && this.modelIssueCount() > 0 && !this.frenchReportComplete(), ...ngDevMode ? [{ debugName: "hasHiddenFrenchIssues" }] : (
    /* istanbul ignore next */
    []
  ));
  findings = computed(() => [...this.issues()].sort((left, right) => {
    const severityDifference = DOORMAT_SEVERITY_RANK[right.severity] - DOORMAT_SEVERITY_RANK[left.severity];
    if (severityDifference)
      return severityDifference;
    if (left.sectionIndex !== right.sectionIndex)
      return left.sectionIndex - right.sectionIndex;
    return (left.doormatIndex ?? 0) - (right.doormatIndex ?? 0);
  }), ...ngDevMode ? [{ debugName: "findings" }] : (
    /* istanbul ignore next */
    []
  ));
  reportSections = computed(() => {
    const sections = /* @__PURE__ */ new Map();
    for (const summary of this.analysis()?.summaries ?? []) {
      const section = sections.get(summary.sectionIndex) ?? {
        sectionIndex: summary.sectionIndex,
        sectionTitle: summary.sectionTitle,
        doormatCount: 0,
        sectionFindings: [],
        doormatFindings: []
      };
      section.doormatCount += 1;
      sections.set(summary.sectionIndex, section);
    }
    for (const finding of this.findings()) {
      const section = sections.get(finding.sectionIndex) ?? {
        sectionIndex: finding.sectionIndex,
        sectionTitle: finding.sectionTitle,
        doormatCount: 0,
        sectionFindings: [],
        doormatFindings: []
      };
      if (finding.rowType === "section")
        section.sectionFindings.push(finding);
      else
        section.doormatFindings.push(finding);
      sections.set(finding.sectionIndex, section);
    }
    return [...sections.values()].sort((left, right) => left.sectionIndex - right.sectionIndex);
  }, ...ngDevMode ? [{ debugName: "reportSections" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    effect(() => {
      const html = this.sourceHtml();
      const pagePath = this.pagePath();
      const analysisTrigger = this.analysisTrigger();
      const currentLanguage = this.translate.currentLang();
      const cached = pagePath ? this.doormatAnalysisService.getRetainedAnalysis(html, pagePath) : null;
      const frenchComplete = !!cached && this.doormatAnalysisService.hasCompleteFrenchTranslation(cached);
      this.modelIssueCount.set(cached?.issues.filter((issue) => issue.source !== "deterministic").length ?? 0);
      this.frenchReportComplete.set(frenchComplete);
      this.issues.set(cached && (!this.isFrench() || frenchComplete) ? this.doormatAnalysisService.getIssuesForDisplay(cached, currentLanguage) : []);
      this.hasAnalysis.set(cached !== null);
      this.analysisCurrent.set(cached?.isCurrent ?? false);
      this.reviewPending.set(cached?.reviewPending ?? false);
      this.usedLocalFallback.set(cached?.usedLocalFallback ?? false);
      this.failedModelSectionIndexes.set(cached?.failedModelSectionIndexes ?? []);
      this.error.set(null);
      untracked(() => this.emitState());
      if (analysisTrigger > this.handledAnalysisTrigger) {
        this.handledAnalysisTrigger = analysisTrigger;
        if (html && !cached?.isCurrent && !cached?.reviewPending && this.analysis()?.summaries.length)
          untracked(() => void this.analyze());
      }
    });
    effect(() => {
      this.displayLoading();
      untracked(() => this.emitState());
    });
  }
  analyze() {
    return __async(this, null, function* () {
      if (!this.sourceHtml() || !this.analysis()?.summaries.length || this.loading() || this.reviewPending())
        return;
      this.loading.set(true);
      this.error.set(null);
      this.emitState();
      try {
        const findings = yield this.doormatAnalysisService.analyze(this.sourceHtml(), this.pagePath(), this.pageUrl(), this.preferredModel(), true, this.sourceVersion());
        if (!this.isFrench())
          this.issues.set(findings);
        this.hasAnalysis.set(true);
        this.analysisCurrent.set(true);
      } catch (error) {
        this.error.set(error instanceof Error ? error.message : this.translate.instant("problems.doormats.analysisError"));
      } finally {
        this.loading.set(false);
        this.emitState();
      }
    });
  }
  confirmClearResults() {
    if (!this.hasAnalysis() || this.displayLoading() || this.clearingResults() || this.savingIncludes())
      return;
    const pagePath = this.pagePath();
    this.confirmation.confirm({
      header: this.translate.instant("problems.clearResults"),
      message: this.translate.instant(this.doormatAnalysisService.hasPairedPage(pagePath) ? "problems.doormats.clearPairedConfirm" : "problems.doormats.clearConfirm"),
      acceptLabel: this.translate.instant("problems.clearResults"),
      rejectLabel: this.translate.instant("common.cancel"),
      defaultFocus: "reject",
      accept: () => void this.clearResults(pagePath)
    });
  }
  clearResults(pagePath) {
    return __async(this, null, function* () {
      if (this.pagePath() !== pagePath || !this.hasAnalysis() || this.displayLoading() || this.clearingResults() || this.savingIncludes())
        return;
      this.resultsCleared.emit();
      this.clearingResults.set(true);
      this.error.set(null);
      try {
        yield this.doormatAnalysisService.clearAnalysis(pagePath);
        if (this.pagePath() !== pagePath)
          return;
        this.issues.set([]);
        this.hasAnalysis.set(false);
        this.analysisCurrent.set(false);
        this.usedLocalFallback.set(false);
        this.failedModelSectionIndexes.set([]);
        this.modelIssueCount.set(0);
        this.frenchReportComplete.set(false);
      } catch (error) {
        this.error.set(error instanceof Error ? error.message : this.translate.instant("problems.doormats.clearError"));
      } finally {
        this.clearingResults.set(false);
        this.emitState();
      }
    });
  }
  onIncludeToggle(finding, include) {
    return __async(this, null, function* () {
      if (finding.severity === "OK" || this.savingIncludes())
        return;
      const previousIssues = this.issues();
      const updatedIssues = previousIssues.map((issue) => issue === finding || !!finding.translationId && issue.translationId === finding.translationId ? __spreadProps(__spreadValues({}, issue), { include }) : issue);
      this.issues.set(updatedIssues);
      this.savingIncludes.set(true);
      this.error.set(null);
      this.emitState();
      try {
        yield this.doormatAnalysisService.updateIssues(this.pagePath(), updatedIssues);
      } catch (error) {
        this.issues.set(previousIssues);
        this.error.set(error instanceof Error ? error.message : this.translate.instant("problems.doormats.saveError"));
      } finally {
        this.savingIncludes.set(false);
        this.emitState();
      }
    });
  }
  issueLabel(finding) {
    const key = getDoormatIssueI18nKey(finding.issueId);
    return key ? this.translate.instant(key) : finding.issue || finding.issueId;
  }
  severityI18nKey(severity) {
    return `problems.doormats.severity.${severity.toLowerCase()}`;
  }
  severityClass(severity) {
    if (severity === "High")
      return "chip-severe";
    if (severity === "Medium")
      return "chip-med";
    if (severity === "OK")
      return "chip-ok";
    return "chip-minor";
  }
  location(finding) {
    if (finding.rowType === "section")
      return finding.sectionTitle;
    const summary = this.analysis()?.summaries.find((item) => item.index === finding.doormatIndex);
    return summary?.linkText || summary?.href || finding.sectionTitle;
  }
  doormatNumber(finding) {
    if (finding.rowType !== "doormat")
      return null;
    if (finding.sectionItemIndex)
      return finding.sectionItemIndex;
    return this.analysis()?.summaries.find((item) => item.index === finding.doormatIndex)?.sectionItemIndex ?? null;
  }
  destinationMeta(finding) {
    if (finding.rowType !== "doormat")
      return "";
    const parts = [];
    if (finding.destinationIsChild)
      parts.push(this.translate.instant("problems.doormats.destinationMeta.child"));
    parts.push(finding.destinationVisits !== void 0 ? this.translate.instant("problems.doormats.destinationMeta.visits", {
      count: new Intl.NumberFormat(this.translate.currentLang() || "en-CA").format(finding.destinationVisits)
    }) : this.translate.instant("problems.doormats.destinationMeta.noViews"));
    return parts.join(", ");
  }
  evidence(finding) {
    if (finding.evidence)
      return finding.evidence;
    const key = getDoormatEvidenceI18nKey(finding.issueId);
    if (!key)
      return this.translate.instant("problems.doormats.notAvailable");
    const summary = this.analysis()?.summaries.find((item) => item.index === finding.doormatIndex);
    const sectionCount = this.analysis()?.summaries.filter((item) => item.sectionIndex === finding.sectionIndex).length ?? 0;
    const punctuationSource = finding.issueId === "link-name-trailing-punctuation" ? summary?.linkText : summary?.description;
    return this.translate.instant(key, __spreadValues({
      count: finding.affectedDoormatIndexes.length,
      linkCount: summary?.itemLinkCount ?? 0,
      headingLinkCount: summary?.headingLinkCount ?? 0,
      punctuation: punctuationSource?.trim().slice(-1) ?? "",
      sectionCount
    }, finding.evidenceParams ?? {}));
  }
  recommendation(finding) {
    if (finding.recommendation)
      return finding.recommendation;
    const key = getDoormatRecommendationI18nKey(finding.issueId);
    return key ? this.translate.instant(key) : this.translate.instant("problems.doormats.notAvailable");
  }
  emitState() {
    if (this.destroyRef.destroyed)
      return;
    this.stateChange.emit({
      findings: this.findings(),
      loading: this.displayLoading(),
      error: this.error() !== null,
      hasAnalysis: this.hasAnalysis(),
      isCurrent: this.analysisCurrent()
    });
  }
  static \u0275fac = function DoormatsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DoormatsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DoormatsComponent, selectors: [["aida-doormat-problems"]], inputs: { sourceHtml: [1, "sourceHtml"], analysisTrigger: [1, "analysisTrigger"], pagePath: [1, "pagePath"], pageUrl: [1, "pageUrl"], sourceVersion: [1, "sourceVersion"], preferredModel: [1, "preferredModel"] }, outputs: { stateChange: "stateChange", resultsCleared: "resultsCleared" }, decls: 3, vars: 1, consts: [["severity", "info", 3, "text"], [1, "mt-0"], ["severity", "warn", 3, "text"], [1, "doormat-sections"], ["severity", "success", 3, "text"], ["severity", "error", 3, "text"], [1, "flex", "justify-content-center", "mt-3"], [1, "doormat-actions"], ["icon", "pi pi-trash", "severity", "secondary", 3, "disabled", "label"], ["icon", "pi pi-refresh", 3, "click", "disabled", "label", "severity"], [1, "doormat-section"], [1, "doormat-section-header"], [1, "doormat-count"], [1, "doormat-subsection"], ["styleClass", "p-datatable-sm doormat-table", 3, "value"], [1, "empty-subsection"], ["pTemplate", "header"], ["pTemplate", "body"], [1, "include-col"], [1, "severity-col"], [1, "doormat-section-issue-row"], [3, "ngModelChange", "ariaLabel", "binary", "disabled", "ngModel"], [1, "chip", 3, "ngClass"], [1, "length-evidence-list"], [1, "recommendation-cell"], [1, "chip", "length-evidence-metric", 3, "ngClass"], [1, "doormat-number-col"], [1, "destination-meta"], ["icon", "pi pi-trash", "severity", "secondary", 3, "click", "disabled", "label"]], template: function DoormatsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, DoormatsComponent_Conditional_0_Template, 2, 3, "p-message", 0)(1, DoormatsComponent_Conditional_1_Template, 2, 3, "p-message", 0)(2, DoormatsComponent_Conditional_2_Template, 16, 14);
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275conditional(!ctx.sourceHtml() && !ctx.hasAnalysis() ? 0 : ctx.sourceHtml() && !((tmp_0_0 = ctx.analysis()) == null ? null : tmp_0_0.summaries == null ? null : tmp_0_0.summaries.length) ? 1 : 2);
    }
  }, dependencies: [CommonModule, NgClass, FormsModule, NgControlStatus, NgModel, ButtonModule, Button, PrimeTemplate, CheckboxModule, Checkbox, MessageModule, Message, ProgressSpinnerModule, ProgressSpinner, TableModule, Table, TranslatePipe], styles: ["\n.severity-col[_ngcontent-%COMP%] {\n  width: 8rem;\n}\n.include-col[_ngcontent-%COMP%] {\n  text-align: center;\n  width: 6rem;\n}\n.doormat-number-col[_ngcontent-%COMP%] {\n  width: 7rem;\n}\n.doormat-sections[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1rem;\n}\n.doormat-section[_ngcontent-%COMP%] {\n  border: 1px solid var(--p-content-border-color, #cbd5e1);\n  border-radius: 0.25rem;\n  overflow: hidden;\n}\n.doormat-section-header[_ngcontent-%COMP%] {\n  align-items: center;\n  background: var(--p-surface-100, #f1f5f9);\n  border-bottom: 1px solid var(--p-content-border-color, #cbd5e1);\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  padding: 0.75rem 1rem;\n}\n.doormat-section-header[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], \n.doormat-subsection[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.doormat-count[_ngcontent-%COMP%] {\n  background: var(--p-surface-0, #fff);\n  border: 1px solid var(--p-content-border-color, #cbd5e1);\n  border-radius: 999px;\n  font-size: 0.875rem;\n  padding: 0.15rem 0.55rem;\n}\n.doormat-subsection[_ngcontent-%COMP%] {\n  padding: 0.75rem 1rem 1rem;\n}\n.doormat-subsection[_ngcontent-%COMP%]    + .doormat-subsection[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--p-content-border-color, #cbd5e1);\n}\n.doormat-subsection[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin-bottom: 0.5rem;\n}\n.empty-subsection[_ngcontent-%COMP%] {\n  color: var(--p-text-muted-color, #666);\n  margin: 0;\n}\n[_nghost-%COMP%]     .doormat-table .p-datatable-tbody > tr > td, \n[_nghost-%COMP%]     .doormat-table .p-datatable-thead > tr > th {\n  vertical-align: top;\n  white-space: normal;\n}\n[_nghost-%COMP%]     .doormat-section-issue-row > td {\n  background: #eef2f6;\n}\n.doormat-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  justify-content: flex-end;\n  margin-top: 1rem;\n}\n.length-evidence-list[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.35rem;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n.length-evidence-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  flex-wrap: nowrap;\n  gap: 0.35rem;\n  white-space: nowrap;\n}\n.length-evidence-metric[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n.recommendation-cell[_ngcontent-%COMP%] {\n  white-space: pre-line;\n}\n.destination-meta[_ngcontent-%COMP%] {\n  color: var(--p-text-muted-color, #666);\n  font-size: 0.875em;\n  margin-top: 0.15rem;\n}\n@media (max-width: 575px) {\n  .length-evidence-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    white-space: normal;\n  }\n}\n/*# sourceMappingURL=doormats.component-4HRSCJXW.css.map */"], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoormatsComponent, [{
    type: Component,
    args: [{ selector: "aida-doormat-problems", imports: [CommonModule, FormsModule, TranslatePipe, ButtonModule, CheckboxModule, MessageModule, ProgressSpinnerModule, TableModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `@if (!sourceHtml() && !hasAnalysis()) {
  <p-message [text]="'problems.doormats.noPage' | translate" severity="info" />
} @else if (sourceHtml() && !analysis()?.summaries?.length) {
  <p-message [text]="'problems.doormats.noneFound' | translate" severity="info" />
} @else {
  @if (sourceHtml()) {
    <p class="mt-0">{{ 'problems.doormats.found' | translate: { count: analysis()!.summaries.length } }}</p>
  } @else {
    <p-message [text]="'problems.doormats.savedReport' | translate" severity="info" />
  }
  @if (sourceHtml() && reviewPending()) {
    <p-message [text]="'problems.doormats.reviewPending' | translate" severity="info" />
  } @else if (sourceHtml() && hasAnalysis() && !analysisCurrent()) {
    <p-message [text]="'problems.doormats.staleReport' | translate" severity="warn" />
  }

  @if (findings().length) {
    <div class="doormat-sections">
      @for (section of reportSections(); track section.sectionIndex) {
        <section class="doormat-section">
          <header class="doormat-section-header">
            <h4>{{ 'problems.doormats.sectionHeading' | translate: { number: section.sectionIndex, title: section.sectionTitle } }}</h4>
            <span class="doormat-count">{{ 'problems.doormats.sectionCount' | translate: { count: section.doormatCount } }}</span>
          </header>

          <div class="doormat-subsection">
            <h5>{{ 'problems.doormats.sectionIssuesHeading' | translate }}</h5>
            @if (section.sectionFindings.length) {
              <p-table [value]="section.sectionFindings" styleClass="p-datatable-sm doormat-table">
                <ng-template pTemplate="header">
                  <tr>
                    <th class="include-col">{{ 'problems.doormats.include' | translate }}</th>
                    <th class="severity-col">{{ 'problems.doormats.severityLabel' | translate }}</th>
                    <th>{{ 'problems.doormats.problem' | translate }}</th>
                    <th>{{ 'problems.doormats.evidence' | translate }}</th>
                    <th>{{ 'problems.doormats.recommendation' | translate }}</th>
                  </tr>
                </ng-template>
                <ng-template let-finding pTemplate="body">
                  <tr class="doormat-section-issue-row">
                    <td class="include-col">
                      <p-checkbox
                        [ariaLabel]="'problems.doormats.include' | translate"
                        [binary]="true"
                        [disabled]="finding.severity === 'OK' || displayLoading() || savingIncludes() || clearingResults()"
                        [ngModel]="finding.include"
                        (ngModelChange)="onIncludeToggle(finding, $event)"
                      />
                    </td>
                    <td class="severity-col">
                      <span [ngClass]="severityClass(finding.severity)" class="chip">{{ severityI18nKey(finding.severity) | translate }}</span>
                    </td>
                    <td>{{ issueLabel(finding) }}</td>
                    <td>
                      @if (finding.evidenceItems?.length) {
                        <ul class="length-evidence-list">
                          @for (item of finding.evidenceItems; track item.doormatIndex) {
                            <li>
                              <span>{{ 'problems.doormats.doormatNumber' | translate: { number: item.doormatIndex } }}:</span>
                              @for (metric of item.metricParts; track metric.metric) {
                                <span [ngClass]="severityClass(metric.severity)" class="chip length-evidence-metric">{{ metric.metric }}</span>
                              }
                            </li>
                          }
                        </ul>
                      } @else {
                        {{ evidence(finding) }}
                      }
                    </td>
                    <td class="recommendation-cell">{{ recommendation(finding) }}</td>
                  </tr>
                </ng-template>
              </p-table>
            } @else {
              <p class="empty-subsection">{{ 'problems.doormats.noSectionIssues' | translate }}</p>
            }
          </div>

          <div class="doormat-subsection">
            <h5>{{ 'problems.doormats.doormatIssuesHeading' | translate }}</h5>
            @if (section.doormatFindings.length) {
              <p-table [value]="section.doormatFindings" styleClass="p-datatable-sm doormat-table">
                <ng-template pTemplate="header">
                  <tr>
                    <th class="include-col">{{ 'problems.doormats.include' | translate }}</th>
                    <th class="doormat-number-col">{{ 'problems.doormats.numberLabel' | translate }}</th>
                    <th>{{ 'problems.doormats.doormatLabel' | translate }}</th>
                    <th class="severity-col">{{ 'problems.doormats.severityLabel' | translate }}</th>
                    <th>{{ 'problems.doormats.problem' | translate }}</th>
                    <th>{{ 'problems.doormats.evidence' | translate }}</th>
                    <th>{{ 'problems.doormats.recommendation' | translate }}</th>
                  </tr>
                </ng-template>
                <ng-template let-finding pTemplate="body">
                  <tr>
                    <td class="include-col">
                      <p-checkbox
                        [ariaLabel]="'problems.doormats.include' | translate"
                        [binary]="true"
                        [disabled]="finding.severity === 'OK' || displayLoading() || savingIncludes() || clearingResults()"
                        [ngModel]="finding.include"
                        (ngModelChange)="onIncludeToggle(finding, $event)"
                      />
                    </td>
                    <td class="doormat-number-col">
                      <div>{{ doormatNumber(finding) ?? '\u2014' }}</div>
                      @if (destinationMeta(finding); as meta) {
                        <div class="destination-meta">({{ meta }})</div>
                      }
                    </td>
                    <td>{{ location(finding) }}</td>
                    <td class="severity-col">
                      <span [ngClass]="severityClass(finding.severity)" class="chip">{{ severityI18nKey(finding.severity) | translate }}</span>
                    </td>
                    <td>{{ issueLabel(finding) }}</td>
                    <td>{{ evidence(finding) }}</td>
                    <td class="recommendation-cell">{{ recommendation(finding) }}</td>
                  </tr>
                </ng-template>
              </p-table>
            } @else {
              <p class="empty-subsection">{{ 'problems.doormats.noDoormatIssues' | translate }}</p>
            }
          </div>
        </section>
      }
    </div>
  } @else if (hasAnalysis() && !error() && !hasHiddenFrenchIssues()) {
    <p-message [text]="'problems.doormats.noIssuesFullAnalysis' | translate" severity="success" />
  } @else if (!error()) {
    <p-message [text]="'problems.doormats.runAnalysis' | translate" severity="info" />
  }

  @if (error()) {
    <p-message [text]="error()!" severity="error" />
  }
  @if (usedLocalFallback()) {
    <p-message [text]="'problems.doormats.localFallback' | translate" severity="warn" />
  }
  @if (!usedLocalFallback() && failedModelSectionIndexes().length) {
    <p-message [text]="'problems.doormats.partialFallback' | translate: { sections: failedModelSectionIndexes().join(', ') }" severity="warn" />
  }
  @if (translationUnavailable()) {
    <p-message [text]="'problems.doormats.translationUnavailable' | translate" severity="warn" />
  }
  @if (displayLoading()) {
    <div class="flex justify-content-center mt-3"><p-progressspinner /></div>
  }

  <div class="doormat-actions">
    @if (hasAnalysis()) {
      <p-button
        [disabled]="displayLoading() || savingIncludes() || clearingResults()"
        [label]="'problems.clearResults' | translate"
        (click)="confirmClearResults()"
        icon="pi pi-trash"
        severity="secondary"
      />
    }
    <p-button
      [disabled]="displayLoading() || savingIncludes() || clearingResults() || reviewPending() || !sourceHtml()"
      [label]="(hasAnalysis() ? 'problems.doormats.reanalyze' : 'problems.doormats.analyze') | translate"
      [severity]="!hasAnalysis() || !analysisCurrent() ? 'primary' : 'secondary'"
      (click)="analyze()"
      icon="pi pi-refresh"
    />
  </div>
}
`, styles: ["/* src/app/components/compare/compare-problems/design-components/doormats/doormats.component.css */\n.severity-col {\n  width: 8rem;\n}\n.include-col {\n  text-align: center;\n  width: 6rem;\n}\n.doormat-number-col {\n  width: 7rem;\n}\n.doormat-sections {\n  display: grid;\n  gap: 1rem;\n}\n.doormat-section {\n  border: 1px solid var(--p-content-border-color, #cbd5e1);\n  border-radius: 0.25rem;\n  overflow: hidden;\n}\n.doormat-section-header {\n  align-items: center;\n  background: var(--p-surface-100, #f1f5f9);\n  border-bottom: 1px solid var(--p-content-border-color, #cbd5e1);\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  padding: 0.75rem 1rem;\n}\n.doormat-section-header h4,\n.doormat-subsection h5 {\n  margin: 0;\n}\n.doormat-count {\n  background: var(--p-surface-0, #fff);\n  border: 1px solid var(--p-content-border-color, #cbd5e1);\n  border-radius: 999px;\n  font-size: 0.875rem;\n  padding: 0.15rem 0.55rem;\n}\n.doormat-subsection {\n  padding: 0.75rem 1rem 1rem;\n}\n.doormat-subsection + .doormat-subsection {\n  border-top: 1px solid var(--p-content-border-color, #cbd5e1);\n}\n.doormat-subsection h5 {\n  margin-bottom: 0.5rem;\n}\n.empty-subsection {\n  color: var(--p-text-muted-color, #666);\n  margin: 0;\n}\n:host ::ng-deep .doormat-table .p-datatable-tbody > tr > td,\n:host ::ng-deep .doormat-table .p-datatable-thead > tr > th {\n  vertical-align: top;\n  white-space: normal;\n}\n:host ::ng-deep .doormat-section-issue-row > td {\n  background: #eef2f6;\n}\n.doormat-actions {\n  display: flex;\n  gap: 0.5rem;\n  justify-content: flex-end;\n  margin-top: 1rem;\n}\n.length-evidence-list {\n  display: grid;\n  gap: 0.35rem;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n.length-evidence-list li {\n  align-items: center;\n  display: flex;\n  flex-wrap: nowrap;\n  gap: 0.35rem;\n  white-space: nowrap;\n}\n.length-evidence-metric {\n  white-space: nowrap;\n}\n.recommendation-cell {\n  white-space: pre-line;\n}\n.destination-meta {\n  color: var(--p-text-muted-color, #666);\n  font-size: 0.875em;\n  margin-top: 0.15rem;\n}\n@media (max-width: 575px) {\n  .length-evidence-list li {\n    flex-wrap: wrap;\n    white-space: normal;\n  }\n}\n/*# sourceMappingURL=doormats.component-4HRSCJXW.css.map */\n"] }]
  }], () => [], { sourceHtml: [{ type: Input, args: [{ isSignal: true, alias: "sourceHtml", required: false }] }], analysisTrigger: [{ type: Input, args: [{ isSignal: true, alias: "analysisTrigger", required: false }] }], pagePath: [{ type: Input, args: [{ isSignal: true, alias: "pagePath", required: true }] }], pageUrl: [{ type: Input, args: [{ isSignal: true, alias: "pageUrl", required: false }] }], sourceVersion: [{ type: Input, args: [{ isSignal: true, alias: "sourceVersion", required: false }] }], preferredModel: [{ type: Input, args: [{ isSignal: true, alias: "preferredModel", required: false }] }], stateChange: [{ type: Output, args: ["stateChange"] }], resultsCleared: [{ type: Output, args: ["resultsCleared"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DoormatsComponent, { className: "DoormatsComponent", filePath: "src/app/components/compare/compare-problems/design-components/doormats/doormats.component.ts", lineNumber: 36 });
})();

// src/app/components/compare/compare-problems/design-components/design-components.component.ts
var _c04 = (a0, a1) => ({ "pi-chevron-down": a0, "pi-chevron-right": a1 });
var _forTrack02 = ($index, $item) => $item.label;
var _forTrack12 = ($index, $item) => $item.issueId;
function DesignComponentsComponent_Conditional_0_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "p-button", 8);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function DesignComponentsComponent_Conditional_0_ng_template_1_Template_p_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.expandAll());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p-button", 9);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275listener("click", function DesignComponentsComponent_Conditional_0_ng_template_1_Template_p_button_click_3_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.collapseAll());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("label", \u0275\u0275pipeBind1(2, 2, "problems.components.expandAll"));
    \u0275\u0275advance(2);
    \u0275\u0275property("label", \u0275\u0275pipeBind1(4, 4, "problems.components.collapseAll"));
  }
}
function DesignComponentsComponent_Conditional_0_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th", 10)(2, "span", 11);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "th", 12);
    \u0275\u0275element(6, "p-tableHeaderCheckbox");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 5, "common.expandCollapse"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 7, "problems.components.index"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 9, "problems.components.guidance"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 11, "problems.components.health"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 13, "problems.components.painPoints"));
  }
}
function DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i", 22);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, row_r4.id === "alerts" ? "problems.components.analyzing" : "problems.components.analyzingDoormats"));
  }
}
function DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "problems.components.aiError"));
  }
}
function DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_18_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-chip", 23);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    const category_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("label", \u0275\u0275pipeBind1(1, 2, ctx_r1.categoryI18nKey(category_r5.label)))("styleClass", "chip " + ctx_r1.severityChip(category_r5.severity));
  }
}
function DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275repeaterCreate(1, DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_18_For_2_Template, 2, 4, "p-chip", 23, _forTrack02);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.alertState().categories);
  }
}
function DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_19_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-chip", 23);
  }
  if (rf & 2) {
    const category_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("label", ctx_r1.doormatIssueLabel(category_r6.issueId))("styleClass", "chip " + ctx_r1.severityChip(category_r6.severity));
  }
}
function DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275repeaterCreate(1, DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_19_For_2_Template, 1, 2, "p-chip", 23, _forTrack12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.doormatCategories());
  }
}
function DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "problems.components.noPainPoints"));
  }
}
function DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "problems.components.expandDoormats"));
  }
}
function DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "problems.components.expandAlerts"));
  }
}
function DesignComponentsComponent_Conditional_0_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 13)(1, "td", 10)(2, "button", 14);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275element(4, "i", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "td", 12);
    \u0275\u0275element(6, "p-tableCheckbox", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td")(10, "a", 17);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275element(14, "p-chip", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td");
    \u0275\u0275conditionalCreate(16, DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_16_Template, 4, 3, "span")(17, DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_17_Template, 3, 3, "span", 19)(18, DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_18_Template, 3, 0, "div", 20)(19, DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_19_Template, 3, 0, "div", 20)(20, DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_20_Template, 3, 3, "span", 21)(21, DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_21_Template, 3, 3, "span", 21)(22, DesignComponentsComponent_Conditional_0_ng_template_3_Conditional_22_Template, 3, 3, "span", 21);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const expanded_r7 = ctx.expanded;
    const row_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("pSelectableRow", row_r4);
    \u0275\u0275advance(2);
    \u0275\u0275property("pRowToggler", row_r4);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 12, "common.expandCollapse"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(16, _c04, expanded_r7, !expanded_r7));
    \u0275\u0275advance(2);
    \u0275\u0275property("value", row_r4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r4.order);
    \u0275\u0275advance(2);
    \u0275\u0275property("href", row_r4.guidanceUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 14, row_r4.componentKey));
    \u0275\u0275advance(3);
    \u0275\u0275property("icon", ctx_r1.healthIcon(row_r4))("label", ctx_r1.healthLabel(row_r4))("styleClass", "chip " + ctx_r1.severityChip(ctx_r1.healthStatus(row_r4)));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(row_r4.id === "alerts" && ctx_r1.alertState().loading || row_r4.id === "doormats" && ctx_r1.doormatState().loading ? 16 : row_r4.id === "alerts" && ctx_r1.alertState().error || row_r4.id === "doormats" && ctx_r1.doormatState().error ? 17 : row_r4.id === "alerts" && ctx_r1.alertState().categories.length ? 18 : row_r4.id === "doormats" && ctx_r1.doormatCategories().length ? 19 : row_r4.id === "alerts" && ctx_r1.alertState().hasAnalysis || row_r4.id === "doormats" && ctx_r1.doormatState().hasAnalysis ? 20 : row_r4.id === "doormats" ? 21 : 22);
  }
}
function DesignComponentsComponent_Conditional_0_ng_template_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "aida-alerts", 28);
    \u0275\u0275listener("resultsCleared", function DesignComponentsComponent_Conditional_0_ng_template_4_Conditional_3_Template_aida_alerts_resultsCleared_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onResultsCleared("alerts"));
    })("stateChange", function DesignComponentsComponent_Conditional_0_ng_template_4_Conditional_3_Template_aida_alerts_stateChange_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onAlertStateChange($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("analysisTrigger", ctx_r1.effectiveAnalysisTriggers().alerts)("pagePath", ctx_r1.compareService.selectedPage())("preferredModel", ctx_r1.compareService.selectedModel())("selectAll", ctx_r1.alertSelectAll)("sourceHtml", ctx_r1.sourceHtml());
  }
}
function DesignComponentsComponent_Conditional_0_ng_template_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "aida-doormat-problems", 29);
    \u0275\u0275listener("resultsCleared", function DesignComponentsComponent_Conditional_0_ng_template_4_Conditional_4_Template_aida_doormat_problems_resultsCleared_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onResultsCleared("doormats"));
    })("stateChange", function DesignComponentsComponent_Conditional_0_ng_template_4_Conditional_4_Template_aida_doormat_problems_stateChange_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onDoormatStateChange($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("analysisTrigger", ctx_r1.effectiveAnalysisTriggers().doormats)("pagePath", ctx_r1.compareService.selectedPage())("pageUrl", ctx_r1.destinationBaseUrl())("preferredModel", ctx_r1.compareService.selectedModel())("sourceHtml", ctx_r1.sourceHtml())("sourceVersion", ctx_r1.sourceVersion());
  }
}
function DesignComponentsComponent_Conditional_0_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 24)(2, "div", 25);
    \u0275\u0275conditionalCreate(3, DesignComponentsComponent_Conditional_0_ng_template_4_Conditional_3_Template, 1, 5, "aida-alerts", 26)(4, DesignComponentsComponent_Conditional_0_ng_template_4_Conditional_4_Template, 1, 6, "aida-doormat-problems", 27);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r10 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275conditional(row_r10.id === "alerts" ? 3 : row_r10.id === "doormats" ? 4 : -1);
  }
}
function DesignComponentsComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-table", 2);
    \u0275\u0275twoWayListener("selectionChange", function DesignComponentsComponent_Conditional_0_Template_p_table_selectionChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.selectedRows, $event) || (ctx_r1.selectedRows = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("onRowExpand", function DesignComponentsComponent_Conditional_0_Template_p_table_onRowExpand_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onRowExpand($event));
    })("selectionChange", function DesignComponentsComponent_Conditional_0_Template_p_table_selectionChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSelectionChange($event));
    });
    \u0275\u0275template(1, DesignComponentsComponent_Conditional_0_ng_template_1_Template, 5, 6, "ng-template", 3)(2, DesignComponentsComponent_Conditional_0_ng_template_2_Template, 19, 15, "ng-template", 4)(3, DesignComponentsComponent_Conditional_0_ng_template_3_Template, 23, 19, "ng-template", 5)(4, DesignComponentsComponent_Conditional_0_ng_template_4_Template, 5, 1, "ng-template", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275twoWayProperty("selection", ctx_r1.selectedRows);
    \u0275\u0275property("expandedRowKeys", ctx_r1.expandedRows)("value", ctx_r1.rows());
  }
}
function DesignComponentsComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 1);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "problems.components.noneFound"));
  }
}
function DesignComponentsComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 1);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "problems.alerts.noPage"));
  }
}
var DesignComponentsComponent = class _DesignComponentsComponent {
  compareService = inject(CompareService);
  translate = inject(TranslateService);
  alertService = inject(AlertService);
  doormatService = inject(DoormatService);
  doormatAnalysisService = inject(DoormatAnalysisService);
  beforeContent = input(...ngDevMode ? [void 0, { debugName: "beforeContent" }] : (
    /* istanbul ignore next */
    []
  ));
  afterContent = input(...ngDevMode ? [void 0, { debugName: "afterContent" }] : (
    /* istanbul ignore next */
    []
  ));
  sourceHtml = computed(() => (this.afterContent() ?? this.beforeContent())?.html ?? "", ...ngDevMode ? [{ debugName: "sourceHtml" }] : (
    /* istanbul ignore next */
    []
  ));
  sourceVersion = computed(() => (this.afterContent() ?? this.beforeContent())?.version, ...ngDevMode ? [{ debugName: "sourceVersion" }] : (
    /* istanbul ignore next */
    []
  ));
  destinationBaseUrl = computed(() => {
    const pagePath = this.compareService.selectedPage();
    return pagePath ? generateUrl(pagePath, "live") : "";
  }, ...ngDevMode ? [{ debugName: "destinationBaseUrl" }] : (
    /* istanbul ignore next */
    []
  ));
  doormatAnalysis = computed(() => this.doormatService.analyze(this.sourceHtml()), ...ngDevMode ? [{ debugName: "doormatAnalysis" }] : (
    /* istanbul ignore next */
    []
  ));
  doormatCategories = computed(() => {
    const bestSeverity = /* @__PURE__ */ new Map();
    for (const finding of this.doormatState().findings) {
      if (!finding.include)
        continue;
      const current = bestSeverity.get(finding.issueId);
      if (!current || DOORMAT_SEVERITY_RANK[finding.severity] > DOORMAT_SEVERITY_RANK[current])
        bestSeverity.set(finding.issueId, finding.severity);
    }
    return Array.from(bestSeverity, ([issueId, severity]) => ({ issueId, severity })).sort((left, right) => DOORMAT_SEVERITY_RANK[right.severity] - DOORMAT_SEVERITY_RANK[left.severity]);
  }, ...ngDevMode ? [{ debugName: "doormatCategories" }] : (
    /* istanbul ignore next */
    []
  ));
  rows = computed(() => {
    const html = this.sourceHtml();
    const pagePath = this.compareService.selectedPage();
    const retainedDoormats = pagePath ? this.doormatAnalysisService.getRetainedAnalysis(html, pagePath) : null;
    if (!html && !retainedDoormats)
      return [];
    const rows = [];
    const alertCount = getReportableAlertsFromHtml(html, {
      interactiveResultLeadIns: coerceInteractiveResultLeadIns(this.translate.instant("problems.alerts.interactiveResultLeadIns"))
    }).length;
    if (alertCount) {
      rows.push({
        id: "alerts",
        order: 1,
        componentKey: "problems.components.alerts.title",
        guidanceUrl: "https://design.cra-arc.alpha.canada.ca/en/design-systems/gcweb/alerts/index.html"
      });
    }
    if (this.doormatAnalysis()?.summaries.length || retainedDoormats) {
      rows.push({
        id: "doormats",
        order: rows.length + 1,
        componentKey: "problems.components.doormats.title",
        guidanceUrl: "https://wet-boew.github.io/GCWeb/templates/topic/topic-en.html"
      });
    }
    return rows;
  }, ...ngDevMode ? [{ debugName: "rows" }] : (
    /* istanbul ignore next */
    []
  ));
  selectedRows = [];
  expandedRows = {};
  alertSelectAll = true;
  alertState = signal({ categories: [], maxSeverity: null, loading: false, error: false, hasAnalysis: false }, ...ngDevMode ? [{ debugName: "alertState" }] : (
    /* istanbul ignore next */
    []
  ));
  doormatState = signal({ findings: [], loading: false, error: false, hasAnalysis: false, isCurrent: false }, ...ngDevMode ? [{ debugName: "doormatState" }] : (
    /* istanbul ignore next */
    []
  ));
  analysisTriggers = signal({ alerts: 0, doormats: 0 }, ...ngDevMode ? [{ debugName: "analysisTriggers" }] : (
    /* istanbul ignore next */
    []
  ));
  analysisSuppressed = signal({ alerts: false, doormats: false }, ...ngDevMode ? [{ debugName: "analysisSuppressed" }] : (
    /* istanbul ignore next */
    []
  ));
  effectiveAnalysisTriggers = computed(() => {
    const triggers = this.analysisTriggers();
    const suppressed = this.analysisSuppressed();
    return {
      alerts: suppressed.alerts ? 0 : triggers.alerts,
      doormats: suppressed.doormats ? 0 : triggers.doormats
    };
  }, ...ngDevMode ? [{ debugName: "effectiveAnalysisTriggers" }] : (
    /* istanbul ignore next */
    []
  ));
  previouslyHadAlertIssues = false;
  autoExpandedReportKey = "";
  autoExpandedDoormatReportKey = "";
  selectionSourceHtml = "";
  doormatStateSourceKey = "";
  constructor() {
    effect(() => {
      const rows = this.rows();
      const sourceHtml = this.sourceHtml();
      const pagePath = this.compareService.selectedPage();
      const doormatStateSourceKey = `${pagePath}\0${sourceHtml}`;
      const cachedDoormats = pagePath ? this.doormatAnalysisService.getRetainedAnalysis(sourceHtml, pagePath) : null;
      if (this.doormatStateSourceKey !== doormatStateSourceKey) {
        this.doormatStateSourceKey = doormatStateSourceKey;
        this.doormatState.set({
          findings: cachedDoormats?.issues ?? [],
          loading: false,
          error: false,
          hasAnalysis: cachedDoormats !== null,
          isCurrent: cachedDoormats?.isCurrent ?? false
        });
      }
      if (cachedDoormats) {
        const reportKey = `${pagePath}\0${cachedDoormats.analyzedAt}`;
        if (rows.some((row) => row.id === "doormats") && reportKey !== this.autoExpandedDoormatReportKey) {
          this.autoExpandedDoormatReportKey = reportKey;
          this.expandedRows = __spreadProps(__spreadValues({}, this.expandedRows), { doormats: true });
        }
      } else {
        this.autoExpandedDoormatReportKey = "";
      }
      const cachedAnalysis = sourceHtml && pagePath ? this.alertService.getRetainedAnalysis(sourceHtml, pagePath) : null;
      if (cachedAnalysis) {
        const reportKey = `${pagePath}\0${cachedAnalysis.analyzedAt}`;
        if (rows.some((row) => row.id === "alerts") && reportKey !== this.autoExpandedReportKey) {
          this.autoExpandedReportKey = reportKey;
          this.expandedRows = __spreadProps(__spreadValues({}, this.expandedRows), { alerts: true });
        }
      } else {
        this.autoExpandedReportKey = "";
      }
      const categories = computeAlertCategories(cachedAnalysis?.issues ?? []);
      this.alertState.set({
        categories,
        maxSeverity: computeAlertMaxSeverity(cachedAnalysis?.issues ?? []),
        loading: false,
        error: false,
        hasAnalysis: cachedAnalysis !== null
      });
      this.previouslyHadAlertIssues = categories.length > 0;
      if (!rows.length) {
        this.selectedRows = [];
        this.expandedRows = {};
        return;
      }
      if (this.selectionSourceHtml !== sourceHtml) {
        this.selectionSourceHtml = sourceHtml;
        this.selectedRows = [...rows];
      } else {
        const selectedIds = new Set(this.selectedRows.map((row) => row.id));
        this.selectedRows = rows.filter((row) => selectedIds.has(row.id));
      }
      this.alertSelectAll = this.selectedRows.some((row) => row.id === "alerts");
    });
  }
  onSelectionChange(rows) {
    this.selectedRows = rows;
    this.alertSelectAll = rows.some((row) => row.id === "alerts");
  }
  onAlertStateChange(state) {
    const sortedCategories = [...state.categories].sort((left, right) => (ALERT_SEVERITY_RANK[right.severity.toLowerCase()] ?? -1) - (ALERT_SEVERITY_RANK[left.severity.toLowerCase()] ?? -1));
    const nextState = __spreadProps(__spreadValues({}, state), { categories: sortedCategories });
    const hasIssues = sortedCategories.length > 0;
    if (!this.previouslyHadAlertIssues && hasIssues && !this.selectedRows.some((row) => row.id === "alerts")) {
      this.selectedRows = [...this.rows()];
      this.alertSelectAll = true;
    }
    this.previouslyHadAlertIssues = hasIssues;
    this.alertState.set(nextState);
  }
  onDoormatStateChange(state) {
    this.doormatState.set(state);
  }
  onRowExpand(event) {
    if (event.data)
      this.triggerAnalysis(event.data.id);
  }
  onResultsCleared(reportId) {
    this.analysisSuppressed.update((suppressed) => __spreadProps(__spreadValues({}, suppressed), { [reportId]: true }));
  }
  expandAll() {
    const rows = this.rows();
    this.expandedRows = Object.fromEntries(rows.map((row) => [row.id, true]));
    rows.forEach((row) => this.triggerAnalysis(row.id));
  }
  collapseAll() {
    this.expandedRows = {};
  }
  triggerAnalysis(reportId) {
    this.analysisSuppressed.update((suppressed) => __spreadProps(__spreadValues({}, suppressed), { [reportId]: false }));
    this.analysisTriggers.update((triggers) => __spreadProps(__spreadValues({}, triggers), { [reportId]: triggers[reportId] + 1 }));
  }
  healthLabel(row) {
    return this.translate.instant(`problems.components.health.${this.healthStatus(row)}`);
  }
  healthIcon(row) {
    const status = this.healthStatus(row);
    if (status === "high")
      return "pi pi-exclamation-triangle";
    if (status === "medium")
      return "pi pi-exclamation-circle";
    if (status === "low")
      return "pi pi-times-circle";
    if (status === "ok")
      return "pi pi-check-circle";
    return "pi pi-question-circle";
  }
  healthStatus(row) {
    if (row.id === "doormats") {
      if (!this.doormatState().hasAnalysis || this.doormatState().error)
        return "unknown";
      const maximum = computeDoormatMaxSeverity(this.doormatState().findings);
      return maximum?.toLowerCase() ?? "ok";
    }
    const state = this.alertState();
    if (!state.hasAnalysis || state.error)
      return "unknown";
    if (!state.categories.length)
      return "ok";
    return state.maxSeverity?.toLowerCase() ?? "unknown";
  }
  severityChip(severity) {
    const normalized = (severity ?? "").toLowerCase();
    if (normalized === "high")
      return "chip-severe";
    if (normalized === "medium")
      return "chip-med";
    if (normalized === "low")
      return "chip-minor";
    if (normalized === "ok")
      return "chip-ok";
    return "chip-unk";
  }
  categoryI18nKey(category) {
    return getAlertCategoryI18nKey(category);
  }
  doormatIssueLabel(issueId) {
    const i18nKey = getDoormatIssueI18nKey(issueId);
    if (i18nKey)
      return this.translate.instant(i18nKey);
    return this.doormatState().findings.find((finding) => finding.issueId === issueId)?.issue || issueId;
  }
  markForTranslation() {
    marker("problems.components.alerts.title");
    marker("problems.components.doormats.title");
    marker("problems.components.health.unknown");
    marker("problems.components.health.high");
    marker("problems.components.health.medium");
    marker("problems.components.health.low");
    marker("problems.components.health.ok");
    marker("problems.alerts.categoryValue.misuse");
    marker("problems.alerts.categoryValue.tooWordy");
    marker("problems.alerts.categoryValue.genericTitles");
    marker("problems.alerts.categoryValue.unclearImpact");
    marker("problems.alerts.categoryValue.outdated");
    marker("problems.alerts.categoryValue.missingHeading");
    marker("problems.alerts.categoryValue.wrongType");
    marker("problems.alerts.categoryValue.hiddenContent");
    marker("problems.alerts.categoryValue.wrongComponent");
    marker("problems.alerts.categoryValue.tooManyLinks");
    marker("problems.alerts.categoryValue.wrongPlacement");
    marker("problems.alerts.categoryValue.alertOverload");
    marker("problems.alerts.categoryValue.lowRelevance");
    marker("problems.alerts.categoryValue.incorrectHierarchy");
    marker("problems.alerts.categoryValue.nothingActionable");
    marker("problems.alerts.categoryValue.focusOrder");
    marker("problems.alerts.categoryValue.contentClarity");
    marker("problems.alerts.categoryValue.nonTextContent");
    marker("problems.alerts.categoryValue.missingAlertSemantics");
    marker("problems.alerts.recommendation.missingAlertSemantics");
    marker("problems.alerts.categoryValue.accessibilityCode");
    marker("problems.alerts.categoryValue.noIssues");
    marker("problems.alerts.severityValue.high");
    marker("problems.alerts.severityValue.medium");
    marker("problems.alerts.severityValue.low");
    marker("problems.alerts.severityValue.notApplicable");
    marker("problems.alerts.severityValue.unknown");
  }
  static \u0275fac = function DesignComponentsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DesignComponentsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DesignComponentsComponent, selectors: [["aida-design-components"]], inputs: { beforeContent: [1, "beforeContent"], afterContent: [1, "afterContent"] }, decls: 3, vars: 1, consts: [["dataKey", "id", "expandableRows", "", "selectionMode", "multiple", "styleClass", "p-datatable-sm component-guidance-table", 3, "selection", "expandedRowKeys", "value"], ["severity", "info", 3, "text"], ["dataKey", "id", "expandableRows", "", "selectionMode", "multiple", "styleClass", "p-datatable-sm component-guidance-table", 3, "selectionChange", "onRowExpand", "selection", "expandedRowKeys", "value"], ["pTemplate", "caption"], ["pTemplate", "header"], ["pTemplate", "body"], ["pTemplate", "expandedrow"], [1, "caption-actions"], ["icon", "pi pi-plus", "severity", "secondary", "text", "", 3, "click", "label"], ["icon", "pi pi-minus", "severity", "secondary", "text", "", 3, "click", "label"], [1, "toggle-col"], [1, "sr-only"], [1, "checkbox-col"], [3, "pSelectableRow"], ["pButton", "", "type", "button", 1, "p-button-text", "p-button-rounded", "p-button-plain", 3, "pRowToggler"], ["aria-hidden", "true", 1, "pi", 3, "ngClass"], [3, "value"], ["rel", "noopener noreferrer", "target", "_blank", 3, "href"], [3, "icon", "label", "styleClass"], [1, "text-danger"], [1, "chip-list"], [1, "muted"], ["aria-hidden", "true", 1, "pi", "pi-spinner", "pi-spin"], [3, "label", "styleClass"], ["colspan", "6"], [1, "p-3"], [3, "analysisTrigger", "pagePath", "preferredModel", "selectAll", "sourceHtml"], [3, "analysisTrigger", "pagePath", "pageUrl", "preferredModel", "sourceHtml", "sourceVersion"], [3, "resultsCleared", "stateChange", "analysisTrigger", "pagePath", "preferredModel", "selectAll", "sourceHtml"], [3, "resultsCleared", "stateChange", "analysisTrigger", "pagePath", "pageUrl", "preferredModel", "sourceHtml", "sourceVersion"]], template: function DesignComponentsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, DesignComponentsComponent_Conditional_0_Template, 5, 3, "p-table", 0)(1, DesignComponentsComponent_Conditional_1_Template, 2, 3, "p-message", 1)(2, DesignComponentsComponent_Conditional_2_Template, 2, 3, "p-message", 1);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.rows().length ? 0 : ctx.sourceHtml() ? 1 : 2);
    }
  }, dependencies: [CommonModule, NgClass, ButtonModule, ButtonDirective, Button, PrimeTemplate, ChipModule, Chip, MessageModule, Message, TableModule, Table, SelectableRow, RowToggler, TableCheckbox, TableHeaderCheckbox, AlertsComponent, DoormatsComponent, TranslatePipe], styles: ["\n.caption-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.5rem;\n}\n.toggle-col[_ngcontent-%COMP%], \n.checkbox-col[_ngcontent-%COMP%] {\n  width: 4rem;\n  padding-inline: 0.25rem;\n  text-align: center;\n  white-space: nowrap;\n}\n.chip-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.25rem;\n}\n.muted[_ngcontent-%COMP%] {\n  color: var(--p-text-muted-color);\n  font-size: 0.875rem;\n}\n.text-danger[_ngcontent-%COMP%] {\n  color: #b91c1c;\n  font-weight: 600;\n}\n[_nghost-%COMP%]     .component-guidance-table .p-datatable-tbody > tr > td, \n[_nghost-%COMP%]     .component-guidance-table .p-datatable-thead > tr > th {\n  vertical-align: top;\n  white-space: normal;\n}\n[_nghost-%COMP%]     .chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.15rem 0.55rem;\n  border: 1px solid transparent;\n  border-radius: 9999px;\n  font-weight: 500;\n  line-height: 1.1;\n}\n[_nghost-%COMP%]     .chip-severe {\n  color: #b91c1c;\n  background: #fee2e2;\n  border-color: #fecaca;\n}\n[_nghost-%COMP%]     .chip-med {\n  color: #9a4a00;\n  background: #fde7c3;\n  border-color: #f9d29b;\n}\n[_nghost-%COMP%]     .chip-minor {\n  color: #92400e;\n  background: #fef3c7;\n  border-color: #fde68a;\n}\n[_nghost-%COMP%]     .chip-ok {\n  color: #166534;\n  background: #dcfce7;\n  border-color: #86efac;\n}\n[_nghost-%COMP%]     .chip-unk {\n  color: #334155;\n  background: #e5e7eb;\n  border-color: #cbd5e1;\n}\n.sr-only[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}\n/*# sourceMappingURL=design-components.component-WVMIONRL.css.map */"], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DesignComponentsComponent, [{
    type: Component,
    args: [{ selector: "aida-design-components", imports: [CommonModule, TranslatePipe, ButtonModule, ChipModule, MessageModule, TableModule, AlertsComponent, DoormatsComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `@if (rows().length) {
  <p-table
    [(selection)]="selectedRows"
    [expandedRowKeys]="expandedRows"
    [value]="rows()"
    (onRowExpand)="onRowExpand($event)"
    (selectionChange)="onSelectionChange($event)"
    dataKey="id"
    expandableRows
    selectionMode="multiple"
    styleClass="p-datatable-sm component-guidance-table"
  >
    <ng-template pTemplate="caption">
      <div class="caption-actions">
        <p-button [label]="'problems.components.expandAll' | translate" (click)="expandAll()" icon="pi pi-plus" severity="secondary" text />
        <p-button [label]="'problems.components.collapseAll' | translate" (click)="collapseAll()" icon="pi pi-minus" severity="secondary" text />
      </div>
    </ng-template>

    <ng-template pTemplate="header">
      <tr>
        <th class="toggle-col">
          <span class="sr-only">{{ 'common.expandCollapse' | translate }}</span>
        </th>
        <th class="checkbox-col"><p-tableHeaderCheckbox /></th>
        <th>{{ 'problems.components.index' | translate }}</th>
        <th>{{ 'problems.components.guidance' | translate }}</th>
        <th>{{ 'problems.components.health' | translate }}</th>
        <th>{{ 'problems.components.painPoints' | translate }}</th>
      </tr>
    </ng-template>

    <ng-template let-expanded="expanded" let-row pTemplate="body">
      <tr [pSelectableRow]="row">
        <td class="toggle-col">
          <button [attr.aria-label]="'common.expandCollapse' | translate" [pRowToggler]="row" class="p-button-text p-button-rounded p-button-plain" pButton type="button">
            <i [ngClass]="{ 'pi-chevron-down': expanded, 'pi-chevron-right': !expanded }" class="pi" aria-hidden="true"></i>
          </button>
        </td>
        <td class="checkbox-col"><p-tableCheckbox [value]="row" /></td>
        <td>{{ row.order }}</td>
        <td>
          <a [href]="row.guidanceUrl" rel="noopener noreferrer" target="_blank">{{ row.componentKey | translate }}</a>
        </td>
        <td>
          <p-chip [icon]="healthIcon(row)" [label]="healthLabel(row)" [styleClass]="'chip ' + severityChip(healthStatus(row))" />
        </td>
        <td>
          @if ((row.id === 'alerts' && alertState().loading) || (row.id === 'doormats' && doormatState().loading)) {
            <span><i class="pi pi-spinner pi-spin" aria-hidden="true"></i> {{ (row.id === 'alerts' ? 'problems.components.analyzing' : 'problems.components.analyzingDoormats') | translate }}</span>
          } @else if ((row.id === 'alerts' && alertState().error) || (row.id === 'doormats' && doormatState().error)) {
            <span class="text-danger">{{ 'problems.components.aiError' | translate }}</span>
          } @else if (row.id === 'alerts' && alertState().categories.length) {
            <div class="chip-list">
              @for (category of alertState().categories; track category.label) {
                <p-chip [label]="categoryI18nKey(category.label) | translate" [styleClass]="'chip ' + severityChip(category.severity)" />
              }
            </div>
          } @else if (row.id === 'doormats' && doormatCategories().length) {
            <div class="chip-list">
              @for (category of doormatCategories(); track category.issueId) {
                <p-chip [label]="doormatIssueLabel(category.issueId)" [styleClass]="'chip ' + severityChip(category.severity)" />
              }
            </div>
          } @else if ((row.id === 'alerts' && alertState().hasAnalysis) || (row.id === 'doormats' && doormatState().hasAnalysis)) {
            <span class="muted">{{ 'problems.components.noPainPoints' | translate }}</span>
          } @else if (row.id === 'doormats') {
            <span class="muted">{{ 'problems.components.expandDoormats' | translate }}</span>
          } @else {
            <span class="muted">{{ 'problems.components.expandAlerts' | translate }}</span>
          }
        </td>
      </tr>
    </ng-template>

    <ng-template let-row pTemplate="expandedrow">
      <tr>
        <td colspan="6">
          <div class="p-3">
            @if (row.id === 'alerts') {
              <aida-alerts
                [analysisTrigger]="effectiveAnalysisTriggers().alerts"
                [pagePath]="compareService.selectedPage()"
                [preferredModel]="compareService.selectedModel()"
                [selectAll]="alertSelectAll"
                [sourceHtml]="sourceHtml()"
                (resultsCleared)="onResultsCleared('alerts')"
                (stateChange)="onAlertStateChange($event)"
              />
            } @else if (row.id === 'doormats') {
              <aida-doormat-problems
                [analysisTrigger]="effectiveAnalysisTriggers().doormats"
                [pagePath]="compareService.selectedPage()"
                [pageUrl]="destinationBaseUrl()"
                [preferredModel]="compareService.selectedModel()"
                [sourceHtml]="sourceHtml()"
                [sourceVersion]="sourceVersion()"
                (resultsCleared)="onResultsCleared('doormats')"
                (stateChange)="onDoormatStateChange($event)"
              />
            }
          </div>
        </td>
      </tr>
    </ng-template>
  </p-table>
} @else if (sourceHtml()) {
  <p-message [text]="'problems.components.noneFound' | translate" severity="info" />
} @else {
  <p-message [text]="'problems.alerts.noPage' | translate" severity="info" />
}
`, styles: ["/* src/app/components/compare/compare-problems/design-components/design-components.component.css */\n.caption-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.5rem;\n}\n.toggle-col,\n.checkbox-col {\n  width: 4rem;\n  padding-inline: 0.25rem;\n  text-align: center;\n  white-space: nowrap;\n}\n.chip-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.25rem;\n}\n.muted {\n  color: var(--p-text-muted-color);\n  font-size: 0.875rem;\n}\n.text-danger {\n  color: #b91c1c;\n  font-weight: 600;\n}\n:host ::ng-deep .component-guidance-table .p-datatable-tbody > tr > td,\n:host ::ng-deep .component-guidance-table .p-datatable-thead > tr > th {\n  vertical-align: top;\n  white-space: normal;\n}\n:host ::ng-deep .chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.15rem 0.55rem;\n  border: 1px solid transparent;\n  border-radius: 9999px;\n  font-weight: 500;\n  line-height: 1.1;\n}\n:host ::ng-deep .chip-severe {\n  color: #b91c1c;\n  background: #fee2e2;\n  border-color: #fecaca;\n}\n:host ::ng-deep .chip-med {\n  color: #9a4a00;\n  background: #fde7c3;\n  border-color: #f9d29b;\n}\n:host ::ng-deep .chip-minor {\n  color: #92400e;\n  background: #fef3c7;\n  border-color: #fde68a;\n}\n:host ::ng-deep .chip-ok {\n  color: #166534;\n  background: #dcfce7;\n  border-color: #86efac;\n}\n:host ::ng-deep .chip-unk {\n  color: #334155;\n  background: #e5e7eb;\n  border-color: #cbd5e1;\n}\n.sr-only {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}\n/*# sourceMappingURL=design-components.component-WVMIONRL.css.map */\n"] }]
  }], () => [], { beforeContent: [{ type: Input, args: [{ isSignal: true, alias: "beforeContent", required: false }] }], afterContent: [{ type: Input, args: [{ isSignal: true, alias: "afterContent", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DesignComponentsComponent, { className: "DesignComponentsComponent", filePath: "src/app/components/compare/compare-problems/design-components/design-components.component.ts", lineNumber: 42 });
})();

// src/app/components/compare/compare-problems/compare-problems.component.ts
var _c05 = ["languages"];
var _c13 = ["data"];
var _c23 = ["components"];
var _c32 = ["links"];
var _forTrack03 = ($index, $item) => $item.key;
function CompareProblemsComponent_For_2_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tool_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(tool_r2.description);
  }
}
function CompareProblemsComponent_For_2_Conditional_0_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function CompareProblemsComponent_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-accordion-panel", 5)(1, "p-accordion-header")(2, "div", 6)(3, "span", 7);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(7, CompareProblemsComponent_For_2_Conditional_0_Conditional_7_Template, 2, 1, "p", 8);
    \u0275\u0275elementStart(8, "p-accordion-content");
    \u0275\u0275template(9, CompareProblemsComponent_For_2_Conditional_0_ng_container_9_Template, 1, 0, "ng-container", 9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tool_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("value", tool_r2.key);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(tool_r2.icon);
    \u0275\u0275advance();
    \u0275\u0275classProp("text-red", !tool_r2.visible);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(tool_r2.header);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.isPanelOpen(tool_r2.key) ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", tool_r2.template);
  }
}
function CompareProblemsComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, CompareProblemsComponent_For_2_Conditional_0_Template, 10, 7, "p-accordion-panel", 5);
  }
  if (rf & 2) {
    const tool_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(tool_r2.visible || !ctx_r2.production ? 0 : -1);
  }
}
function CompareProblemsComponent_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "aida-compare-languages", 10);
  }
  if (rf & 2) {
    \u0275\u0275property("summaryMode", true);
  }
}
function CompareProblemsComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "aida-compare-page-data");
  }
}
function CompareProblemsComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "aida-design-components", 11);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("afterContent", ctx_r2.afterContent())("beforeContent", ctx_r2.beforeContent());
  }
}
function CompareProblemsComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "LINKS");
    \u0275\u0275elementEnd();
  }
}
var CompareProblemsComponent = class _CompareProblemsComponent {
  translate = inject(TranslateService);
  alertService = inject(AlertService);
  doormatAnalysisService = inject(DoormatAnalysisService);
  compareService = inject(CompareService);
  production = environment.production;
  autoOpenedReportKey = "";
  // Inputs
  beforeContent = input(...ngDevMode ? [void 0, { debugName: "beforeContent" }] : (
    /* istanbul ignore next */
    []
  ));
  afterContent = input(...ngDevMode ? [void 0, { debugName: "afterContent" }] : (
    /* istanbul ignore next */
    []
  ));
  // Template references
  languageTemplate = viewChild.required("languages");
  dataTemplate = viewChild.required("data");
  componentsTemplate = viewChild.required("components");
  linksTemplate = viewChild.required("links");
  constructor() {
    effect(() => {
      const html = (this.afterContent() ?? this.beforeContent())?.html ?? "";
      const pagePath = this.compareService.selectedPage();
      const alertReport = html && pagePath ? this.alertService.getRetainedAnalysis(html, pagePath) : null;
      const doormatReport = html && pagePath ? this.doormatAnalysisService.getRetainedAnalysis(html, pagePath) : null;
      if (!alertReport && !doormatReport) {
        this.autoOpenedReportKey = "";
        return;
      }
      const reportKey = `${pagePath}\0${alertReport?.analyzedAt ?? ""}\0${doormatReport?.analyzedAt ?? ""}`;
      if (reportKey === this.autoOpenedReportKey)
        return;
      this.autoOpenedReportKey = reportKey;
      this.openPanel("components");
    });
  }
  // Accordion content
  get tools() {
    return [
      {
        key: "languages",
        header: this.translate.instant("languages._title"),
        description: this.translate.instant("languages.description"),
        template: this.languageTemplate(),
        icon: "language",
        visible: true
      },
      {
        key: "data",
        header: this.translate.instant("problems.data.header"),
        description: this.translate.instant("problems.data.description"),
        template: this.dataTemplate(),
        icon: "analytics",
        visible: false
      },
      {
        key: "components",
        header: this.translate.instant("problems.components.header"),
        description: this.translate.instant("problems.components.description"),
        template: this.componentsTemplate(),
        icon: "draw",
        visible: true
      },
      {
        key: "links",
        header: this.translate.instant("problems.links.header"),
        description: this.translate.instant("problems.links.description"),
        template: this.linksTemplate(),
        icon: "link",
        visible: false
      }
    ];
  }
  // Track & toggle open accordion panels
  activePanels = [];
  isPanelOpen(panelKey) {
    return this.activePanels.includes(panelKey);
  }
  openPanel(panelKey) {
    if (this.isPanelOpen(panelKey))
      return;
    this.activePanels = [...this.activePanels, panelKey];
  }
  static \u0275fac = function CompareProblemsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CompareProblemsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CompareProblemsComponent, selectors: [["aida-compare-problems"]], viewQuery: function CompareProblemsComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.languageTemplate, _c05, 5)(ctx.dataTemplate, _c13, 5)(ctx.componentsTemplate, _c23, 5)(ctx.linksTemplate, _c32, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(4);
    }
  }, inputs: { beforeContent: [1, "beforeContent"], afterContent: [1, "afterContent"] }, decls: 11, vars: 2, consts: [["languages", ""], ["data", ""], ["components", ""], ["links", ""], [1, "flex", "flex-column", "gap-3", 3, "valueChange", "value", "multiple"], [1, "border-1", "surface-border", 3, "value"], [1, "flex", "align-items-center", "gap-2"], [1, "material-icons-outlined", "text-primary", "text-3xl"], [1, "mt-0", "ml-4", "text-color-secondary"], [4, "ngTemplateOutlet"], [3, "summaryMode"], [3, "afterContent", "beforeContent"]], template: function CompareProblemsComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "p-accordion", 4);
      \u0275\u0275twoWayListener("valueChange", function CompareProblemsComponent_Template_p_accordion_valueChange_0_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.activePanels, $event) || (ctx.activePanels = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275repeaterCreate(1, CompareProblemsComponent_For_2_Template, 1, 1, null, null, _forTrack03);
      \u0275\u0275elementEnd();
      \u0275\u0275template(3, CompareProblemsComponent_ng_template_3_Template, 1, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(5, CompareProblemsComponent_ng_template_5_Template, 1, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(7, CompareProblemsComponent_ng_template_7_Template, 1, 2, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(9, CompareProblemsComponent_ng_template_9_Template, 2, 0, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      \u0275\u0275twoWayProperty("value", ctx.activePanels);
      \u0275\u0275property("multiple", true);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.tools);
    }
  }, dependencies: [CommonModule, NgTemplateOutlet, AccordionModule, Accordion, AccordionPanel, AccordionHeader, AccordionContent, CompareLanguagesComponent, ComparePageDataComponent, DesignComponentsComponent], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CompareProblemsComponent, [{
    type: Component,
    args: [{ selector: "aida-compare-problems", imports: [CommonModule, AccordionModule, CompareLanguagesComponent, ComparePageDataComponent, DesignComponentsComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: '<p-accordion [(value)]="activePanels" [multiple]="true" class="flex flex-column gap-3">\n  @for (tool of tools; track tool.key) {\n    @if (tool.visible || !production) {\n      <p-accordion-panel [value]="tool.key" class="border-1 surface-border">\n        <p-accordion-header>\n          <div class="flex align-items-center gap-2">\n            <span class="material-icons-outlined text-primary text-3xl">{{ tool.icon }}</span>\n            <span [class.text-red]="!tool.visible">{{ tool.header }}</span>\n          </div>\n        </p-accordion-header>\n        @if (!isPanelOpen(tool.key)) {\n          <p class="mt-0 ml-4 text-color-secondary">{{ tool.description }}</p>\n        }\n        <p-accordion-content>\n          <ng-container *ngTemplateOutlet="tool.template" />\n        </p-accordion-content>\n      </p-accordion-panel>\n    }\n  }\n</p-accordion>\n\n<ng-template #languages>\n  <aida-compare-languages [summaryMode]="true" />\n</ng-template>\n\n<ng-template #data>\n  <aida-compare-page-data />\n</ng-template>\n\n<ng-template #components>\n  <aida-design-components [afterContent]="afterContent()" [beforeContent]="beforeContent()" />\n</ng-template>\n\n<ng-template #links>\n  <p>LINKS</p>\n</ng-template>\n' }]
  }], () => [], { beforeContent: [{ type: Input, args: [{ isSignal: true, alias: "beforeContent", required: false }] }], afterContent: [{ type: Input, args: [{ isSignal: true, alias: "afterContent", required: false }] }], languageTemplate: [{ type: ViewChild, args: ["languages", { isSignal: true }] }], dataTemplate: [{ type: ViewChild, args: ["data", { isSignal: true }] }], componentsTemplate: [{ type: ViewChild, args: ["components", { isSignal: true }] }], linksTemplate: [{ type: ViewChild, args: ["links", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CompareProblemsComponent, { className: "CompareProblemsComponent", filePath: "src/app/components/compare/compare-problems/compare-problems.component.ts", lineNumber: 25 });
})();

// src/app/services/topic-ia.service.ts
var TopicIaService = class _TopicIaService {
  fetchService = inject(FetchService);
  updService = inject(UpdService);
  skipFormsAndPubs = /* @__PURE__ */ new Set([
    "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms.html",
    "https://www.canada.ca/fr/agence-revenu/services/formulaires-publications/formulaires.html",
    "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications.html",
    "https://www.canada.ca/fr/agence-revenu/services/formulaires-publications/publications.html"
  ]);
  buildIaTree(rootUrl, depth, options) {
    return __async(this, null, function* () {
      const normalizedRoot = this.normalizeUrl(rootUrl);
      const brokenLinks = [];
      const state = { total: 1, processed: 0, rootBreadcrumb: [], dropdownOptionUrls: /* @__PURE__ */ new Set() };
      options?.onStart?.(state.total);
      try {
        const tree = yield this.buildIaTreeInternal([normalizedRoot], depth + 1, void 0, state, brokenLinks, options);
        if (!this.updService.hasData())
          yield this.updService.fetchData();
        this.applyVisits(tree);
        const result = {
          rootUrl: normalizedRoot,
          depth,
          tree,
          breadcrumb: state.rootBreadcrumb,
          brokenLinks,
          suggestedSections: this.buildSuggestedSections(tree),
          visitsLoaded: this.updService.hasData(),
          crawledAt: (/* @__PURE__ */ new Date()).toISOString()
        };
        return result;
      } finally {
        options?.onDone?.();
      }
    });
  }
  getVisitsForUrl(url) {
    return this.getVisits(url);
  }
  buildIaTreeInternal(_0, _1, _2, _3, _4, _5) {
    return __async(this, arguments, function* (urls, depth, parentUrl, state, brokenLinks, options, dropdownOptionCounts = /* @__PURE__ */ new Map()) {
      if (depth <= 0)
        return [];
      const nodes = [];
      for (const url of urls) {
        if (state.dropdownOptionUrls.has(this.normalizeUrl(url)))
          continue;
        const metadata = yield this.getPageMetadata(url);
        state.processed += 1;
        options?.onProgress?.(state.processed, state.total);
        if (metadata.status !== 200) {
          brokenLinks.push({ parentUrl, url, status: metadata.status });
          nodes.push({
            label: url,
            data: {
              h1: url,
              url,
              originalParent: parentUrl,
              httpStatus: metadata.status,
              finalUrl: metadata.finalUrl
            },
            expanded: false,
            children: []
          });
          continue;
        }
        metadata.dropdownOptionUrls.forEach((dropdownUrl) => state.dropdownOptionUrls.add(dropdownUrl));
        if (!parentUrl)
          state.rootBreadcrumb = metadata.breadcrumb;
        if (parentUrl && this.normalizeUrl(metadata.breadcrumb.at(-1)?.url ?? "") !== this.normalizeUrl(parentUrl))
          continue;
        const node = {
          label: metadata.h1 || url,
          data: {
            h1: metadata.h1 || url,
            url,
            originalParent: parentUrl,
            dropdownOptionCount: dropdownOptionCounts.get(this.normalizeUrl(url)),
            alternateLanguageUrl: metadata.alternateLanguageUrl,
            finalUrl: metadata.finalUrl
          },
          expanded: true,
          children: []
        };
        if (metadata.links.length && depth > 1) {
          const limit = this.skipFormsAndPubs.has(url) ? 5 : metadata.links.length;
          const links = metadata.links.filter((link) => !state.dropdownOptionUrls.has(this.normalizeUrl(link))).slice(0, limit);
          state.total += links.length;
          options?.onProgress?.(state.processed, state.total);
          node.children = yield this.buildIaTreeInternal(links, depth - 1, url, state, brokenLinks, options, metadata.dropdownOptionCounts);
        }
        nodes.push(node);
      }
      return nodes;
    });
  }
  verifyLiveCounterpart(url, language) {
    return __async(this, null, function* () {
      const source = yield this.getPageMetadata(url);
      if (source.status !== 200 || !source.alternateLanguageUrl)
        return null;
      const target = yield this.getPageMetadata(source.alternateLanguageUrl);
      if (target.status !== 200 || !new URL(target.finalUrl).pathname.startsWith(`/${language}/`))
        return null;
      return {
        sourceFinalUrl: source.finalUrl,
        counterpart: {
          url: source.alternateLanguageUrl,
          finalUrl: target.finalUrl,
          alternateLanguageUrl: source.finalUrl,
          h1: target.h1 || target.finalUrl,
          visits: this.getVisitsForUrl(target.finalUrl) ?? void 0
        }
      };
    });
  }
  getPageMetadata(url) {
    return __async(this, null, function* () {
      try {
        const response = yield this.fetchService.fetchContentAndStatus(url, "prod", 1, "none", true);
        if (response.status !== 200)
          return {
            h1: "",
            breadcrumb: [],
            links: [],
            dropdownOptionCounts: /* @__PURE__ */ new Map(),
            dropdownOptionUrls: /* @__PURE__ */ new Set(),
            status: response.status || 0,
            finalUrl: response.finalUrl || url
          };
        const doc = response.doc;
        const h1 = Array.from(doc.querySelectorAll("h1")).map((heading) => heading.textContent?.trim() ?? "").filter(Boolean).join(" / ");
        const breadcrumb = Array.from(doc.querySelectorAll(".breadcrumb li a[href]")).map((anchor) => {
          const breadcrumbUrl = this.resolveHttpUrl(anchor.getAttribute("href") ?? "", response.finalUrl);
          if (!breadcrumbUrl)
            return null;
          return {
            label: anchor.textContent?.trim() || breadcrumbUrl,
            url: breadcrumbUrl
          };
        }).filter((value) => !!value);
        const root = doc.querySelector("main");
        const rootUrl = new URL(response.finalUrl || url);
        const oppositeLanguage = rootUrl.pathname.startsWith("/fr/") ? "en" : "fr";
        const alternateLink = doc.querySelector(`link[rel="alternate"][hreflang|="${oppositeLanguage}"][href]`) ?? doc.querySelector(`#wb-lng a[lang|="${oppositeLanguage}"][href]`);
        const alternateLanguageUrl = alternateLink ? this.resolveHttpUrl(alternateLink.getAttribute("href") ?? "", response.finalUrl || url) ?? void 0 : void 0;
        const dropdownOptionCounts = /* @__PURE__ */ new Map();
        const dropdownOptionUrls = /* @__PURE__ */ new Set();
        root?.querySelectorAll(".wb-fieldflow").forEach((fieldflow) => {
          const item = fieldflow.closest(".col-lg-4, .col-md-6, li");
          const primaryLink = item?.querySelector("h2 a[href], h3 a[href]");
          const primaryUrl = primaryLink ? this.resolveHttpUrl(primaryLink.getAttribute("href") ?? "", response.finalUrl || url) : null;
          const optionUrls = Array.from(fieldflow.querySelectorAll("a[href]")).map((anchor) => this.resolveHttpUrl(anchor.getAttribute("href") ?? "", response.finalUrl || url)).filter((optionUrl) => !!optionUrl);
          optionUrls.forEach((optionUrl) => dropdownOptionUrls.add(this.normalizeUrl(optionUrl)));
          const optionCount = optionUrls.length;
          if (primaryUrl && optionCount) {
            const key = this.normalizeUrl(primaryUrl);
            dropdownOptionCounts.set(key, (dropdownOptionCounts.get(key) ?? 0) + optionCount);
          }
        });
        const links = root ? Array.from(new Set(Array.from(root.querySelectorAll("a[href]")).filter((anchor) => !anchor.closest(".wb-fieldflow")).map((anchor) => this.resolveHttpUrl(anchor.getAttribute("href") ?? "", response.finalUrl || url)).filter((value) => !!value).filter((value) => !dropdownOptionUrls.has(this.normalizeUrl(value))).filter((value) => {
          const candidate = new URL(value);
          return candidate.origin === rootUrl.origin && this.normalizeUrl(value) !== this.normalizeUrl(response.finalUrl || url);
        }))) : [];
        return { h1, breadcrumb, links, dropdownOptionCounts, dropdownOptionUrls, status: response.status, alternateLanguageUrl, finalUrl: response.finalUrl || url };
      } catch (e) {
        return { h1: "", breadcrumb: [], links: [], dropdownOptionCounts: /* @__PURE__ */ new Map(), dropdownOptionUrls: /* @__PURE__ */ new Set(), status: 0, finalUrl: url };
      }
    });
  }
  resolveHttpUrl(href, baseUrl) {
    if (!href || href.startsWith("#"))
      return null;
    try {
      const resolved = new URL(href, baseUrl);
      if (resolved.protocol !== "https:" && resolved.protocol !== "http:")
        return null;
      resolved.hash = "";
      return resolved.toString();
    } catch (e) {
      return null;
    }
  }
  applyVisits(nodes) {
    for (const node of nodes) {
      const visits = this.getVisits(node.data?.url);
      if (visits !== null && node.data)
        node.data.visits = visits;
      if (node.children?.length)
        this.applyVisits(node.children);
    }
  }
  buildSuggestedSections(tree) {
    const root = tree[0];
    const doormats = (root?.children ?? []).map((node) => this.cloneSuggestionNode(node));
    const deeper = [];
    const seen = /* @__PURE__ */ new Set();
    const collect = (nodes) => {
      for (const node of nodes) {
        const key = this.normalizeUrl(node.data?.url ?? "");
        if (key && !seen.has(key)) {
          seen.add(key);
          deeper.push(this.cloneSuggestionNode(node));
        }
        if (node.children?.length)
          collect(node.children);
      }
    };
    for (const child of root?.children ?? [])
      collect(child.children ?? []);
    const mostRequested = deeper.filter((node) => node.data?.visits !== void 0).sort((a, b) => (b.data?.visits ?? 0) - (a.data?.visits ?? 0)).slice(0, 6);
    const mostRequestedUrls = new Set(mostRequested.map((node) => this.normalizeUrl(node.data?.url ?? "")));
    const notSuggested = deeper.filter((node) => !mostRequestedUrls.has(this.normalizeUrl(node.data?.url ?? ""))).sort((a, b) => (b.data?.visits ?? -1) - (a.data?.visits ?? -1));
    return [
      { key: "mostRequested", nodes: mostRequested },
      { key: "doormats", nodes: doormats },
      { key: "focusOn", nodes: [] },
      { key: "features", nodes: [] },
      { key: "notSuggested", nodes: notSuggested }
    ];
  }
  cloneSuggestionNode(node) {
    return {
      label: node.label,
      data: node.data ? __spreadValues({}, node.data) : void 0,
      expanded: false,
      children: []
    };
  }
  getVisits(url) {
    if (!url)
      return null;
    const visits = this.updService.findVisitsByUrl(this.normalizeUrl(url).replace(/^https?:\/\//i, ""));
    return visits >= 0 ? visits : null;
  }
  normalizeUrl(url) {
    try {
      const normalized = new URL(url);
      normalized.hash = "";
      normalized.search = "";
      if (normalized.hostname.toLowerCase() === "www.canada.ca" && normalized.pathname.startsWith("/content/canadasite/")) {
        normalized.pathname = normalized.pathname.slice("/content/canadasite".length);
      }
      return normalized.toString().replace(/\/$/, "");
    } catch (e) {
      return url.trim().split(/[?#]/, 1)[0].replace(/\/$/, "");
    }
  }
  static \u0275fac = function TopicIaService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TopicIaService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TopicIaService, factory: _TopicIaService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TopicIaService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/common/intro-placeholder.config.ts
var MISSING_INTRODUCTION_PLACEHOLDER_KEY = marker("editPages.templates.topicIa.missingIntroductionPlaceholder");
var MISSING_INTRODUCTION_PLACEHOLDER_ATTRIBUTE = "data-aida-placeholder";
var MISSING_INTRODUCTION_PLACEHOLDER_VALUE = "missing-introduction";

// src/app/common/topic-page.config.ts
var TOPIC_PAGE_SECTION_LIMITS = {
  features: 3,
  mostRequested: 6
};

// src/app/services/topic-page-generator.service.ts
var TopicPageGeneratorService = class _TopicPageGeneratorService {
  translate = inject(TranslateService);
  usesMetadataIntroduction(sourceHtml, metadataIntroduction) {
    if (!metadataIntroduction.trim())
      return false;
    const source = new DOMParser().parseFromString(sourceHtml, "text/html");
    return !extractIntroductionParagraphs(source).length;
  }
  generate(sourceHtml, plan, metadataIntroduction = "") {
    const source = new DOMParser().parseFromString(sourceHtml, "text/html");
    const sourceMain = source.querySelector("main");
    const language = plan.sourceLanguage;
    const section = (key) => (plan.sections.find((item) => item.key === key)?.items ?? []).filter((item) => item.httpStatus === void 0);
    const heading = this.headingHtml(source);
    const intro = this.introHtml(source, metadataIntroduction);
    const rescueLinks = this.rescueLinksHtml(source);
    const alerts = this.alertsHtml(source);
    const pageDetails = source.querySelector(".pagedetails")?.outerHTML ?? "";
    const mostRequested = this.mostRequestedHtml(section("mostRequested").slice(0, TOPIC_PAGE_SECTION_LIMITS.mostRequested), language);
    const doormats = this.doormatsHtml(section("doormats").slice(0, 9), language, this.fieldflowHtmlByUrl(source, plan.rootUrl));
    const focusOn = this.focusOnHtml(section("focusOn").slice(0, 6), language);
    const featureItems = section("features").slice(0, TOPIC_PAGE_SECTION_LIMITS.features);
    const allowSocial = plan.includeSocialMedia === true;
    const allowContributor = this.shouldIncludeContributor(plan);
    const inlineSocial = featureItems.length > 0 && featureItems.length <= 2 && allowSocial;
    const features = this.featuresHtml(featureItems, language, source, inlineSocial, plan.rootUrl);
    const footer = this.topicFooterHtml(language, allowContributor, allowSocial && !inlineSocial);
    const hasAlerts = !!alerts.trim();
    const showHeroImage = plan.includeHeroImage !== false && !hasAlerts;
    const body = [
      '<div class="container">',
      '  <div class="row">',
      `    <div class="${showHeroImage ? "col-md-6" : "col-md-12"}">`,
      this.indent(heading, 6),
      this.indent(rescueLinks, 6),
      this.indent(alerts, 6),
      '      <div class="gc-srvinfo">',
      this.indent(intro, 8),
      "      </div>",
      "    </div>",
      showHeroImage ? this.indent(this.heroImageHtml(source), 4) : "",
      "  </div>",
      "</div>",
      mostRequested,
      '<div class="container">',
      this.indent(doormats, 2),
      "</div>",
      focusOn,
      features,
      footer,
      pageDetails
    ].filter((line) => line.trim()).join("\n");
    if (!sourceMain)
      return body;
    const attributes = Array.from(sourceMain.attributes).map((attribute) => {
      if (attribute.name !== "class")
        return ` ${attribute.name}="${this.escapeAttribute(attribute.value)}"`;
      const classes2 = attribute.value.split(/\s+/).filter((className) => className && className !== "container").join(" ");
      return classes2 ? ` class="${this.escapeAttribute(classes2)}"` : "";
    }).join("");
    return `<main${attributes}>
${this.indent(body, 2)}
</main>`;
  }
  mostRequestedHtml(items, language) {
    if (!items.length)
      return "";
    return [
      '<section class="gc-most-requested">',
      '  <div class="container">',
      `    <h2 class="h3">${language === "fr" ? "En demande" : "Most requested"}</h2>`,
      "    <ul>",
      ...items.map((item) => `      ${this.listItem(item)}`),
      "    </ul>",
      "  </div>",
      "</section>"
    ].join("\n");
  }
  doormatsHtml(items, language, fieldflowByUrl) {
    const cards = items.length ? items.map((item) => this.doormatItem(item, fieldflowByUrl)).join("\n") : this.doormatItem({
      label: language === "fr" ? "[Aucun service disponible]" : "[No services available]",
      url: "#",
      description: language === "fr" ? "D\xE9crivez les renseignements ou les t\xE2ches disponibles" : "Describe the available information or tasks"
    }, fieldflowByUrl);
    return [
      '<section class="gc-srvinfo">',
      `  <h2 class="wb-inv">${language === "fr" ? "Services et renseignements" : "Services and information"}</h2>`,
      '  <div class="row wb-eqht-grd">',
      this.indent(cards, 4),
      "  </div>",
      "</section>"
    ].join("\n");
  }
  focusOnHtml(items, language) {
    if (!items.length)
      return "";
    return [
      '<div class="well well-sm brdr-0 brdr-rds-0 mrgn-tp-lg">',
      '  <div class="container">',
      `    <h2 class="mrgn-tp-md h3">${language === "fr" ? "En relief" : "Focus on"}</h2>`,
      '    <ul class="mrgn-tp-md mrgn-bttm-md colcount-md-2 lead">',
      ...items.map((item) => `      ${this.listItem(item)}`),
      "    </ul>",
      "  </div>",
      "</div>"
    ].join("\n");
  }
  featuresHtml(items, language, source, inlineSocial, baseUrl) {
    if (!items.length)
      return "";
    const heading = language === "fr" ? "En vedette" : items.length === 1 ? "Featured" : "Features";
    const imageByUrl = this.featureImageMap(source, baseUrl);
    if (items.length === 1) {
      const socialColumn = inlineSocial ? this.socialFeatureColumn(language) : '<div class="col-lg-4 col-sm-6"></div>';
      return [
        '<div class="container">',
        '  <div class="row">',
        '    <section class="gc-features col-lg-8">',
        `      <h2 class="h3">${heading}</h2>`,
        '      <div class="row">',
        this.indent(this.singleFeatureItem(items[0], imageByUrl), 8),
        "      </div>",
        "    </section>",
        this.indent(socialColumn, 4),
        "  </div>",
        "</div>"
      ].join("\n");
    }
    if (items.length === 2) {
      const cards2 = items.map((item) => this.featureCardItem(item, imageByUrl, "col-sm-6")).join("\n");
      const socialColumn = inlineSocial ? this.socialFeatureColumn(language) : '<div class="col-lg-4 col-sm-6"></div>';
      return [
        '<div class="container mrgn-tp-xl">',
        '  <div class="row">',
        '    <section class="gc-features col-lg-8">',
        `      <h2 class="h3">${heading}</h2>`,
        '      <div class="wb-eqht row">',
        this.indent(cards2, 8),
        "      </div>",
        "    </section>",
        this.indent(socialColumn, 4),
        "  </div>",
        "</div>"
      ].join("\n");
    }
    const cards = items.map((item) => this.featureCardItem(item, imageByUrl)).join("\n");
    return [
      '<div class="container mrgn-tp-xl">',
      '  <section class="gc-features">',
      `    <h2 class="h3">${heading}</h2>`,
      '    <div class="wb-eqht row">',
      this.indent(cards, 6),
      "    </div>",
      "  </section>",
      "</div>"
    ].join("\n");
  }
  listItem(item) {
    return `<li><a href="${this.escapeAttribute(this.outputUrl(item))}">${this.escapeHtml(this.navigationLabel(item.label))}</a></li>`;
  }
  doormatItem(item, fieldflowByUrl) {
    const description = item.description?.trim();
    const fieldflow = item.dropdownOptionCount ? fieldflowByUrl.get(this.normalizeUrl(item.url)) ?? "" : "";
    const descriptionContent = [description ? this.escapeHtml(description) : this.escapeHtml(this.translate.instant(MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_KEY)), fieldflow].filter(Boolean).join(" ");
    const descriptionHtml = description ? `<p>${descriptionContent}</p>` : `<p ${MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_ATTRIBUTE}="${MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_VALUE}">${descriptionContent}</p>`;
    return [
      '<div class="col-lg-4 col-md-6">',
      `  <h3><a href="${this.escapeAttribute(this.outputUrl(item))}">${this.escapeHtml(this.navigationLabel(item.label))}</a></h3>`,
      `  ${descriptionHtml}`,
      "</div>"
    ].join("\n");
  }
  fieldflowHtmlByUrl(source, baseUrl) {
    const fieldflows = /* @__PURE__ */ new Map();
    source.querySelectorAll(".wb-fieldflow").forEach((fieldflow) => {
      const item = fieldflow.closest(".col-lg-4, .col-md-6, li");
      const primaryLink = item?.querySelector("h2 a[href], h3 a[href]");
      const href = primaryLink?.getAttribute("href");
      if (!href)
        return;
      try {
        const key = this.normalizeUrl(new URL(href, baseUrl).href);
        fieldflows.set(key, [fieldflows.get(key), fieldflow.outerHTML].filter(Boolean).join(" "));
      } catch (e) {
      }
    });
    return fieldflows;
  }
  featureCardItem(item, imageByUrl, columnClass = "col-lg-4 col-sm-6") {
    return [
      `<div class="${columnClass}">`,
      '  <div class="well well-sm eqht-trgt">',
      `    ${this.featureImageHtml(item, imageByUrl, false)}`,
      `    <h3><a href="${this.escapeAttribute(this.outputUrl(item))}" class="stretched-link">${this.escapeHtml(this.navigationLabel(item.label))}</a></h3>`,
      `    ${this.featureDescriptionHtml(item)}`,
      "  </div>",
      "</div>"
    ].join("\n");
  }
  singleFeatureItem(item, imageByUrl) {
    return [
      '<div class="col-sm-6">',
      `  ${this.featureImageHtml(item, imageByUrl, true)}`,
      "</div>",
      '<div class="col-sm-6">',
      `  <h3><a href="${this.escapeAttribute(this.outputUrl(item))}" class="stretched-link">${this.escapeHtml(this.navigationLabel(item.label))}</a></h3>`,
      `  ${this.featureDescriptionHtml(item)}`,
      "</div>"
    ].join("\n");
  }
  featureDescriptionHtml(item) {
    const description = item.description?.trim();
    if (description)
      return `<p>${this.escapeHtml(description)}</p>`;
    return `<p ${MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_ATTRIBUTE}="${MISSING_FEATURE_DESCRIPTION_PLACEHOLDER_VALUE}">${this.escapeHtml(this.translate.instant(MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_KEY))}</p>`;
  }
  outputUrl(item) {
    return item.finalUrl || item.url || "#";
  }
  featureImageHtml(item, imageByUrl, thumbnail) {
    const existingImage = imageByUrl.get(this.normalizeUrl(item.url));
    const image = existingImage ?? { src: "https://dummyimage.com/360x203/000000/FFFFFF.png", alt: "" };
    return `<img src="${this.escapeAttribute(image.src)}" alt="${this.escapeAttribute(image.alt)}"${thumbnail ? ' class="thumbnail"' : ""}>`;
  }
  featureImageMap(source, baseUrl) {
    const images = /* @__PURE__ */ new Map();
    const features = this.findFeaturesContainer(source);
    if (!features)
      return images;
    features.querySelectorAll("a[href]").forEach((link) => {
      const container = link.closest("div");
      const image = container?.querySelector("img[src]") ?? link.closest("section")?.querySelector("img[src]");
      const href = link.getAttribute("href");
      const src = image?.getAttribute("src");
      if (!href || !image || !src)
        return;
      try {
        images.set(this.normalizeUrl(new URL(href, baseUrl).href), { src, alt: image.getAttribute("alt") ?? "" });
      } catch (e) {
      }
    });
    return images;
  }
  findFeaturesContainer(source) {
    const current = source.querySelector("section.gc-features");
    if (current)
      return current;
    const heading = Array.from(source.querySelectorAll("h2")).find((item) => /^(featured|features|en vedette|caractéristiques)$/i.test(item.textContent?.trim() ?? ""));
    return heading?.closest("section") ?? null;
  }
  heroImageHtml(source) {
    const existingImage = source.querySelector("main .row > .col-md-6.hidden-sm.hidden-xs img[src], main img.img-responsive.pull-right.mrgn-tp-lg[src]");
    const image = existingImage ? { src: existingImage.getAttribute("src") ?? "", alt: existingImage.getAttribute("alt") ?? "" } : { src: "https://dummyimage.com/520x200/000000/FFFFFF.png", alt: "" };
    return [
      '<div class="col-md-6 hidden-sm hidden-xs">',
      `  <img src="${this.escapeAttribute(image.src)}" alt="${this.escapeAttribute(image.alt)}" class="img-responsive pull-right mrgn-tp-lg">`,
      "</div>"
    ].join("\n");
  }
  socialFeatureColumn(language) {
    return ['<div class="col-lg-4 col-sm-6">', this.indent(this.inlineSocialMediaHtml(language), 2), "</div>"].join("\n");
  }
  inlineSocialMediaHtml(language) {
    return [
      '<section class="gc-followus">',
      `  <h2>${language === "fr" ? "Dans les m\xE9dias sociaux" : "On social media"}</h2>`,
      "  <ul>",
      '    <li><a href="https://www.facebook.com/canrevagency/" rel="external" class="facebook"><span class="wb-inv">Facebook: </span>CanRevAgency</a></li>',
      '    <li><a href="https://twitter.com/CanRevAgency" rel="external" class="x-social"><span class="wb-inv">X: </span>@CanRevAgency</a></li>',
      '    <li><a href="https://www.youtube.com/user/CanRevAgency" rel="external" class="youtube"><span class="wb-inv">YouTube: </span>CanRevAgency</a></li>',
      '    <li><a href="https://www.instagram.com/canrevagency" rel="external" class="instagram"><span class="wb-inv">Instagram: </span>canrevagency</a></li>',
      '    <li><a href="https://www.linkedin.com/company/cra-arc" rel="external" class="linkedin"><span class="wb-inv">LinkedIn: </span>CRA-ARC</a></li>',
      "  </ul>",
      "</section>"
    ].join("\n");
  }
  topicFooterHtml(language, includeContributor, includeSocial) {
    if (!includeContributor && !includeSocial)
      return "";
    const contributor = includeContributor ? this.contributorHtml(language) : "";
    const social = includeSocial ? this.socialMediaHtml(language) : "";
    const contributorClass = includeSocial ? "col-md-8" : "col-md-12";
    return [
      '<div class="container mrgn-tp-md">',
      '  <div class="row">',
      contributor ? `    <section class="${contributorClass}">` : "",
      contributor ? this.indent(contributor, 6) : "",
      contributor ? "    </section>" : "",
      social ? '    <section class="col-md-4 mrgn-bttm-sm">' : "",
      social ? this.indent(social, 6) : "",
      social ? "    </section>" : "",
      "  </div>",
      "</div>"
    ].filter(Boolean).join("\n");
  }
  socialMediaHtml(language) {
    return [
      `<div id="social-media-${language}" class="gc-followus gc-followus-horizontal">`,
      `  <h2>${language === "fr" ? "Dans les m\xE9dias sociaux" : "On social media"}</h2>`,
      '  <ul class="list-inline">',
      '    <li><a href="https://www.facebook.com/canrevagency/" rel="external" class="social-lnk facebook"><span>Facebook</span></a></li>',
      '    <li><a href="https://twitter.com/CanRevAgency" rel="external" class="x-social"><span>X</span></a></li>',
      '    <li><a href="https://www.youtube.com/user/CanRevAgency" rel="external" class="social-lnk youtube"><span>YouTube</span></a></li>',
      '    <li><a href="https://www.instagram.com/canrevagency" rel="external" class="social-lnk instagram"><span>Instagram</span></a></li>',
      '    <li><a href="https://www.linkedin.com/company/cra-arc" rel="external" class="social-lnk linkedin"><span>LinkedIn</span></a></li>',
      "  </ul>",
      "</div>"
    ].join("\n");
  }
  contributorHtml(language) {
    return [
      `<h2 class="wb-inv">${language === "fr" ? "Contributeurs" : "Contributors"}</h2>`,
      '<section class="gc-contributors">',
      `  <h3>${language === "fr" ? "De :" : "From:"}</h3>`,
      "  <ul>",
      `    <li><a href="${language === "fr" ? "https://www.canada.ca/fr/agence-revenu.html" : "https://www.canada.ca/en/revenue-agency.html"}">${language === "fr" ? "Agence du revenu du Canada" : "Canada Revenue Agency"}</a></li>`,
      "  </ul>",
      "</section>"
    ].join("\n");
  }
  shouldIncludeContributor(plan) {
    if (plan.breadcrumb.length < 2)
      return false;
    const first = this.normalizeBreadcrumbLabel(plan.breadcrumb[0]?.label);
    const second = this.normalizeBreadcrumbLabel(plan.breadcrumb[1]?.label);
    return first === "canada.ca" && (second === "taxes" || second === "impots");
  }
  normalizeBreadcrumbLabel(value) {
    return (value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  }
  normalizeUrl(value) {
    try {
      const url = new URL(value, "https://www.canada.ca");
      url.hash = "";
      url.search = "";
      return url.toString().replace(/\/$/, "");
    } catch (e) {
      return value.trim().replace(/[?#].*$/, "").replace(/\/$/, "");
    }
  }
  headingHtml(doc) {
    const hgroup = doc.querySelector("hgroup#wb-cont");
    const hgroupH1 = hgroup?.querySelector("h1");
    const h1 = hgroupH1 && !hgroupH1.closest("nav") ? hgroupH1 : Array.from(doc.querySelectorAll("h1")).find((candidate) => !candidate.closest("nav"));
    return h1?.outerHTML ?? '<h1 id="wb-cont">[***Topic page title***]</h1>';
  }
  introHtml(doc, metadataIntroduction) {
    const existingIntroduction = extractIntroductionParagraphs(doc);
    if (existingIntroduction.length)
      return existingIntroduction.map((paragraph) => paragraph.outerHTML).join("\n");
    const metadataDescription = metadataIntroduction.trim();
    if (metadataDescription)
      return `<p>${this.escapeHtml(metadataDescription)}</p>`;
    return `<p ${MISSING_INTRODUCTION_PLACEHOLDER_ATTRIBUTE}="${MISSING_INTRODUCTION_PLACEHOLDER_VALUE}">${this.escapeHtml(this.translate.instant(MISSING_INTRODUCTION_PLACEHOLDER_KEY))}</p>`;
  }
  rescueLinksHtml(doc) {
    const labels = /formerly known as|you may be looking for|anciennement connu|précédemment connu|précédemment connue|vous cherchez peut-être/i;
    const elements = Array.from(doc.querySelectorAll("p, ul")).filter((element) => labels.test(element.textContent ?? ""));
    return elements.map((element) => element.outerHTML).join("\n");
  }
  alertsHtml(doc) {
    return Array.from(doc.querySelectorAll(".alert")).filter((alert) => !alert.closest(".pagedetails")).map((alert) => alert.outerHTML).join("\n");
  }
  navigationLabel(label) {
    const parts = label.split(" / ").map((part) => part.trim()).filter(Boolean);
    return parts.at(-1) ?? label.trim();
  }
  indent(value, spaces) {
    if (!value.trim())
      return "";
    const prefix = " ".repeat(spaces);
    return value.split("\n").map((line) => `${prefix}${line}`).join("\n");
  }
  escapeHtml(value) {
    return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  escapeAttribute(value) {
    return this.escapeHtml(value);
  }
  static \u0275fac = function TopicPageGeneratorService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TopicPageGeneratorService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TopicPageGeneratorService, factory: _TopicPageGeneratorService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TopicPageGeneratorService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/components/compare/compare-problems/design-components/doormats/doormat-template-normalizer.service.ts
var DoormatTemplateNormalizerService = class _DoormatTemplateNormalizerService {
  normalizeLegacyDoormats(html) {
    if (!html || !this.hasLegacyDoormatMarkup(html)) {
      return { html, changed: false };
    }
    const doc = new DOMParser().parseFromString(html, "text/html");
    let changed = false;
    Array.from(doc.body.querySelectorAll(".mwsdoormat-links-container.section, .mwsdoormat-links-container")).forEach((container) => {
      const modernSection = this.buildModernSection(container);
      if (!modernSection)
        return;
      container.replaceWith(modernSection);
      changed = true;
    });
    if (!doc.body.querySelector(".gc-srvinfo")) {
      const standaloneSection = this.buildStandaloneModernSection(doc);
      if (standaloneSection) {
        standaloneSection.source.replaceWith(standaloneSection.section);
        changed = true;
      }
    }
    if (!doc.body.querySelector(".gc-srvinfo")) {
      if (this.normalizeLegacyListGroupTopicDoormats(doc)) {
        changed = true;
      }
    }
    if (!doc.body.querySelector(".gc-srvinfo")) {
      if (this.normalizeLegacyHeadingTopicDoormats(doc)) {
        changed = true;
      }
    }
    if (this.normalizeGcSrvinfoLayouts(doc)) {
      changed = true;
    }
    if (!changed)
      return { html, changed: false };
    return {
      html: this.serializeParsedHtmlLikeInput(html, doc),
      changed: true
    };
  }
  hasLegacyDoormatMarkup(html) {
    return /\b(?:mwsdoormat-links-container|gc-drmt)\b/.test(html) || /\bgc-srvinfo\b/.test(html) || /\blist-group\b/.test(html) || /\b(?:Services and information|Services et renseignements|Services et information|Topics|Sujets)\b/.test(html);
  }
  normalizeGcSrvinfoLayouts(doc) {
    let changed = false;
    Array.from(doc.body.querySelectorAll(".gc-srvinfo")).forEach((section) => {
      if (this.removeGridClasses(section)) {
        changed = true;
      }
      Array.from(section.children).filter((child) => child instanceof HTMLElement && child.classList.contains("row") && child.classList.contains("wb-eqht")).forEach((row) => {
        row.classList.remove("wb-eqht");
        row.classList.add("wb-eqht-grd");
        changed = true;
      });
    });
    return changed;
  }
  normalizeLegacyListGroupTopicDoormats(doc) {
    let changed = false;
    Array.from(doc.body.querySelectorAll("main ul.list-group")).forEach((list) => {
      if (!this.isLegacyTopicListGroup(list))
        return;
      const section = this.buildModernSectionFromLegacyListGroup(list);
      if (!section)
        return;
      const heading = this.findLegacyTopicListHeading(list);
      if (heading) {
        heading.replaceWith(section);
        list.remove();
      } else {
        list.replaceWith(section);
      }
      changed = true;
    });
    return changed;
  }
  buildModernSectionFromLegacyListGroup(list) {
    const items = Array.from(list.children).filter((child) => child.matches("li")).map((item) => {
      const link = item.querySelector("a[href]");
      const href = link?.getAttribute("href")?.trim() ?? "";
      const label = this.cleanVisibleText(link?.textContent);
      const description = this.getLegacyListGroupItemDescription(item);
      return { href, label, description };
    }).filter((item) => item.href && item.label && item.description);
    if (items.length < 2)
      return null;
    const doc = list.ownerDocument;
    const section = doc.createElement("section");
    section.className = "gc-srvinfo";
    const heading = doc.createElement("h2");
    heading.textContent = this.cleanVisibleText(this.findLegacyTopicListHeading(list)?.textContent) || "Services and information";
    section.appendChild(heading);
    const row = doc.createElement("div");
    row.className = "row wb-eqht-grd";
    row.innerHTML = items.map((item) => this.buildServiceItemHtml(item)).join("\n");
    section.appendChild(row);
    return section;
  }
  isLegacyTopicListGroup(list) {
    if (list.closest('nav, header, footer, aside, details, [hidden], [aria-hidden="true"], .gc-most-requested, .pagedetails, .gc-srvinfo, .gc-subway')) {
      return false;
    }
    const qualifyingItemCount = Array.from(list.children).filter((child) => child.matches("li")).filter((item) => {
      const link = item.querySelector("a[href]");
      return !!link && !!this.getLegacyListGroupItemDescription(item);
    }).length;
    if (qualifyingItemCount < 2)
      return false;
    return !!this.findLegacyTopicListHeading(list) || list.classList.contains("background-medium") || !!list.querySelector(".background-medium");
  }
  getLegacyListGroupItemDescription(item) {
    const clone = item.cloneNode(true);
    clone.querySelector("a[href]")?.remove();
    clone.querySelectorAll('ul, ol, nav, details, [hidden], [aria-hidden="true"], .pagedetails').forEach((element) => element.remove());
    return this.cleanVisibleText(clone.textContent);
  }
  normalizeLegacyHeadingTopicDoormats(doc) {
    const heading = this.findLegacyHeadingTopicSection(doc);
    if (!heading)
      return false;
    const groups = this.collectLegacyHeadingTopicItems(heading);
    if (groups.length < 2)
      return false;
    const section = this.buildModernSectionFromItems(doc, groups.map((group) => group.item), this.cleanVisibleText(heading.textContent));
    if (!section)
      return false;
    heading.parentElement?.insertBefore(section, heading);
    heading.remove();
    groups.flatMap((group) => group.sourceNodes).forEach((node) => node.parentElement?.removeChild(node));
    return true;
  }
  findLegacyHeadingTopicSection(doc) {
    return Array.from(doc.body.querySelectorAll("main h2, main h3, h2, h3")).find((heading) => this.isGenericLegacyHeading(this.cleanVisibleText(heading.textContent))) ?? null;
  }
  collectLegacyHeadingTopicItems(heading) {
    const items = [];
    let current = heading.nextElementSibling;
    while (current) {
      if (current.matches("h2") && !this.isGenericLegacyHeading(this.cleanVisibleText(current.textContent))) {
        break;
      }
      if (current.matches("h2, h3")) {
        const sourceNodes = this.getLegacyHeadingTopicSourceNodes(current);
        const item = this.cloneLegacyHeadingTopicItem(sourceNodes);
        const link = item.querySelector("h2 a[href], h3 a[href]");
        if (link)
          items.push({ item, sourceNodes });
      }
      current = current.nextElementSibling;
    }
    return items;
  }
  getLegacyHeadingTopicSourceNodes(heading) {
    const nodes = [heading];
    let current = heading.nextElementSibling;
    while (current && !current.matches("h2, h3")) {
      nodes.push(current);
      current = current.nextElementSibling;
    }
    return nodes;
  }
  cloneLegacyHeadingTopicItem(nodes) {
    const doc = nodes[0].ownerDocument;
    const item = doc.createElement("div");
    nodes.forEach((node) => item.appendChild(node.cloneNode(true)));
    return item;
  }
  findLegacyTopicListHeading(list) {
    let current = list.previousElementSibling;
    while (current) {
      if (current.matches("h2, h3")) {
        const text = this.cleanVisibleText(current.textContent).toLowerCase();
        return /^(services and information|topics|services et renseignements|services et information|sujets)$/.test(text) ? current : null;
      }
      if (current.matches("h1"))
        return null;
      current = current.previousElementSibling;
    }
    return null;
  }
  removeGridClasses(element) {
    const gridClassPattern = /^col-(?:xs|sm|md|lg|xl)-\d+$/;
    const classesToRemove = Array.from(element.classList).filter((className) => gridClassPattern.test(className));
    classesToRemove.forEach((className) => element.classList.remove(className));
    return classesToRemove.length > 0;
  }
  buildModernSection(container) {
    const items = this.extractLegacyItems(container);
    if (!items.length)
      return null;
    const doc = container.ownerDocument;
    const section = doc.createElement("section");
    section.className = "gc-srvinfo";
    const isGenericHeading = this.hasGenericLegacyHeading(container);
    const heading = doc.createElement("h2");
    heading.textContent = this.getModernSectionHeading(container);
    if (isGenericHeading) {
      heading.className = "wb-inv";
    }
    section.appendChild(heading);
    const row = doc.createElement("div");
    row.className = "row wb-eqht-grd";
    row.innerHTML = items.map((item) => this.buildServiceItemHtml(item)).join("\n");
    section.appendChild(row);
    return section;
  }
  extractLegacyItems(container) {
    return Array.from(container.querySelectorAll(".gc-drmt")).map((item) => {
      const link = item.querySelector("h2 a[href], h3 a[href]") ?? item.querySelector("a[href]");
      const href = link?.getAttribute("href")?.trim() ?? "";
      const label = this.cleanVisibleText(link?.textContent);
      const description = this.cleanVisibleText(item.querySelector("p")?.textContent);
      return { href, label, description };
    }).filter((item) => item.href && item.label);
  }
  buildStandaloneModernSection(doc) {
    const legacyItems = Array.from(doc.body.querySelectorAll(".gc-drmt"));
    if (!legacyItems.length)
      return null;
    const source = legacyItems[0].closest(".row") ?? legacyItems[0].parentElement;
    if (!source)
      return null;
    const section = this.buildModernSectionFromItems(doc, legacyItems, this.findStandaloneSectionHeading(legacyItems[0]));
    return section ? { source, section } : null;
  }
  buildModernSectionFromItems(doc, legacyItems, sectionHeading) {
    const items = legacyItems.map((item) => {
      const link = item.querySelector("h2 a[href], h3 a[href]") ?? item.querySelector("a[href]");
      const href = link?.getAttribute("href")?.trim() ?? "";
      const label = this.cleanVisibleText(link?.textContent);
      const description = this.cleanVisibleText(item.querySelector("p")?.textContent);
      return { href, label, description };
    }).filter((item) => item.href && item.label);
    if (!items.length)
      return null;
    const section = doc.createElement("section");
    section.className = "gc-srvinfo";
    const heading = doc.createElement("h2");
    heading.textContent = sectionHeading || "Services and information";
    if (!sectionHeading || this.isGenericLegacyHeading(sectionHeading)) {
      heading.className = "wb-inv";
      heading.textContent = "Services and information";
    }
    section.appendChild(heading);
    const row = doc.createElement("div");
    row.className = "row wb-eqht-grd";
    row.innerHTML = items.map((item) => this.buildServiceItemHtml(item)).join("\n");
    section.appendChild(row);
    return section;
  }
  findStandaloneSectionHeading(firstItem) {
    let current = firstItem.parentElement;
    while (current) {
      let previous = current.previousElementSibling;
      while (previous) {
        if (previous.matches("h2, h3")) {
          return this.cleanVisibleText(previous.textContent);
        }
        previous = previous.previousElementSibling;
      }
      current = current.parentElement;
    }
    return "";
  }
  getModernSectionHeading(container) {
    const legacyHeading = Array.from(container.children).find((child) => child.matches("h2, h3"));
    const headingText = this.cleanVisibleText(legacyHeading?.textContent);
    if (!headingText || this.isGenericLegacyHeading(headingText)) {
      return "Services and information";
    }
    return headingText;
  }
  hasGenericLegacyHeading(container) {
    const legacyHeading = Array.from(container.children).find((child) => child.matches("h2, h3"));
    return this.isGenericLegacyHeading(legacyHeading?.textContent);
  }
  isGenericLegacyHeading(value) {
    return /^(topics|services and information|services et renseignements|services et information|sujets)$/.test(this.cleanVisibleText(value).toLowerCase());
  }
  serializeParsedHtmlLikeInput(originalHtml, doc) {
    if (/<html[\s>]/i.test(originalHtml)) {
      const doctype = originalHtml.trimStart().toLowerCase().startsWith("<!doctype") ? "<!doctype html>\n" : "";
      return `${doctype}${doc.documentElement.outerHTML}`;
    }
    if (/<body[\s>]/i.test(originalHtml)) {
      return doc.body.outerHTML;
    }
    return doc.body.innerHTML;
  }
  cleanVisibleText(value) {
    return (value || "").replace(/\s+/g, " ").trim();
  }
  buildServiceItemHtml(item) {
    const description = item.description ? `<p>${this.escapeHtml(item.description)}</p>` : "";
    return `<div class="col-lg-4 col-md-6"><section><h3><a href="${this.escapeHtml(item.href)}">${this.escapeHtml(item.label)}</a></h3>${description}</section></div>`;
  }
  escapeHtml(value) {
    return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  static \u0275fac = function DoormatTemplateNormalizerService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DoormatTemplateNormalizerService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DoormatTemplateNormalizerService, factory: _DoormatTemplateNormalizerService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoormatTemplateNormalizerService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/services/topic-page-section-extractor.service.ts
var TopicPageSectionExtractorService = class _TopicPageSectionExtractorService {
  doormatService = inject(DoormatService);
  templateNormalizer = inject(DoormatTemplateNormalizerService);
  extract(html, baseUrl) {
    if (!html)
      return { isTopicPage: false, sections: /* @__PURE__ */ new Map() };
    const normalizedHtml = this.templateNormalizer.normalizeLegacyDoormats(html).html;
    const doc = this.doormatService.parseHtmlDocument(normalizedHtml);
    if (!doc || !this.doormatService.hasCandidates(doc))
      return { isTopicPage: false, sections: /* @__PURE__ */ new Map() };
    const sections = /* @__PURE__ */ new Map();
    this.collectLinks(doc.querySelectorAll(".gc-most-requested"), "mostRequested", baseUrl, sections);
    this.collectLinks(doc.querySelectorAll(".gc-srvinfo"), "doormats", baseUrl, sections);
    const focus = this.findFocusOnContainer(doc);
    if (focus)
      this.collectLinks([focus], "focusOn", baseUrl, sections);
    const features = this.findFeaturesContainer(doc);
    if (features)
      this.collectLinks([features], "features", baseUrl, sections);
    this.supplementRecognizedLegacyDoormats(html, baseUrl, sections);
    return { isTopicPage: true, sections };
  }
  supplementRecognizedLegacyDoormats(sourceHtml, baseUrl, sections) {
    const source = this.doormatService.parseHtmlDocument(sourceHtml);
    if (!source)
      return;
    for (const links of this.legacyDoormatLinkGroups(source)) {
      const resolved = links.map((link) => {
        const href = link.getAttribute("href");
        const url = href && !href.startsWith("#") ? this.resolveUrl(href, baseUrl) : null;
        return url ? { link, url, key: this.normalizeUrl(url) } : null;
      }).filter((item) => !!item);
      const recognizedOrders = resolved.map((item) => sections.get(item.key)).filter((item) => item?.section === "doormats").map((item) => item.order);
      if (!recognizedOrders.length)
        continue;
      const orderStart = Math.min(...recognizedOrders);
      resolved.forEach((item, index) => {
        const existing = sections.get(item.key);
        if (existing?.section === "doormats") {
          existing.order = orderStart + index;
          return;
        }
        if (existing)
          return;
        sections.set(item.key, {
          section: "doormats",
          label: this.cleanText(item.link.textContent) || item.url,
          description: this.legacyDescription(item.link) || void 0,
          order: orderStart + index
        });
      });
    }
  }
  legacyDoormatLinkGroups(doc) {
    const groups = [];
    doc.querySelectorAll("main ul.list-group").forEach((list) => {
      const links = Array.from(list.children).filter((child) => child instanceof HTMLElement && child.matches("li")).map((item) => item.querySelector("a[href]")).filter((link) => !!link);
      if (links.length)
        groups.push(links);
    });
    return groups;
  }
  legacyDescription(link) {
    const item = link.closest("li");
    if (!item)
      return "";
    const clone = item.cloneNode(true);
    clone.querySelector("a[href]")?.remove();
    clone.querySelectorAll('ul, ol, nav, details, [hidden], [aria-hidden="true"]').forEach((element) => element.remove());
    return this.cleanText(clone.textContent);
  }
  collectLinks(containers, section, baseUrl, result) {
    let order = this.nextSectionOrder(result, section);
    for (const container of containers) {
      container.querySelectorAll("a[href]").forEach((link) => {
        if (link.closest(".wb-fieldflow"))
          return;
        if (section === "features" && this.isSocialMediaLink(link, baseUrl))
          return;
        const href = link.getAttribute("href");
        if (!href || href.startsWith("#"))
          return;
        const url = this.resolveUrl(href, baseUrl);
        if (!url)
          return;
        result.set(this.normalizeUrl(url), {
          section,
          label: this.linkLabel(link, section) || href,
          description: section === "doormats" ? this.doormatDescription(link) : section === "features" ? this.featureDescription(link) : void 0,
          dropdownOptionCount: section === "doormats" ? link.closest(".col-lg-4, .col-md-6, li")?.querySelectorAll(".wb-fieldflow a[href]").length ?? void 0 : void 0,
          order
        });
        order += 1;
      });
    }
  }
  nextSectionOrder(result, section) {
    return Math.max(-1, ...Array.from(result.values()).filter((item) => item.section === section).map((item) => item.order)) + 1;
  }
  findFocusOnContainer(doc) {
    const heading = Array.from(doc.querySelectorAll("h2")).find((item) => /^(focus on|en relief)$/i.test(this.cleanText(item.textContent)));
    return heading?.closest(".well") ?? heading?.parentElement ?? null;
  }
  findFeaturesContainer(doc) {
    const byClass = doc.querySelector("section.gc-features");
    if (byClass)
      return byClass;
    const heading = Array.from(doc.querySelectorAll("h2")).find((item) => /^(featured|features|en vedette|caractéristiques)$/i.test(this.cleanText(item.textContent)));
    return heading?.closest("section") ?? null;
  }
  linkLabel(link, section) {
    if (section === "features") {
      const caption = this.cleanText(link.querySelector("figcaption")?.textContent);
      if (caption)
        return caption;
    }
    return this.cleanText(link.textContent);
  }
  doormatDescription(link) {
    const description = link.closest(".col-lg-4, .col-md-6, li")?.querySelector("p")?.cloneNode(true);
    description?.querySelectorAll(".wb-fieldflow").forEach((fieldflow) => fieldflow.remove());
    return this.cleanText(description?.textContent);
  }
  featureDescription(link) {
    return this.cleanText(link.querySelector("p")?.textContent);
  }
  isSocialMediaLink(link, baseUrl) {
    const href = link.getAttribute("href");
    if (!href)
      return false;
    try {
      const host = new URL(href, baseUrl).hostname.toLowerCase();
      return ["facebook.com", "instagram.com", "linkedin.com", "threads.net", "twitter.com", "x.com", "youtube.com"].some((domain) => host === domain || host.endsWith(`.${domain}`));
    } catch (e) {
      return false;
    }
  }
  resolveUrl(href, baseUrl) {
    try {
      return new URL(href, baseUrl).href;
    } catch (e) {
      return null;
    }
  }
  normalizeUrl(url) {
    try {
      const parsed = new URL(url);
      parsed.hash = "";
      parsed.search = "";
      if (parsed.hostname.toLowerCase() === "www.canada.ca" && parsed.pathname.startsWith("/content/canadasite/")) {
        parsed.pathname = parsed.pathname.slice("/content/canadasite".length);
      }
      return parsed.toString().replace(/\/$/, "");
    } catch (e) {
      return url.trim().split(/[?#]/, 1)[0].replace(/\/$/, "");
    }
  }
  cleanText(value) {
    return (value ?? "").replace(/\s+/g, " ").trim();
  }
  static \u0275fac = function TopicPageSectionExtractorService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TopicPageSectionExtractorService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TopicPageSectionExtractorService, factory: _TopicPageSectionExtractorService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TopicPageSectionExtractorService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/components/compare/compare-templates/topic-ia/topic-ia.component.ts
var _c06 = ["detectedIaHeading"];
var _c14 = () => ["move", "remove", "missingIaMove"];
var _c24 = (a0) => ({ section: a0 });
var _c33 = (a0) => ({ count: a0 });
var _c4 = (a0) => ({ status: a0 });
var _c5 = (a0) => ({ tree: a0 });
function TopicIaComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-progressbar", 14);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("showValue", false)("value", ctx_r0.progress());
  }
}
function TopicIaComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 15);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "editPages.templates.topicIa.error"));
  }
}
function TopicIaComponent_Conditional_32_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 16);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "editPages.templates.topicIa.visitsUnavailable"));
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 44);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("(", ctx, " ", \u0275\u0275pipeBind1(2, 2, "editPages.templates.topicIa.visits"), ")");
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275element(1, "i", 42);
    \u0275\u0275elementStart(2, "a", 43);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, TopicIaComponent_Conditional_32_ng_template_30_Conditional_0_Conditional_4_Template, 3, 4, "span", 44);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_9_0;
    const node_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("href", ctx_r0.nodeUrl(node_r3), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(node_r3.label);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_9_0 = ctx_r0.nodeVisits(node_r3)) ? 4 : -1, tmp_9_0);
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 47);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "editPages.templates.topicIa.featuresLimitWarning"));
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 47);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "editPages.templates.topicIa.mostRequestedLimitWarning"));
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 45);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 46);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, TopicIaComponent_Conditional_32_ng_template_30_Conditional_1_Conditional_5_Template, 3, 3, "span", 47);
    \u0275\u0275conditionalCreate(6, TopicIaComponent_Conditional_32_ng_template_30_Conditional_1_Conditional_6_Template, 3, 3, "span", 47);
  }
  if (rf & 2) {
    const node_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 4, ctx_r0.sectionLabelKey(node_r3)));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((node_r3.children == null ? null : node_r3.children.length) ?? 0);
    \u0275\u0275advance();
    \u0275\u0275conditional((node_r3.data == null ? null : node_r3.data.sectionKey) === "features" && ((node_r3.children == null ? null : node_r3.children.length) ?? 0) > ctx_r0.sectionLimits.features ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((node_r3.data == null ? null : node_r3.data.sectionKey) === "mostRequested" && ((node_r3.children == null ? null : node_r3.children.length) ?? 0) > ctx_r0.sectionLimits.mostRequested ? 6 : -1);
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 48);
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate2(" ", ctx, " ", \u0275\u0275pipeBind1(1, 2, "editPages.templates.topicIa.visits"), " ");
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_7_Conditional_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " , ");
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_7_Conditional_3_Conditional_0_Template, 1, 0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
  }
  if (rf & 2) {
    const node_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r0.nodeVisits(node_r3) ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 3, "editPages.templates.topicIa.level"), " ", ctx, " ");
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 51);
    \u0275\u0275text(1, " ( ");
    \u0275\u0275conditionalCreate(2, TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_7_Conditional_2_Template, 2, 4);
    \u0275\u0275conditionalCreate(3, TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_7_Conditional_3_Template, 3, 5);
    \u0275\u0275text(4, " ) ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_8_0;
    let tmp_9_0;
    const node_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_8_0 = ctx_r0.nodeVisits(node_r3)) ? 2 : -1, tmp_8_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_9_0 = ctx_r0.nodeLevel(node_r3)) ? 3 : -1, tmp_9_0);
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const node_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(3, 3, "editPages.templates.topicIa.previouslyIn", \u0275\u0275pureFunction1(6, _c24, \u0275\u0275pipeBind1(2, 1, ctx_r0.previousSectionLabelKey(node_r3)))));
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const node_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, "editPages.templates.topicIa.dropdownOption", \u0275\u0275pureFunction1(4, _c33, node_r3.data == null ? null : node_r3.data.dropdownOptionCount)));
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const node_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, "editPages.templates.topicIa.dropdownOptions", \u0275\u0275pureFunction1(4, _c33, node_r3.data == null ? null : node_r3.data.dropdownOptionCount)));
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 53);
    \u0275\u0275element(1, "i", 55);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "editPages.templates.topicIa.notInDetectedIa"));
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 54)(1, "span", 56);
    \u0275\u0275element(2, "i", 55);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p-button", 57);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275listener("onClick", function TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_12_Template_p_button_onClick_4_listener($event) {
      \u0275\u0275restoreView(_r4);
      const brokenLinkPopover_r5 = \u0275\u0275reference(7);
      return \u0275\u0275resetView(brokenLinkPopover_r5.toggle($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p-popover", 58, 2)(8, "div", 59)(9, "strong");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span")(16, "strong");
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "a", 60);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "span")(22, "strong");
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "a", 60);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const node_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", node_r3.data.httpStatus);
    \u0275\u0275advance();
    \u0275\u0275property("ariaLabel", \u0275\u0275pipeBind1(5, 10, "editPages.templates.topicIa.brokenLinkHelp"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 12, "editPages.templates.topicIa.brokenLink"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(14, 14, "editPages.templates.topicIa.brokenLinkDescription", \u0275\u0275pureFunction1(21, _c4, node_r3.data.httpStatus)));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(18, 17, "editPages.templates.topicIa.brokenPage"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275property("href", node_r3.data.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(node_r3.data.url);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(24, 19, "editPages.templates.topicIa.parentPage"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275property("href", node_r3.data.originalParent, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(node_r3.data.originalParent);
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275conditionalCreate(1, TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_1_Template, 1, 0, "i", 48);
    \u0275\u0275elementStart(2, "span", 49)(3, "a", 50)(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_6_Template, 2, 1, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_7_Template, 5, 2, "span", 51);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_8_Template, 4, 8, "span", 52);
    \u0275\u0275conditionalCreate(9, TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_9_Template, 3, 6, "span", 52)(10, TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_10_Template, 3, 6, "span", 52);
    \u0275\u0275conditionalCreate(11, TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_11_Template, 4, 3, "span", 53);
    \u0275\u0275conditionalCreate(12, TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Conditional_12_Template, 27, 23, "span", 54);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_10_0;
    const node_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional((node_r3.data == null ? null : node_r3.data.httpStatus) === void 0 ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("href", ctx_r0.nodeUrl(node_r3), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.nodePrimaryLabel(node_r3));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_10_0 = ctx_r0.nodeSecondaryLabel(node_r3)) ? 6 : -1, tmp_10_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.nodeVisits(node_r3) || ctx_r0.nodeLevel(node_r3) ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((node_r3.data == null ? null : node_r3.data.currentSection) && \u0275\u0275pureFunction0(9, _c14).includes(node_r3.data == null ? null : node_r3.data.diffState) ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((node_r3.data == null ? null : node_r3.data.dropdownOptionCount) === 1 ? 9 : ((node_r3.data == null ? null : node_r3.data.dropdownOptionCount) ?? 0) > 1 ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((node_r3.data == null ? null : node_r3.data.missingFromIa) ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((node_r3.data == null ? null : node_r3.data.httpStatus) !== void 0 ? 12 : -1);
  }
}
function TopicIaComponent_Conditional_32_ng_template_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, TopicIaComponent_Conditional_32_ng_template_30_Conditional_0_Template, 5, 3, "span", 32)(1, TopicIaComponent_Conditional_32_ng_template_30_Conditional_1_Template, 7, 6)(2, TopicIaComponent_Conditional_32_ng_template_30_Conditional_2_Template, 13, 10, "span", 41);
  }
  if (rf & 2) {
    const node_r3 = ctx.$implicit;
    \u0275\u0275conditional((node_r3.data == null ? null : node_r3.data.isRoot) ? 0 : (node_r3.data == null ? null : node_r3.data.isCategory) ? 1 : 2);
  }
}
function TopicIaComponent_Conditional_32_Conditional_32_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "a", 62);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("href", item_r6.finalUrl || item_r6.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r6.label || item_r6.url);
  }
}
function TopicIaComponent_Conditional_32_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-message", 28)(1, "div")(2, "div");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 61);
    \u0275\u0275repeaterCreate(6, TopicIaComponent_Conditional_32_Conditional_32_For_7_Template, 3, 2, "li", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(4, 1, "editPages.templates.topicIa.unmatchedSelectionDetail", \u0275\u0275pureFunction1(4, _c33, ctx_r0.unmatchedSelectedCount())));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.unmatchedSelected());
  }
}
function TopicIaComponent_Conditional_32_Conditional_57_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 64);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("text", \u0275\u0275pipeBind2(1, 1, ctx_r0.redirectSummaryKey(), \u0275\u0275pureFunction1(4, _c33, ctx_r0.crawlRedirectCount())));
  }
}
function TopicIaComponent_Conditional_32_Conditional_57_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function TopicIaComponent_Conditional_32_Conditional_57_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function TopicIaComponent_Conditional_32_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 63);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275conditionalCreate(2, TopicIaComponent_Conditional_32_Conditional_57_Conditional_2_Template, 2, 6, "p-message", 64);
    \u0275\u0275elementStart(3, "div", 65)(4, "section")(5, "h3");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, TopicIaComponent_Conditional_32_Conditional_57_ng_container_8_Template, 1, 0, "ng-container", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "section")(10, "h3");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, TopicIaComponent_Conditional_32_Conditional_57_ng_container_13_Template, 1, 0, "ng-container", 66);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const iaResult_r7 = \u0275\u0275nextContext();
    const detectedTree_r8 = \u0275\u0275reference(61);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("severity", ctx_r0.crawlDiscrepancyCount() ? "warn" : "success")("text", \u0275\u0275pipeBind2(1, 9, "editPages.templates.topicIa.bilingualDiscrepancies", \u0275\u0275pureFunction1(16, _c33, ctx_r0.crawlDiscrepancyCount())));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.crawlRedirectCount() ? 2 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 12, ctx_r0.crawlLanguageKey(iaResult_r7)));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", detectedTree_r8)("ngTemplateOutletContext", \u0275\u0275pureFunction1(18, _c5, ctx_r0.detectedDisplayTree()));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 14, ctx_r0.crawlLanguageKey(ctx)));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", detectedTree_r8)("ngTemplateOutletContext", \u0275\u0275pureFunction1(20, _c5, ctx_r0.counterpartDisplayTree()));
  }
}
function TopicIaComponent_Conditional_32_Conditional_58_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function TopicIaComponent_Conditional_32_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, TopicIaComponent_Conditional_32_Conditional_58_ng_container_0_Template, 1, 0, "ng-container", 66);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const detectedTree_r8 = \u0275\u0275reference(61);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngTemplateOutlet", detectedTree_r8)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c5, ctx_r0.detectedDisplayTree()));
  }
}
function TopicIaComponent_Conditional_32_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "editPages.templates.topicIa.noSubpages"));
  }
}
function TopicIaComponent_Conditional_32_ng_template_60_ng_template_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 68);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("(", ctx, " ", \u0275\u0275pipeBind1(2, 2, "editPages.templates.topicIa.visits"), ")");
  }
}
function TopicIaComponent_Conditional_32_ng_template_60_ng_template_1_Conditional_3_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span")(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const node_r11 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 2, "editPages.templates.topicIa.finalUrl"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", node_r11.data.finalUrl);
  }
}
function TopicIaComponent_Conditional_32_ng_template_60_ng_template_1_Conditional_3_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span")(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const node_r11 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 2, "editPages.templates.topicIa.alternateUrl"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", node_r11.data.alternateLanguageUrl);
  }
}
function TopicIaComponent_Conditional_32_ng_template_60_ng_template_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 69)(1, "span", 70);
    \u0275\u0275element(2, "i", 55);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p-button", 57);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275listener("onClick", function TopicIaComponent_Conditional_32_ng_template_60_ng_template_1_Conditional_3_Template_p_button_onClick_5_listener($event) {
      \u0275\u0275restoreView(_r9);
      const discrepancyPopover_r10 = \u0275\u0275reference(8);
      return \u0275\u0275resetView(discrepancyPopover_r10.toggle($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p-popover", 58, 3)(9, "div", 59)(10, "strong");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span")(14, "strong");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(18, TopicIaComponent_Conditional_32_ng_template_60_ng_template_1_Conditional_3_Conditional_18_Template, 5, 4, "span");
    \u0275\u0275conditionalCreate(19, TopicIaComponent_Conditional_32_ng_template_60_ng_template_1_Conditional_3_Conditional_19_Template, 5, 4, "span");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const node_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 7, ctx_r0.missingCrawlLabelKey(node_r11)));
    \u0275\u0275advance(2);
    \u0275\u0275property("ariaLabel", \u0275\u0275pipeBind1(6, 9, "editPages.templates.topicIa.discrepancyHelp"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 11, ctx_r0.missingCrawlLabelKey(node_r11)));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(16, 13, "editPages.templates.topicIa.requestedUrl"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", node_r11.data.url);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isRedirect(node_r11) ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((node_r11.data == null ? null : node_r11.data.alternateLanguageUrl) ? 19 : -1);
  }
}
function TopicIaComponent_Conditional_32_ng_template_60_ng_template_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 69)(1, "span", 71);
    \u0275\u0275element(2, "i", 72);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p-button", 57);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275listener("onClick", function TopicIaComponent_Conditional_32_ng_template_60_ng_template_1_Conditional_4_Template_p_button_onClick_5_listener($event) {
      \u0275\u0275restoreView(_r12);
      const redirectPopover_r13 = \u0275\u0275reference(8);
      return \u0275\u0275resetView(redirectPopover_r13.toggle($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p-popover", 58, 4)(9, "div", 59)(10, "strong");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span")(14, "strong");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span")(19, "strong");
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const node_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 7, "editPages.templates.topicIa.redirect"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ariaLabel", \u0275\u0275pipeBind1(6, 9, "editPages.templates.topicIa.redirectHelp"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 11, "editPages.templates.topicIa.redirect"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(16, 13, "editPages.templates.topicIa.requestedUrl"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", node_r11.data.url);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(21, 15, "editPages.templates.topicIa.finalUrl"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", node_r11.data.finalUrl);
  }
}
function TopicIaComponent_Conditional_32_ng_template_60_ng_template_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 69)(1, "span", 56);
    \u0275\u0275element(2, "i", 55);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p-button", 57);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275listener("onClick", function TopicIaComponent_Conditional_32_ng_template_60_ng_template_1_Conditional_5_Template_p_button_onClick_4_listener($event) {
      \u0275\u0275restoreView(_r14);
      const detectedBrokenLinkPopover_r15 = \u0275\u0275reference(7);
      return \u0275\u0275resetView(detectedBrokenLinkPopover_r15.toggle($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p-popover", 58, 5)(8, "div", 59)(9, "strong");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span")(16, "strong");
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "a", 60);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "span")(22, "strong");
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "a", 60);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const node_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", node_r11.data.httpStatus);
    \u0275\u0275advance();
    \u0275\u0275property("ariaLabel", \u0275\u0275pipeBind1(5, 10, "editPages.templates.topicIa.brokenLinkHelp"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 12, "editPages.templates.topicIa.brokenLink"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(14, 14, "editPages.templates.topicIa.brokenLinkDescription", \u0275\u0275pureFunction1(21, _c4, node_r11.data.httpStatus)));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(18, 17, "editPages.templates.topicIa.brokenPage"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275property("href", node_r11.data.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(node_r11.data.url);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(24, 19, "editPages.templates.topicIa.parentPage"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275property("href", node_r11.data.originalParent, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(node_r11.data.originalParent);
  }
}
function TopicIaComponent_Conditional_32_ng_template_60_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, TopicIaComponent_Conditional_32_ng_template_60_ng_template_1_Conditional_2_Template, 3, 4, "span", 68);
    \u0275\u0275conditionalCreate(3, TopicIaComponent_Conditional_32_ng_template_60_ng_template_1_Conditional_3_Template, 20, 15, "span", 69);
    \u0275\u0275conditionalCreate(4, TopicIaComponent_Conditional_32_ng_template_60_ng_template_1_Conditional_4_Template, 23, 17, "span", 69);
    \u0275\u0275conditionalCreate(5, TopicIaComponent_Conditional_32_ng_template_60_ng_template_1_Conditional_5_Template, 27, 23, "span", 69);
  }
  if (rf & 2) {
    let tmp_10_0;
    const node_r11 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("href", ctx_r0.nodeUrl(node_r11), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(node_r11.label);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_10_0 = ctx_r0.nodeVisits(node_r11)) ? 2 : -1, tmp_10_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((node_r11.data == null ? null : node_r11.data.missingFromLanguage) ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isRedirect(node_r11) ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((node_r11.data == null ? null : node_r11.data.httpStatus) !== void 0 ? 5 : -1);
  }
}
function TopicIaComponent_Conditional_32_ng_template_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-tree", 67);
    \u0275\u0275template(1, TopicIaComponent_Conditional_32_ng_template_60_ng_template_1_Template, 6, 6, "ng-template", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tree_r16 = ctx.tree;
    \u0275\u0275property("value", tree_r16);
  }
}
function TopicIaComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h2");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, TopicIaComponent_Conditional_32_Conditional_6_Template, 2, 3, "p-message", 16);
    \u0275\u0275elementStart(7, "p", 17);
    \u0275\u0275element(8, "i", 18);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 19);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementStart(13, "span", 20);
    \u0275\u0275element(14, "span", 21);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 20);
    \u0275\u0275element(18, "span", 22);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 20);
    \u0275\u0275element(22, "span", 23);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 20);
    \u0275\u0275element(26, "span", 24);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "p-tree", 25);
    \u0275\u0275listener("onNodeDrop", function TopicIaComponent_Conditional_32_Template_p_tree_onNodeDrop_29_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.handleSuggestionDrop($event));
    });
    \u0275\u0275template(30, TopicIaComponent_Conditional_32_ng_template_30_Template, 3, 1, "ng-template", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 27);
    \u0275\u0275conditionalCreate(32, TopicIaComponent_Conditional_32_Conditional_32_Template, 8, 6, "p-message", 28);
    \u0275\u0275elementStart(33, "fieldset", 29)(34, "legend", 30);
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 31)(38, "div", 32)(39, "p-checkbox", 33);
    \u0275\u0275listener("ngModelChange", function TopicIaComponent_Conditional_32_Template_p_checkbox_ngModelChange_39_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.updateIncludeHeroImage($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "label", 34);
    \u0275\u0275text(41);
    \u0275\u0275pipe(42, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 32)(44, "p-checkbox", 35);
    \u0275\u0275listener("ngModelChange", function TopicIaComponent_Conditional_32_Template_p_checkbox_ngModelChange_44_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.updateIncludeSocialMedia($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "label", 36);
    \u0275\u0275text(46);
    \u0275\u0275pipe(47, "translate");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(48, "div", 37)(49, "p-button", 38);
    \u0275\u0275pipe(50, "translate");
    \u0275\u0275listener("onClick", function TopicIaComponent_Conditional_32_Template_p_button_onClick_49_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.generateTopicPage());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "p-button", 39);
    \u0275\u0275pipe(52, "translate");
    \u0275\u0275listener("onClick", function TopicIaComponent_Conditional_32_Template_p_button_onClick_51_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.clearResults());
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(53, "h2", 40, 0);
    \u0275\u0275text(55);
    \u0275\u0275pipe(56, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(57, TopicIaComponent_Conditional_32_Conditional_57_Template, 14, 22)(58, TopicIaComponent_Conditional_32_Conditional_58_Template, 1, 4, "ng-container")(59, TopicIaComponent_Conditional_32_Conditional_59_Template, 3, 3, "p");
    \u0275\u0275template(60, TopicIaComponent_Conditional_32_ng_template_60_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    let tmp_31_0;
    const iaResult_r7 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 28, "editPages.templates.topicIa.suggestedStructure"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 30, "editPages.templates.topicIa.suggestedDescription"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!iaResult_r7.visitsLoaded ? 6 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 32, "editPages.templates.topicIa.dragInstructions"));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(12, 34, "editPages.templates.topicIa.legend.label"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 36, "editPages.templates.topicIa.legend.unchanged"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(20, 38, "editPages.templates.topicIa.legend.new"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 40, "editPages.templates.topicIa.legend.moved"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(28, 42, "editPages.templates.topicIa.legend.removed"));
    \u0275\u0275advance(2);
    \u0275\u0275property("draggableNodes", true)("droppableNodes", true)("validateDrop", true)("value", ctx_r0.suggestionDisplayTree());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.unmatchedSelectedCount() ? 32 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(36, 44, "editPages.templates.topicIa.includeOptionalComponents"));
    \u0275\u0275advance(4);
    \u0275\u0275property("binary", true)("ngModel", ctx_r0.includeHeroImage());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(42, 46, "editPages.templates.topicIa.topBannerImage"));
    \u0275\u0275advance(3);
    \u0275\u0275property("binary", true)("ngModel", ctx_r0.includeSocialMedia());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(47, 48, "editPages.templates.topicIa.socialMedia"));
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r0.sourceHtml() || ctx_r0.loading())("label", \u0275\u0275pipeBind1(50, 50, "editPages.templates.topicIa.generate"))("loading", ctx_r0.generating() || ctx_r0.applyingDraft());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.loading() || ctx_r0.generating() || ctx_r0.applyingDraft() || ctx_r0.clearing())("label", \u0275\u0275pipeBind1(52, 52, "problems.clearResults"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(56, 54, "editPages.templates.topicIa.detectedStructure"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_31_0 = ctx_r0.counterpartResult()) ? 57 : iaResult_r7.tree.length ? 58 : 59, tmp_31_0);
  }
}
var TopicIaComponent = class _TopicIaComponent {
  topicIaService = inject(TopicIaService);
  fetchService = inject(FetchService);
  sectionExtractor = inject(TopicPageSectionExtractorService);
  projectState = inject(ProjectStateService);
  messageService = inject(MessageService);
  styleTreeNodeService = inject(StyleTreeNodeService);
  tableMetadata = inject(TableMetadataService);
  topicPageGenerator = inject(TopicPageGeneratorService);
  translate = inject(TranslateService);
  userSettings = inject(UserSettingsService);
  currentSections = /* @__PURE__ */ new Map();
  detectedLevels = /* @__PURE__ */ new Map();
  loadedPagePath = "";
  markDynamicTranslations() {
    marker("editPages.templates.topicIa.language.en");
    marker("editPages.templates.topicIa.language.fr");
    marker("editPages.templates.topicIa.missingFromCrawl.en");
    marker("editPages.templates.topicIa.missingFromCrawl.fr");
    marker("editPages.templates.topicIa.noAlternateLanguageLink");
    marker("editPages.templates.topicIa.redirectSummary.one");
    marker("editPages.templates.topicIa.redirectSummary.other");
    marker("editPages.templates.topicIa.suggested.doormats");
    marker("editPages.templates.topicIa.suggested.features");
    marker("editPages.templates.topicIa.suggested.focusOn");
    marker("editPages.templates.topicIa.suggested.mostRequested");
    marker("editPages.templates.topicIa.suggested.notSuggested");
  }
  sourceHtml = input("", ...ngDevMode ? [{ debugName: "sourceHtml" }] : (
    /* istanbul ignore next */
    []
  ));
  pagePath = input.required(...ngDevMode ? [{ debugName: "pagePath" }] : (
    /* istanbul ignore next */
    []
  ));
  applyingDraft = input(false, ...ngDevMode ? [{ debugName: "applyingDraft" }] : (
    /* istanbul ignore next */
    []
  ));
  generatedHtml = output();
  detectedIaHeading = viewChild("detectedIaHeading", ...ngDevMode ? [{ debugName: "detectedIaHeading" }] : (
    /* istanbul ignore next */
    []
  ));
  depth = 2;
  sectionLimits = TOPIC_PAGE_SECTION_LIMITS;
  loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
    /* istanbul ignore next */
    []
  ));
  generating = signal(false, ...ngDevMode ? [{ debugName: "generating" }] : (
    /* istanbul ignore next */
    []
  ));
  clearing = signal(false, ...ngDevMode ? [{ debugName: "clearing" }] : (
    /* istanbul ignore next */
    []
  ));
  includeHeroImage = signal(false, ...ngDevMode ? [{ debugName: "includeHeroImage" }] : (
    /* istanbul ignore next */
    []
  ));
  includeSocialMedia = signal(false, ...ngDevMode ? [{ debugName: "includeSocialMedia" }] : (
    /* istanbul ignore next */
    []
  ));
  progress = signal(0, ...ngDevMode ? [{ debugName: "progress" }] : (
    /* istanbul ignore next */
    []
  ));
  result = signal(null, ...ngDevMode ? [{ debugName: "result" }] : (
    /* istanbul ignore next */
    []
  ));
  counterpartResult = signal(null, ...ngDevMode ? [{ debugName: "counterpartResult" }] : (
    /* istanbul ignore next */
    []
  ));
  detectedDisplayTree = computed(() => {
    const result = this.result();
    const counterpart = this.counterpartResult();
    const tree = this.bilingualDisplayTree(result, counterpart);
    this.applyDetectedIaListStyles(tree);
    return tree;
  }, ...ngDevMode ? [{ debugName: "detectedDisplayTree" }] : (
    /* istanbul ignore next */
    []
  ));
  counterpartDisplayTree = computed(() => {
    const result = this.counterpartResult();
    const counterpart = this.result();
    const tree = this.bilingualDisplayTree(result, counterpart);
    this.applyDetectedIaListStyles(tree);
    return tree;
  }, ...ngDevMode ? [{ debugName: "counterpartDisplayTree" }] : (
    /* istanbul ignore next */
    []
  ));
  crawlDiscrepancyCount = computed(() => {
    const active = this.result();
    const counterpart = this.counterpartResult();
    if (!active || !counterpart)
      return 0;
    return this.countMissingCounterparts(active.tree, counterpart.tree) + this.countMissingCounterparts(counterpart.tree, active.tree);
  }, ...ngDevMode ? [{ debugName: "crawlDiscrepancyCount" }] : (
    /* istanbul ignore next */
    []
  ));
  crawlRedirectCount = computed(() => this.countRedirects(this.result()?.tree ?? []) + this.countRedirects(this.counterpartResult()?.tree ?? []), ...ngDevMode ? [{ debugName: "crawlRedirectCount" }] : (
    /* istanbul ignore next */
    []
  ));
  suggestionTree = signal([], ...ngDevMode ? [{ debugName: "suggestionTree" }] : (
    /* istanbul ignore next */
    []
  ));
  suggestionDisplayTree = computed(() => {
    const sourceRoot = this.result()?.tree[0];
    if (!sourceRoot)
      return [];
    const tree = [
      {
        label: sourceRoot.label,
        data: {
          h1: sourceRoot.data?.h1 ?? String(sourceRoot.label ?? ""),
          url: sourceRoot.data?.url ?? "",
          visits: sourceRoot.data?.visits,
          originalParent: sourceRoot.data?.originalParent,
          isRoot: true,
          isCategory: false
        },
        draggable: false,
        droppable: false,
        expanded: true,
        children: this.suggestionTree()
      }
    ];
    this.applyIaListStyles(tree);
    return tree;
  }, ...ngDevMode ? [{ debugName: "suggestionDisplayTree" }] : (
    /* istanbul ignore next */
    []
  ));
  existingTopicPage = signal(false, ...ngDevMode ? [{ debugName: "existingTopicPage" }] : (
    /* istanbul ignore next */
    []
  ));
  unmatchedSelected = signal([], ...ngDevMode ? [{ debugName: "unmatchedSelected" }] : (
    /* istanbul ignore next */
    []
  ));
  unmatchedSelectedCount = computed(() => this.unmatchedSelected().length, ...ngDevMode ? [{ debugName: "unmatchedSelectedCount" }] : (
    /* istanbul ignore next */
    []
  ));
  error = signal(false, ...ngDevMode ? [{ debugName: "error" }] : (
    /* istanbul ignore next */
    []
  ));
  canonicalUrl = computed(() => {
    const path = this.pagePath();
    return path ? generateUrl(path, "live") : "";
  }, ...ngDevMode ? [{ debugName: "canonicalUrl" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    effect(() => {
      const path = this.pagePath();
      if (path === this.loadedPagePath)
        return;
      this.loadedPagePath = path;
      untracked(() => this.loadSavedPlan(path));
    });
  }
  checkIa() {
    return __async(this, null, function* () {
      const rootUrl = this.canonicalUrl();
      const path = this.pagePath();
      if (!rootUrl || this.loading() || this.clearing())
        return;
      this.loading.set(true);
      this.progress.set(0);
      this.error.set(false);
      try {
        const { counterpartPath } = this.pairedPageContext(this.pagePath());
        const counterpartUrl = counterpartPath ? generateUrl(counterpartPath, "live") : "";
        let activeProgress = 0;
        let counterpartProgress = counterpartUrl ? 0 : 100;
        const updateProgress = () => this.progress.set(Math.round((activeProgress + counterpartProgress) / 2));
        const crawl = (url, update) => this.topicIaService.buildIaTree(url, this.depth, {
          onStart: () => update(5),
          onProgress: (processed, total) => update(total ? Math.max(5, Math.round(processed / total * 100)) : 5),
          onDone: () => update(100)
        });
        const [result, counterpart, counterpartSource] = yield Promise.all([
          crawl(rootUrl, (value) => {
            activeProgress = value;
            updateProgress();
          }),
          counterpartUrl ? crawl(counterpartUrl, (value) => {
            counterpartProgress = value;
            updateProgress();
          }) : Promise.resolve(null),
          counterpartUrl ? this.fetchService.fetchContentAndStatus(counterpartUrl, "prod", 1, "none", true).catch(() => null) : Promise.resolve(null)
        ]);
        if (this.pagePath() !== path)
          return;
        this.indexDetectedLevels(result.tree);
        this.result.set(result);
        this.counterpartResult.set(counterpart);
        const suggestionTree = this.buildSuggestionTree(result.suggestedSections.map((section) => ({
          key: section.key,
          items: section.nodes.map((node) => this.planItemFromNode(node))
        })));
        const currentPage = this.sectionExtractor.extract(this.sourceHtml(), rootUrl);
        this.existingTopicPage.set(currentPage.isTopicPage);
        this.currentSections = currentPage.sections;
        this.addCurrentLinksMissingFromIa(suggestionTree);
        const liveItems = counterpart ? yield this.verifyExistingLinks(suggestionTree, counterpart) : [];
        if (this.pagePath() !== path)
          return;
        this.sortInitialSuggestions(suggestionTree);
        this.applySuggestionStates(suggestionTree);
        this.suggestionTree.set(suggestionTree);
        if (counterpart && counterpartPath) {
          const current = counterpartSource?.status === 200 ? this.sectionExtractor.extract(counterpartSource.doc.documentElement.outerHTML, counterpartSource.finalUrl || counterpart.rootUrl) : null;
          this.saveCounterpartPlan(counterpartPath, counterpart, liveItems, current);
        }
        this.saveTopicPagePlan();
        this.scrollToDetectedIaIfNeeded();
      } catch (e) {
        this.error.set(true);
      } finally {
        this.loading.set(false);
      }
    });
  }
  nodeUrl(node) {
    return node.data?.url ?? "";
  }
  nodeVisits(node) {
    const visits = node.data?.visits;
    const locale = this.translate.currentLang()?.startsWith("fr") ? "fr-CA" : "en-CA";
    return visits === void 0 ? null : new Intl.NumberFormat(locale).format(visits);
  }
  nodeLevel(node) {
    return this.detectedLevels.get(this.sectionExtractor.normalizeUrl(node.data?.url ?? "")) ?? null;
  }
  nodePrimaryLabel(node) {
    return String(node.label ?? "").split(" / ", 1)[0];
  }
  nodeSecondaryLabel(node) {
    const label = String(node.label ?? "");
    const separator = label.indexOf(" / ");
    return separator < 0 ? null : label.slice(separator + 3);
  }
  sectionLabelKey(node) {
    return `editPages.templates.topicIa.suggested.${node.data?.sectionKey}`;
  }
  handleSuggestionDrop(event) {
    const dragNode = event.dragNode;
    const dropNode = event.dropNode;
    if (!dragNode || !dropNode || dragNode.data?.isCategory || dragNode.data?.httpStatus !== void 0)
      return;
    const tree = this.suggestionTree();
    const sourceCategory = tree.find((category) => category.children?.includes(dragNode));
    const targetCategory = dropNode.data?.isCategory ? dropNode : tree.find((category) => category.children?.includes(dropNode));
    if (!sourceCategory || !targetCategory?.data?.isCategory)
      return;
    const sourceChildren = sourceCategory.children ?? [];
    const sourceIndex = sourceChildren.indexOf(dragNode);
    if (sourceIndex < 0)
      return;
    let targetIndex = 0;
    if (!dropNode.data?.isCategory) {
      const targetChildren = targetCategory.children ?? [];
      const dropIndex = targetChildren.indexOf(dropNode);
      if (dropIndex < 0)
        return;
      const dropRow = event.originalEvent?.currentTarget;
      const bounds = dropRow instanceof HTMLElement ? dropRow.getBoundingClientRect() : null;
      const insertAfter = !!bounds && !!event.originalEvent && event.originalEvent.clientY - bounds.top >= bounds.height / 2;
      targetIndex = dropIndex + (insertAfter ? 1 : 0);
    }
    sourceChildren.splice(sourceIndex, 1);
    if (sourceCategory === targetCategory && sourceIndex < targetIndex)
      targetIndex -= 1;
    targetCategory.children ??= [];
    targetCategory.children.splice(Math.max(0, Math.min(targetIndex, targetCategory.children.length)), 0, dragNode);
    targetCategory.expanded = true;
    this.applySuggestionStates(tree);
    this.suggestionTree.set([...tree]);
    this.saveTopicPagePlan();
  }
  generateTopicPage() {
    const path = this.pagePath();
    if (!path || !this.sourceHtml() || !this.result() || this.generating() || this.applyingDraft())
      return;
    if (this.unmatchedSelectedCount()) {
      this.messageService.add({
        severity: "warn",
        summary: this.translate.instant("editPages.templates.topicIa.unmatchedSelectionSummary"),
        detail: this.translate.instant("editPages.templates.topicIa.unmatchedSelectionDetail", { count: this.unmatchedSelectedCount() })
      });
      return;
    }
    this.generating.set(true);
    try {
      this.saveTopicPagePlan();
      const plan = this.projectState.getTopicPagePlan(path);
      if (!plan)
        return;
      const metadataIntroduction = this.metadataIntroduction(plan.sourceLanguage);
      const usesMetadataIntroduction = this.topicPageGenerator.usesMetadataIntroduction(this.sourceHtml(), metadataIntroduction);
      const { counterpartPath } = this.pairedPageContext(path);
      const counterpartPlan = counterpartPath ? this.projectState.getTopicPagePlan(counterpartPath) : null;
      if (counterpartPath && !counterpartPlan || this.unmatchedSelectedCount()) {
        this.messageService.add({ severity: "warn", summary: this.translate.instant("editPages.templates.topicIa.pairedDraftFailed") });
        return;
      }
      this.generatedHtml.emit({
        path,
        html: this.topicPageGenerator.generate(this.sourceHtml(), plan, metadataIntroduction),
        counterpart: counterpartPlan ? {
          path: counterpartPath,
          plan: counterpartPlan,
          introduction: this.metadataIntroduction(counterpartPlan.sourceLanguage, counterpartPath)
        } : void 0
      });
      if (usesMetadataIntroduction) {
        this.messageService.add({
          severity: "warn",
          summary: this.translate.instant("editPages.templates.topicIa.generatedIntroductionWarningSummary"),
          detail: this.translate.instant("editPages.templates.topicIa.generatedIntroductionWarningDetail"),
          sticky: true
        });
      }
    } finally {
      this.generating.set(false);
    }
  }
  clearResults() {
    return __async(this, null, function* () {
      const path = this.pagePath();
      if (!path || this.loading() || this.generating() || this.applyingDraft() || this.clearing())
        return;
      const { paths } = this.pairedPageContext(path);
      const pairedPaths = paths ? [paths.en, paths.fr].filter(Boolean) : [path];
      new Set(pairedPaths).forEach((pairedPath) => this.projectState.clearTopicPagePlan(pairedPath));
      this.error.set(false);
      this.progress.set(0);
      this.loadSavedPlan(path);
      this.clearing.set(true);
      try {
        if (yield this.projectState.saveProject().catch(() => false))
          return;
      } finally {
        this.clearing.set(false);
      }
      this.messageService.add({
        severity: "error",
        summary: this.translate.instant("editPages.templates.topicIa.clearSaveError"),
        sticky: true
      });
    });
  }
  updateIncludeHeroImage(value) {
    this.includeHeroImage.set(value);
    this.saveTopicPagePlan();
  }
  updateIncludeSocialMedia(value) {
    this.includeSocialMedia.set(value);
    this.saveTopicPagePlan();
  }
  metadataIntroduction(language, path = this.pagePath()) {
    const node = this.projectState.findNodeByPath(this.projectState.getProject().projectData, path, language);
    const data = node?.data;
    if (!data)
      return "";
    const acceptedPrototype = this.tableMetadata.approvalStatus(data) ? data.prototype?.[language].description?.trim() : "";
    if (acceptedPrototype)
      return acceptedPrototype;
    const field = data.metadataReview?.[language].description;
    if (!field || field.status === "rejected" || field.status === "noChange")
      return "";
    return (field.edited ?? field.ai).trim();
  }
  previousSectionLabelKey(node) {
    return `editPages.templates.topicIa.suggested.${node.data?.currentSection}`;
  }
  addCurrentLinksMissingFromIa(tree) {
    if (!this.existingTopicPage())
      return;
    const existingUrls = new Set(tree.flatMap((category) => category.children ?? []).flatMap((node) => [node.data?.url, node.data?.finalUrl]).map((url) => this.sectionExtractor.normalizeUrl(url ?? "")).filter(Boolean));
    for (const [url, current] of this.currentSections) {
      if (existingUrls.has(url))
        continue;
      const targetSection = current.section === "mostRequested" ? "notSuggested" : current.section;
      const category = tree.find((node) => node.data?.sectionKey === targetSection);
      if (!category)
        continue;
      category.children ??= [];
      category.children.push({
        label: current.label,
        data: {
          h1: current.label,
          url,
          visits: this.topicIaService.getVisitsForUrl(url) ?? void 0,
          description: current.description,
          dropdownOptionCount: current.dropdownOptionCount,
          currentSection: current.section,
          isCategory: false,
          missingFromIa: true
        },
        draggable: true,
        droppable: false
      });
    }
  }
  applySuggestionStates(tree) {
    for (const category of tree) {
      const targetSection = category.data?.sectionKey;
      if (!targetSection)
        continue;
      for (const node of category.children ?? []) {
        const current = this.currentLink(node.data);
        if (node.data) {
          node.data.currentSection = current?.section;
          node.data.description ??= current?.description;
          node.data.diffState = !this.existingTopicPage() ? targetSection === "notSuggested" ? "suggested" : "new" : targetSection === "notSuggested" ? current ? "remove" : "suggested" : node.data.missingFromIa ? current?.section === targetSection ? "missingIaMatch" : "missingIaMove" : !current ? "new" : current.section === targetSection ? "match" : "move";
        }
      }
    }
    this.groupNotSuggestedPillRows(tree);
  }
  sortInitialSuggestions(tree) {
    const byVisits = (left, right) => (right.data?.visits ?? -1) - (left.data?.visits ?? -1);
    const liveOrder = (node, section) => {
      const current = this.currentLink(node.data);
      return current?.section === section ? current.order : null;
    };
    for (const category of tree) {
      const children = category.children;
      if (!children?.length)
        continue;
      if (category.data?.sectionKey === "mostRequested") {
        category.children = [...children].sort(byVisits);
        continue;
      }
      if (category.data?.sectionKey !== "doormats" && category.data?.sectionKey !== "features")
        continue;
      const section = category.data.sectionKey;
      category.children = [...children].sort((left, right) => {
        const leftOrder = liveOrder(left, section);
        const rightOrder = liveOrder(right, section);
        if (leftOrder !== null && rightOrder !== null)
          return leftOrder - rightOrder;
        if (leftOrder !== null)
          return -1;
        if (rightOrder !== null)
          return 1;
        return byVisits(left, right);
      });
    }
  }
  currentLink(item) {
    return this.currentSections.get(this.sectionExtractor.normalizeUrl(item?.url ?? "")) ?? this.currentSections.get(this.sectionExtractor.normalizeUrl(item?.finalUrl ?? ""));
  }
  groupNotSuggestedPillRows(tree) {
    const notSuggested = tree.find((node) => node.data?.sectionKey === "notSuggested");
    if (!notSuggested?.children?.length)
      return;
    const isBroken = (node) => node.data?.httpStatus !== void 0;
    const hasPill = (node) => node.data?.missingFromIa === true || !!node.data?.currentSection && ["move", "remove", "missingIaMove"].includes(node.data.diffState ?? "");
    const hasRedNode = notSuggested.children.some((node) => node.data?.diffState === "remove");
    const hasBrokenLink = notSuggested.children.some(isBroken);
    notSuggested.children = [
      ...notSuggested.children.filter(isBroken),
      ...notSuggested.children.filter((node) => !isBroken(node) && hasPill(node)),
      ...notSuggested.children.filter((node) => !isBroken(node) && !hasPill(node))
    ];
    if (hasBrokenLink || hasRedNode)
      notSuggested.expanded = true;
  }
  buildSuggestionTree(sections) {
    return sections.map((section) => ({
      label: section.key,
      data: {
        h1: section.key,
        url: "",
        isCategory: true,
        sectionKey: section.key
      },
      draggable: false,
      droppable: true,
      expanded: section.key !== "notSuggested",
      children: section.items.map((item) => ({
        label: item.label,
        data: {
          h1: item.label,
          url: item.url,
          visits: item.visits,
          description: item.description,
          originalParent: item.originalParent,
          currentSection: item.currentSection,
          missingFromIa: item.missingFromIa,
          dropdownOptionCount: item.dropdownOptionCount,
          httpStatus: item.httpStatus,
          alternateLanguageUrl: item.alternateLanguageUrl,
          finalUrl: item.finalUrl,
          isCategory: false
        },
        draggable: item.httpStatus === void 0,
        droppable: false
      }))
    }));
  }
  planItemFromNode(node) {
    return {
      label: String(node.label ?? node.data?.h1 ?? node.data?.url ?? ""),
      url: node.data?.url ?? "",
      visits: node.data?.visits,
      description: "description" in (node.data ?? {}) ? node.data.description : void 0,
      originalParent: node.data?.originalParent,
      currentSection: "currentSection" in (node.data ?? {}) ? node.data.currentSection : void 0,
      missingFromIa: "missingFromIa" in (node.data ?? {}) ? node.data.missingFromIa : void 0,
      dropdownOptionCount: node.data?.dropdownOptionCount,
      httpStatus: node.data?.httpStatus,
      alternateLanguageUrl: node.data?.alternateLanguageUrl,
      finalUrl: node.data?.finalUrl
    };
  }
  saveTopicPagePlan() {
    const result = this.result();
    const path = this.pagePath();
    if (!result || !path)
      return;
    const sections = this.suggestionTree().map((category) => ({
      key: category.data.sectionKey,
      items: (category.children ?? []).map((node) => this.planItemFromNode(node))
    }));
    const plan = this.createPlan(result, getUrlLang(path) ?? "en", sections, this.existingTopicPage());
    this.projectState.setTopicPagePlan(path, plan);
    this.synchronizeCounterpartPlan(path, plan);
  }
  verifyExistingLinks(tree, counterpart) {
    return __async(this, null, function* () {
      const language = getUrlLang(counterpart.rootUrl);
      if (!language)
        return [];
      const items = counterpart.suggestedSections.flatMap((section) => section.nodes.map((node) => this.planItemFromNode(node)));
      const index = this.buildCounterpartIndex(items);
      const existing = tree.flatMap((section) => section.children ?? []).map((node) => node.data).filter((item) => !!item?.missingFromIa && this.counterpartStatus(item, index) !== "matched");
      const verified = [];
      for (const item of existing) {
        const pair = yield this.topicIaService.verifyLiveCounterpart(item.url, language);
        if (!pair)
          continue;
        item.finalUrl = pair.sourceFinalUrl;
        item.alternateLanguageUrl = pair.counterpart.url;
        if (this.counterpartStatus(item, index) === "matched")
          continue;
        const target = this.planItemFromNode({ data: pair.counterpart });
        target.missingFromIa = true;
        verified.push(target);
        this.addCounterpartToIndex(index, target);
      }
      return verified;
    });
  }
  saveCounterpartPlan(path, result, liveItems, current) {
    const language = getUrlLang(path) ?? getUrlLang(result.rootUrl) ?? "en";
    const sections = result.suggestedSections.map((section) => ({
      key: section.key,
      items: section.nodes.map((node) => this.planItemFromNode(node))
    }));
    sections.find((section) => section.key === "notSuggested")?.items.push(...liveItems);
    for (const section of sections) {
      for (const item of section.items) {
        const existing = current?.sections.get(this.sectionExtractor.normalizeUrl(item.url)) ?? current?.sections.get(this.sectionExtractor.normalizeUrl(item.finalUrl ?? ""));
        if (!existing)
          continue;
        item.currentSection = existing.section;
        item.description = existing.description;
      }
    }
    this.projectState.setTopicPagePlan(path, this.createPlan(result, language, sections, current?.isTopicPage ?? false));
  }
  createPlan(result, sourceLanguage, sections, existingTopicPage) {
    return {
      schemaVersion: 1,
      rootUrl: result.rootUrl,
      depth: result.depth,
      crawledAt: result.crawledAt,
      sourceLanguage,
      includeHeroImage: this.includeHeroImage(),
      includeSocialMedia: this.includeSocialMedia(),
      existingTopicPage,
      visitsLoaded: result.visitsLoaded,
      breadcrumb: result.breadcrumb.map((item) => __spreadValues({}, item)),
      parentLinkFound: null,
      brokenLinks: result.brokenLinks.map((item) => __spreadValues({}, item)),
      detectedIa: result.tree.map((node) => this.storeDetectedNode(node)),
      sections
    };
  }
  synchronizeCounterpartPlan(path, sourcePlan) {
    const { counterpartPath } = this.pairedPageContext(path);
    if (!counterpartPath)
      return;
    const counterpartPlan = this.projectState.getTopicPagePlan(counterpartPath);
    if (!counterpartPlan)
      return;
    const available = counterpartPlan.sections.flatMap((section) => section.items.map((item) => ({ item })));
    const used = /* @__PURE__ */ new Set();
    const sections = sourcePlan.sections.map((section) => ({ key: section.key, items: [] }));
    const unmatchedSelected = [];
    for (const sourceSection of sourcePlan.sections) {
      const targetSection = sections.find((section) => section.key === sourceSection.key);
      for (const sourceItem of sourceSection.items) {
        const match = available.find(({ item }) => !used.has(item) && this.areCounterparts(sourceItem, item));
        if (match) {
          used.add(match.item);
          targetSection.items.push(match.item);
        } else if (sourceSection.key !== "notSuggested") {
          unmatchedSelected.push(sourceItem);
        }
      }
    }
    const notSuggested = sections.find((section) => section.key === "notSuggested");
    notSuggested.items.push(...available.filter(({ item }) => !used.has(item)).map(({ item }) => item));
    const synchronized = __spreadProps(__spreadValues({}, counterpartPlan), {
      includeHeroImage: sourcePlan.includeHeroImage,
      includeSocialMedia: sourcePlan.includeSocialMedia,
      sections
    });
    this.projectState.setTopicPagePlan(counterpartPath, synchronized);
    this.unmatchedSelected.set(unmatchedSelected);
  }
  findUnmatchedSelected(sourcePlan, counterpartPlan) {
    const counterpartItems = counterpartPlan.sections.flatMap((section) => section.items);
    const counterpartIndex = this.buildCounterpartIndex(counterpartItems);
    return sourcePlan.sections.filter((section) => section.key !== "notSuggested").flatMap((section) => section.items).filter((item) => this.counterpartStatus(item, counterpartIndex) !== "matched");
  }
  areCounterparts(left, right) {
    return this.counterpartStatus(left, this.buildCounterpartIndex([right])) === "matched";
  }
  loadSavedPlan(path) {
    const plan = path ? this.projectState.getTopicPagePlan(path) : null;
    if (!plan) {
      this.result.set(null);
      this.counterpartResult.set(null);
      this.suggestionTree.set([]);
      this.currentSections = /* @__PURE__ */ new Map();
      this.detectedLevels = /* @__PURE__ */ new Map();
      this.existingTopicPage.set(false);
      this.includeHeroImage.set(false);
      this.includeSocialMedia.set(false);
      this.unmatchedSelected.set([]);
      return;
    }
    this.depth = plan.depth;
    this.includeHeroImage.set(plan.includeHeroImage === true);
    this.includeSocialMedia.set(plan.includeSocialMedia === true);
    const detectedTree = plan.detectedIa.map((node) => this.restoreDetectedNode(node));
    this.indexDetectedLevels(detectedTree);
    this.currentSections = /* @__PURE__ */ new Map();
    for (const section of plan.sections) {
      for (const item of section.items) {
        if (!item.currentSection)
          continue;
        this.currentSections.set(this.sectionExtractor.normalizeUrl(item.url), {
          section: item.currentSection,
          label: item.label,
          description: item.description,
          order: 0
        });
      }
    }
    const suggestionTree = this.buildSuggestionTree(plan.sections);
    this.existingTopicPage.set(plan.existingTopicPage);
    this.applySuggestionStates(suggestionTree);
    this.suggestionTree.set(suggestionTree);
    this.result.set(this.resultFromPlan(plan, detectedTree));
    const { counterpartPath } = this.pairedPageContext(path);
    const counterpartPlan = counterpartPath ? this.projectState.getTopicPagePlan(counterpartPath) : null;
    this.counterpartResult.set(counterpartPlan ? this.resultFromPlan(counterpartPlan) : null);
    this.unmatchedSelected.set(counterpartPlan ? this.findUnmatchedSelected(plan, counterpartPlan) : []);
  }
  resultFromPlan(plan, detectedTree = plan.detectedIa.map((node) => this.restoreDetectedNode(node))) {
    return {
      rootUrl: plan.rootUrl,
      depth: plan.depth,
      tree: detectedTree,
      breadcrumb: plan.breadcrumb.map((item) => __spreadValues({}, item)),
      brokenLinks: plan.brokenLinks.map((item) => __spreadValues({}, item)),
      suggestedSections: plan.sections.map((section) => ({
        key: section.key,
        nodes: section.items.map((item) => ({
          label: item.label,
          data: {
            h1: item.label,
            url: item.url,
            visits: item.visits,
            originalParent: item.originalParent,
            dropdownOptionCount: item.dropdownOptionCount,
            httpStatus: item.httpStatus,
            alternateLanguageUrl: item.alternateLanguageUrl,
            finalUrl: item.finalUrl
          },
          children: []
        }))
      })),
      visitsLoaded: plan.visitsLoaded,
      crawledAt: plan.crawledAt
    };
  }
  crawlLanguageKey(result) {
    return `editPages.templates.topicIa.language.${getUrlLang(result.rootUrl) === "fr" ? "fr" : "en"}`;
  }
  missingCrawlLabelKey(node) {
    if (node.data?.bilingualIssue === "unpairable")
      return "editPages.templates.topicIa.noAlternateLanguageLink";
    return `editPages.templates.topicIa.missingFromCrawl.${node.data?.missingFromLanguage ?? "en"}`;
  }
  redirectSummaryKey() {
    return `editPages.templates.topicIa.redirectSummary.${this.crawlRedirectCount() === 1 ? "one" : "other"}`;
  }
  isRedirect(node) {
    const requested = this.sectionExtractor.normalizeUrl(node.data?.url ?? "");
    const final = this.sectionExtractor.normalizeUrl(node.data?.finalUrl ?? "");
    return !!requested && !!final && requested !== final;
  }
  pairedPageContext(path) {
    const paths = this.projectState.getBothPaths(path);
    const language = getUrlLang(path) ?? "en";
    return { paths, counterpartPath: paths?.[language === "en" ? "fr" : "en"] ?? "" };
  }
  countMissingCounterparts(source, target) {
    const sourceItems = this.flattenDetectedTree(source).map((node) => node.data).filter(isDefined);
    const targetIndex = this.buildDetectedCounterpartIndex(sourceItems, target);
    return sourceItems.filter((item) => this.counterpartStatus(item, targetIndex) !== "matched").length;
  }
  countRedirects(nodes) {
    let count = 0;
    const walk = (items) => {
      for (const node of items) {
        if (this.isRedirect(node))
          count += 1;
        walk(node.children ?? []);
      }
    };
    walk(nodes);
    return count;
  }
  scrollToDetectedIaIfNeeded() {
    if (!this.crawlDiscrepancyCount() && !this.crawlRedirectCount())
      return;
    requestAnimationFrame(() => {
      const heading = this.detectedIaHeading()?.nativeElement;
      if (!heading)
        return;
      heading.focus({ preventScroll: true });
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      heading.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  }
  bilingualDisplayTree(result, counterpart) {
    if (!result)
      return [];
    const sourceItems = this.flattenDetectedTree(result.tree).map((node) => node.data).filter(isDefined);
    const targetIndex = this.buildDetectedCounterpartIndex(sourceItems, counterpart?.tree ?? []);
    const missingLanguage = getUrlLang(counterpart?.rootUrl ?? "") ?? void 0;
    const expandAll = this.crawlDiscrepancyCount() > 0;
    return result.tree.map((node) => this.cloneDetectedNode(node, 1, expandAll, targetIndex, missingLanguage));
  }
  storeDetectedNode(node) {
    return {
      label: String(node.label ?? node.data?.h1 ?? node.data?.url ?? ""),
      url: node.data?.url ?? "",
      visits: node.data?.visits,
      originalParent: node.data?.originalParent,
      dropdownOptionCount: node.data?.dropdownOptionCount,
      httpStatus: node.data?.httpStatus,
      alternateLanguageUrl: node.data?.alternateLanguageUrl,
      finalUrl: node.data?.finalUrl,
      children: (node.children ?? []).map((child) => this.storeDetectedNode(child))
    };
  }
  restoreDetectedNode(node) {
    return {
      label: node.label,
      data: {
        h1: node.label,
        url: node.url,
        visits: node.visits,
        originalParent: node.originalParent,
        dropdownOptionCount: node.dropdownOptionCount,
        httpStatus: node.httpStatus,
        alternateLanguageUrl: node.alternateLanguageUrl,
        finalUrl: node.finalUrl
      },
      expanded: true,
      children: node.children.map((child) => this.restoreDetectedNode(child))
    };
  }
  indexDetectedLevels(tree) {
    const levels = /* @__PURE__ */ new Map();
    const walk = (nodes, level) => {
      for (const node of nodes) {
        const url = this.sectionExtractor.normalizeUrl(node.data?.url ?? "");
        if (url)
          levels.set(url, level);
        if (node.children?.length)
          walk(node.children, level + 1);
      }
    };
    walk(tree, 0);
    this.detectedLevels = levels;
  }
  applyIaListStyles(nodes, level = 0) {
    const darkMode = this.userSettings.darkMode();
    const backgrounds = darkMode ? TOPIC_TREE_BACKGROUNDS_DARK : TOPIC_TREE_BACKGROUNDS_LIGHT;
    for (const node of nodes) {
      const stateBackground = this.suggestionBackground(node, darkMode);
      node.styleClass = `border-2 border-green-500 border-round shadow-2 ${stateBackground ?? backgrounds[level % backgrounds.length]}`;
      if (node.children?.length)
        this.applyIaListStyles(node.children, level + 1);
    }
  }
  applyDetectedIaListStyles(nodes, level = 0) {
    const backgrounds = this.styleTreeNodeService.bgColors;
    for (const node of nodes) {
      node.styleClass = `border-2 border-primary border-round shadow-2 ${backgrounds[level % backgrounds.length]}`;
      if (node.children?.length)
        this.applyDetectedIaListStyles(node.children, level + 1);
    }
  }
  cloneDetectedNode(node, level = 1, expandAll = false, targetIndex = { aliases: /* @__PURE__ */ new Set(), alternateUrls: /* @__PURE__ */ new Set() }, missingLanguage) {
    const status = node.data ? this.counterpartStatus(node.data, targetIndex) : "matched";
    const hasIssue = !!missingLanguage && status !== "matched";
    return __spreadProps(__spreadValues({}, node), {
      data: node.data ? __spreadProps(__spreadValues({}, node.data), {
        missingFromLanguage: hasIssue ? missingLanguage : void 0,
        bilingualIssue: hasIssue ? status : void 0
      }) : void 0,
      expanded: expandAll || level === 1,
      children: (node.children ?? []).map((child) => this.cloneDetectedNode(child, level + 1, expandAll, targetIndex, missingLanguage))
    });
  }
  flattenDetectedTree(nodes) {
    return nodes.flatMap((node) => [node, ...this.flattenDetectedTree(node.children ?? [])]);
  }
  buildCounterpartIndex(items) {
    const index = { aliases: /* @__PURE__ */ new Set(), alternateUrls: /* @__PURE__ */ new Set() };
    for (const item of items)
      this.addCounterpartToIndex(index, item);
    return index;
  }
  buildDetectedCounterpartIndex(source, target) {
    const targetItems = this.flattenDetectedTree(target).map((node) => node.data).filter(isDefined);
    const index = this.buildCounterpartIndex(targetItems);
    const collectPublications = (items) => {
      const publications = /* @__PURE__ */ new Map();
      for (const item of items) {
        const identity = this.brokenPublicationIdentity(item);
        if (!identity)
          continue;
        const samePublication = publications.get(identity) ?? [];
        samePublication.push(item);
        publications.set(identity, samePublication);
      }
      return publications;
    };
    const targetPublications = collectPublications(targetItems);
    index.pairedBrokenPublications = /* @__PURE__ */ new Set();
    for (const [identity, items] of collectPublications(source)) {
      const oppositeIdentity = identity.startsWith("en:") ? "fr:" + identity.slice(3) : "en:" + identity.slice(3);
      if (items.length === 1 && targetPublications.get(oppositeIdentity)?.length === 1) {
        index.pairedBrokenPublications.add(items[0]);
      }
    }
    return index;
  }
  brokenPublicationIdentity(item) {
    if (item.httpStatus !== 404 || !item.url)
      return void 0;
    const match = /^https:\/\/(?:www\.)?canada\.ca\/(?:en\/revenue-agency\/services\/forms-publications|fr\/agence-revenu\/services\/formulaires-publications)\/publications\/([a-z]{1,4}\d{2,6})\.html(?:[?#].*)?$/i.exec(item.url);
    const language = match && getUrlLang(item.url);
    return language && match ? `${language}:${match[1].toLowerCase()}` : void 0;
  }
  addCounterpartToIndex(index, item) {
    for (const candidate of [item.url, item.finalUrl]) {
      const normalized = this.sectionExtractor.normalizeUrl(candidate ?? "");
      if (normalized)
        index.aliases.add(normalized);
    }
    const alternate = this.sectionExtractor.normalizeUrl(item.alternateLanguageUrl ?? "");
    if (alternate)
      index.alternateUrls.add(alternate);
  }
  counterpartStatus(item, counterpart) {
    const aliases = [item.url, item.finalUrl].map((candidate) => this.sectionExtractor.normalizeUrl(candidate ?? "")).filter(Boolean);
    const alternate = this.sectionExtractor.normalizeUrl(item.alternateLanguageUrl ?? "");
    if (alternate && counterpart.aliases.has(alternate) || aliases.some((alias) => counterpart.alternateUrls.has(alias)))
      return "matched";
    if (counterpart.pairedBrokenPublications?.has(item))
      return "matched";
    return alternate || item.httpStatus !== void 0 ? "missing" : "unpairable";
  }
  suggestionBackground(node, darkMode) {
    switch (node.data?.diffState) {
      case "new":
        return darkMode ? "bg-green-800 hover:bg-green-700 text-white" : "bg-green-100 hover:bg-green-200 text-black";
      case "move":
      case "missingIaMove":
        return darkMode ? "topic-bg-amber-700 topic-hover-amber-600 text-black" : "topic-bg-amber-100 topic-hover-amber-200 text-black";
      case "remove":
        return darkMode ? "bg-red-700 hover:bg-red-600 text-white" : "bg-red-100 hover:bg-red-200 text-black";
      default:
        return null;
    }
  }
  static \u0275fac = function TopicIaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TopicIaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TopicIaComponent, selectors: [["aida-topic-ia"]], viewQuery: function TopicIaComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.detectedIaHeading, _c06, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, inputs: { sourceHtml: [1, "sourceHtml"], pagePath: [1, "pagePath"], applyingDraft: [1, "applyingDraft"] }, outputs: { generatedHtml: "generatedHtml" }, features: [\u0275\u0275ProvidersFeature([TreeDragDropService])], decls: 33, vars: 33, consts: [["detectedIaHeading", ""], ["detectedTree", ""], ["brokenLinkPopover", ""], ["discrepancyPopover", ""], ["redirectPopover", ""], ["detectedBrokenLinkPopover", ""], [1, "mt-4"], [1, "topic-ia-instructions"], [3, "innerHTML"], [1, "flex", "flex-row", "flex-wrap", "align-items-end", "gap-3"], [1, "flex", "flex-column", "gap-1"], ["for", "topic-ia-depth", 1, "font-semibold"], ["inputId", "topic-ia-depth", 3, "ngModelChange", "ngModel", "max", "min", "showButtons"], ["icon", "pi pi-sitemap", 3, "onClick", "disabled", "label", "loading"], [1, "block", "mt-3", 3, "showValue", "value"], ["severity", "error", 1, "block", "mt-3", 3, "text"], ["severity", "warn", 3, "text"], [1, "flex", "align-items-center", "gap-2", "text-color-secondary"], [1, "pi", "pi-arrows-alt"], ["role", "list", 1, "topic-ia-legend"], ["role", "listitem"], ["aria-hidden", "true", 1, "topic-ia-legend-swatch", "topic-ia-legend-unchanged"], ["aria-hidden", "true", 1, "topic-ia-legend-swatch", "topic-ia-legend-new"], ["aria-hidden", "true", 1, "topic-ia-legend-swatch", "topic-ia-legend-moved"], ["aria-hidden", "true", 1, "topic-ia-legend-swatch", "topic-ia-legend-removed"], ["draggableScope", "topicPageSuggestions", "droppableScope", "topicPageSuggestions", 3, "onNodeDrop", "draggableNodes", "droppableNodes", "validateDrop", "value"], ["pTemplate", "default"], [1, "flex", "flex-row", "flex-wrap", "justify-content-end", "align-items-end", "gap-3", "mt-3"], ["severity", "warn", 1, "w-full"], [1, "border-1", "surface-border", "border-round", "px-3", "pb-2", "m-0"], [1, "font-semibold", "px-1", "mb-2"], [1, "flex", "flex-row", "flex-wrap", "align-items-center", "gap-3"], [1, "flex", "align-items-center", "gap-2"], ["inputId", "topic-ia-include-hero-image", 3, "ngModelChange", "binary", "ngModel"], ["for", "topic-ia-include-hero-image"], ["inputId", "topic-ia-include-social-media", 3, "ngModelChange", "binary", "ngModel"], ["for", "topic-ia-include-social-media"], [1, "flex", "flex-row", "flex-wrap", "align-items-center", "justify-content-end", "gap-3"], ["icon", "pi pi-file-edit", 3, "onClick", "disabled", "label", "loading"], ["icon", "pi pi-trash", "severity", "secondary", 3, "onClick", "disabled", "label"], ["tabindex", "-1"], [1, "flex", "align-items-center", "gap-2", "w-full"], ["aria-hidden", "true", 1, "pi", "pi-arrows-alt", "text-color-secondary"], ["rel", "noopener noreferrer", "target", "_blank", 1, "ia-label", 3, "href"], [1, "text-color-secondary"], [1, "font-bold"], [1, "topic-ia-count", "ml-2"], [1, "topic-ia-limit-pill", "ml-2"], ["aria-hidden", "true", 1, "pi", "pi-arrows-alt", "cursor-move", "text-color-secondary"], [1, "flex", "align-items-end", "gap-1"], ["rel", "noopener noreferrer", "target", "_blank", 1, "ia-label", "flex", "flex-column", 3, "href"], [1, "text-color-secondary", "text-sm"], [1, "topic-ia-badge"], [1, "topic-ia-status-pill", "topic-ia-status-missing"], [1, "flex", "align-items-center", "gap-1"], ["aria-hidden", "true", 1, "pi", "pi-exclamation-triangle"], [1, "topic-ia-broken-pill"], ["icon", "pi pi-question-circle", "rounded", "", "severity", "secondary", "size", "small", "text", "", 3, "onClick", "ariaLabel"], ["styleClass", "w-30rem max-w-full"], [1, "flex", "flex-column", "gap-2"], ["rel", "noopener noreferrer", "target", "_blank", 1, "topic-ia-broken-url", "ml-1", 3, "href"], [1, "mb-0", "mt-2"], ["rel", "noopener noreferrer", "target", "_blank", 3, "href"], [1, "block", "mb-3", 3, "severity", "text"], ["severity", "info", 1, "block", "mb-3", 3, "text"], [1, "topic-ia-bilingual-trees"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [3, "value"], [1, "text-color-secondary", "ml-2"], [1, "inline-flex", "align-items-center", "gap-1", "ml-2"], [1, "topic-ia-discrepancy-pill"], [1, "topic-ia-redirect-pill"], ["aria-hidden", "true", 1, "pi", "pi-directions"]], template: function TopicIaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 6)(1, "ol", 7)(2, "li");
      \u0275\u0275element(3, "p", 8);
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275elementStart(5, "ul")(6, "li");
      \u0275\u0275element(7, "p", 8);
      \u0275\u0275pipe(8, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(9, "li");
      \u0275\u0275element(10, "p", 8);
      \u0275\u0275pipe(11, "translate");
      \u0275\u0275elementStart(12, "ul")(13, "li");
      \u0275\u0275element(14, "p", 8);
      \u0275\u0275pipe(15, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(16, "li");
      \u0275\u0275element(17, "p", 8);
      \u0275\u0275pipe(18, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "li");
      \u0275\u0275element(20, "p", 8);
      \u0275\u0275pipe(21, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "div", 9)(23, "div", 10)(24, "label", 11);
      \u0275\u0275text(25);
      \u0275\u0275pipe(26, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "p-inputnumber", 12);
      \u0275\u0275twoWayListener("ngModelChange", function TopicIaComponent_Template_p_inputnumber_ngModelChange_27_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.depth, $event) || (ctx.depth = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "p-button", 13);
      \u0275\u0275pipe(29, "translate");
      \u0275\u0275listener("onClick", function TopicIaComponent_Template_p_button_onClick_28_listener() {
        return ctx.checkIa();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(30, TopicIaComponent_Conditional_30_Template, 1, 2, "p-progressbar", 14);
      \u0275\u0275conditionalCreate(31, TopicIaComponent_Conditional_31_Template, 2, 3, "p-message", 15);
      \u0275\u0275conditionalCreate(32, TopicIaComponent_Conditional_32_Template, 62, 56);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_16_0;
      \u0275\u0275advance(3);
      \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(4, 17, "editPages.templates.topicIa.instructions.step1"), \u0275\u0275sanitizeHtml);
      \u0275\u0275advance(4);
      \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(8, 19, "editPages.templates.topicIa.instructions.step1Detail"), \u0275\u0275sanitizeHtml);
      \u0275\u0275advance(3);
      \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(11, 21, "editPages.templates.topicIa.instructions.step2"), \u0275\u0275sanitizeHtml);
      \u0275\u0275advance(4);
      \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(15, 23, "editPages.templates.topicIa.instructions.placeholders"), \u0275\u0275sanitizeHtml);
      \u0275\u0275advance(3);
      \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(18, 25, "editPages.templates.topicIa.instructions.step3"), \u0275\u0275sanitizeHtml);
      \u0275\u0275advance(3);
      \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(21, 27, "editPages.templates.topicIa.instructions.step4"), \u0275\u0275sanitizeHtml);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(26, 29, "editPages.templates.topicIa.depth"));
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("ngModel", ctx.depth);
      \u0275\u0275property("max", 6)("min", 1)("showButtons", true);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", !ctx.canonicalUrl() || ctx.clearing())("label", \u0275\u0275pipeBind1(29, 31, "editPages.templates.topicIa.getSubpages"))("loading", ctx.loading());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.loading() ? 30 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 31 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_16_0 = ctx.result()) ? 32 : -1, tmp_16_0);
    }
  }, dependencies: [FormsModule, NgControlStatus, NgModel, NgTemplateOutlet, ButtonModule, Button, PrimeTemplate, CheckboxModule, Checkbox, InputNumberModule, InputNumber, MessageModule, Message, PopoverModule, Popover, ProgressBarModule, ProgressBar, TreeModule, Tree, TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.topic-ia-legend[_ngcontent-%COMP%], \n.topic-ia-legend[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n}\n.topic-ia-legend[_ngcontent-%COMP%] {\n  flex-wrap: wrap;\n  gap: 0.5rem 1rem;\n  justify-content: flex-end;\n  margin-bottom: 0.5rem;\n}\n.topic-ia-legend[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  gap: 0.375rem;\n  white-space: nowrap;\n}\n.topic-ia-legend-swatch[_ngcontent-%COMP%] {\n  border: 1px solid var(--p-surface-400);\n  border-radius: 0.25rem;\n  display: inline-block;\n  height: 1rem;\n  width: 1rem;\n}\n.topic-ia-legend-unchanged[_ngcontent-%COMP%] {\n  background: var(--p-surface-100);\n}\n.topic-ia-legend-new[_ngcontent-%COMP%] {\n  background: var(--p-green-100);\n}\n.topic-ia-legend-moved[_ngcontent-%COMP%] {\n  background: var(--p-amber-100);\n}\n.topic-ia-legend-removed[_ngcontent-%COMP%] {\n  background: var(--p-red-100);\n}\n.dark-mode[_nghost-%COMP%]   .topic-ia-legend-unchanged[_ngcontent-%COMP%], .dark-mode   [_nghost-%COMP%]   .topic-ia-legend-unchanged[_ngcontent-%COMP%] {\n  background: var(--p-surface-700);\n}\n.dark-mode[_nghost-%COMP%]   .topic-ia-legend-new[_ngcontent-%COMP%], .dark-mode   [_nghost-%COMP%]   .topic-ia-legend-new[_ngcontent-%COMP%] {\n  background: var(--p-green-800);\n}\n.dark-mode[_nghost-%COMP%]   .topic-ia-legend-moved[_ngcontent-%COMP%], .dark-mode   [_nghost-%COMP%]   .topic-ia-legend-moved[_ngcontent-%COMP%] {\n  background: var(--p-amber-700);\n}\n.dark-mode[_nghost-%COMP%]   .topic-ia-legend-removed[_ngcontent-%COMP%], .dark-mode   [_nghost-%COMP%]   .topic-ia-legend-removed[_ngcontent-%COMP%] {\n  background: var(--p-red-700);\n}\n.ia-label[_ngcontent-%COMP%] {\n  color: var(--text-color) !important;\n  display: inline-block;\n  text-decoration: none !important;\n  white-space: pre-line;\n}\n[_nghost-%COMP%]     .p-tree li[class*=text-white] > .p-tree-node-content .ia-label, \n[_nghost-%COMP%]     .p-tree li[class*=text-white] > .p-tree-node-content .text-color-secondary {\n  color: #fff !important;\n}\n[_nghost-%COMP%]     .p-tree li[class*=text-black] > .p-tree-node-content .ia-label, \n[_nghost-%COMP%]     .p-tree li[class*=text-black] > .p-tree-node-content .text-color-secondary {\n  color: #000 !important;\n}\n[_nghost-%COMP%]     .p-tree-node-droppoint {\n  min-height: 0.5rem !important;\n}\n.topic-ia-count[_ngcontent-%COMP%] {\n  color: var(--text-color-secondary);\n  font-size: 0.875rem;\n}\n.topic-ia-badge[_ngcontent-%COMP%], \n.topic-ia-status-pill[_ngcontent-%COMP%] {\n  background: var(--p-surface-200);\n  border: 1px solid var(--p-surface-300);\n  border-radius: 9999px;\n  color: var(--text-color-secondary);\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 0.125rem 0.375rem;\n  white-space: nowrap;\n}\n.topic-ia-limit-pill[_ngcontent-%COMP%] {\n  background: #ffebee;\n  border: 1px solid #ffcdd2;\n  border-radius: 9999px;\n  color: #d32f2f;\n  display: inline-block;\n  font-size: 0.875rem;\n  font-weight: 400;\n  padding: 0.125rem 0.5rem;\n  white-space: nowrap;\n}\n.topic-ia-status-missing[_ngcontent-%COMP%]   .pi-exclamation-triangle[_ngcontent-%COMP%] {\n  color: var(--p-orange-600);\n}\n.dark-mode[_nghost-%COMP%]   .topic-ia-status-missing[_ngcontent-%COMP%]   .pi-exclamation-triangle[_ngcontent-%COMP%], .dark-mode   [_nghost-%COMP%]   .topic-ia-status-missing[_ngcontent-%COMP%]   .pi-exclamation-triangle[_ngcontent-%COMP%] {\n  color: var(--p-orange-300);\n}\n[_nghost-%COMP%]     .topic-bg-amber-100 {\n  background-color: var(--p-amber-100) !important;\n}\n[_nghost-%COMP%]     .topic-bg-amber-700 {\n  background-color: var(--p-amber-700) !important;\n}\n[_nghost-%COMP%]     .topic-hover-amber-200:hover {\n  background-color: var(--p-amber-200) !important;\n}\n[_nghost-%COMP%]     .topic-hover-amber-600:hover {\n  background-color: var(--p-amber-600) !important;\n}\n.topic-ia-instructions[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.5rem 0;\n}\n.topic-ia-broken-pill[_ngcontent-%COMP%] {\n  align-items: center;\n  background: var(--p-surface-200);\n  border-radius: 1rem;\n  color: var(--p-red-600);\n  display: inline-flex;\n  font-size: 0.75rem;\n  font-weight: 600;\n  gap: 0.25rem;\n  padding: 0.125rem 0.5rem;\n}\n.dark-mode[_nghost-%COMP%]   .topic-ia-broken-pill[_ngcontent-%COMP%], .dark-mode   [_nghost-%COMP%]   .topic-ia-broken-pill[_ngcontent-%COMP%] {\n  background: var(--p-surface-700);\n  color: var(--p-red-300);\n}\n.topic-ia-broken-url[_ngcontent-%COMP%] {\n  overflow-wrap: anywhere;\n}\n.topic-ia-discrepancy-pill[_ngcontent-%COMP%] {\n  align-items: center;\n  background: var(--p-amber-100);\n  border: 1px solid var(--p-amber-500);\n  border-radius: 9999px;\n  color: #000;\n  display: inline-flex;\n  font-size: 0.75rem;\n  font-weight: 600;\n  gap: 0.25rem;\n  padding: 0.125rem 0.5rem;\n  white-space: nowrap;\n}\n.topic-ia-redirect-pill[_ngcontent-%COMP%] {\n  align-items: center;\n  background: var(--p-surface-200);\n  border-radius: 9999px;\n  color: #000;\n  display: inline-flex;\n  font-size: 0.75rem;\n  font-weight: 600;\n  gap: 0.25rem;\n  padding: 0.125rem 0.5rem;\n  white-space: nowrap;\n}\n.topic-ia-redirect-pill[_ngcontent-%COMP%]   .pi[_ngcontent-%COMP%] {\n  color: var(--p-orange-600);\n}\n.topic-ia-bilingual-trees[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.topic-ia-bilingual-trees[_ngcontent-%COMP%]    > section[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n@media (max-width: 991px) {\n  .topic-ia-bilingual-trees[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=topic-ia.component-DMNU2YMO.css.map */"], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TopicIaComponent, [{
    type: Component,
    args: [{ selector: "aida-topic-ia", imports: [FormsModule, NgTemplateOutlet, TranslatePipe, ButtonModule, CheckboxModule, InputNumberModule, MessageModule, PopoverModule, ProgressBarModule, TreeModule], providers: [TreeDragDropService], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="mt-4">
  <ol class="topic-ia-instructions">
    <li>
      <p [innerHTML]="'editPages.templates.topicIa.instructions.step1' | translate"></p>
      <ul>
        <li>
          <p [innerHTML]="'editPages.templates.topicIa.instructions.step1Detail' | translate"></p>
        </li>
      </ul>
    </li>
    <li>
      <p [innerHTML]="'editPages.templates.topicIa.instructions.step2' | translate"></p>
      <ul>
        <li>
          <p [innerHTML]="'editPages.templates.topicIa.instructions.placeholders' | translate"></p>
        </li>
      </ul>
    </li>
    <li>
      <p [innerHTML]="'editPages.templates.topicIa.instructions.step3' | translate"></p>
    </li>
    <li>
      <p [innerHTML]="'editPages.templates.topicIa.instructions.step4' | translate"></p>
    </li>
  </ol>

  <div class="flex flex-row flex-wrap align-items-end gap-3">
    <div class="flex flex-column gap-1">
      <label class="font-semibold" for="topic-ia-depth">{{ 'editPages.templates.topicIa.depth' | translate }}</label>
      <p-inputnumber [(ngModel)]="depth" [max]="6" [min]="1" [showButtons]="true" inputId="topic-ia-depth" />
    </div>
    <p-button [disabled]="!canonicalUrl() || clearing()" [label]="'editPages.templates.topicIa.getSubpages' | translate" [loading]="loading()" (onClick)="checkIa()" icon="pi pi-sitemap" />
  </div>

  @if (loading()) {
    <p-progressbar [showValue]="false" [value]="progress()" class="block mt-3" />
  }

  @if (error()) {
    <p-message [text]="'editPages.templates.topicIa.error' | translate" class="block mt-3" severity="error" />
  }

  @if (result(); as iaResult) {
    <h2>{{ 'editPages.templates.topicIa.suggestedStructure' | translate }}</h2>
    <p>{{ 'editPages.templates.topicIa.suggestedDescription' | translate }}</p>
    @if (!iaResult.visitsLoaded) {
      <p-message [text]="'editPages.templates.topicIa.visitsUnavailable' | translate" severity="warn" />
    }
    <p class="flex align-items-center gap-2 text-color-secondary"><i class="pi pi-arrows-alt"></i>{{ 'editPages.templates.topicIa.dragInstructions' | translate }}</p>
    <div [attr.aria-label]="'editPages.templates.topicIa.legend.label' | translate" class="topic-ia-legend" role="list">
      <span role="listitem"><span class="topic-ia-legend-swatch topic-ia-legend-unchanged" aria-hidden="true"></span>{{ 'editPages.templates.topicIa.legend.unchanged' | translate }}</span>
      <span role="listitem"><span class="topic-ia-legend-swatch topic-ia-legend-new" aria-hidden="true"></span>{{ 'editPages.templates.topicIa.legend.new' | translate }}</span>
      <span role="listitem"><span class="topic-ia-legend-swatch topic-ia-legend-moved" aria-hidden="true"></span>{{ 'editPages.templates.topicIa.legend.moved' | translate }}</span>
      <span role="listitem"><span class="topic-ia-legend-swatch topic-ia-legend-removed" aria-hidden="true"></span>{{ 'editPages.templates.topicIa.legend.removed' | translate }}</span>
    </div>
    <p-tree
      [draggableNodes]="true"
      [droppableNodes]="true"
      [validateDrop]="true"
      [value]="suggestionDisplayTree()"
      (onNodeDrop)="handleSuggestionDrop($event)"
      draggableScope="topicPageSuggestions"
      droppableScope="topicPageSuggestions"
    >
      <ng-template let-node pTemplate="default">
        @if (node.data?.isRoot) {
          <span class="flex align-items-center gap-2">
            <i class="pi pi-arrows-alt text-color-secondary" aria-hidden="true"></i>
            <a [href]="nodeUrl(node)" class="ia-label" rel="noopener noreferrer" target="_blank">{{ node.label }}</a>
            @if (nodeVisits(node); as visits) {
              <span class="text-color-secondary">({{ visits }} {{ 'editPages.templates.topicIa.visits' | translate }})</span>
            }
          </span>
        } @else if (node.data?.isCategory) {
          <span class="font-bold">{{ sectionLabelKey(node) | translate }}</span>
          <span class="topic-ia-count ml-2">{{ node.children?.length ?? 0 }}</span>
          @if (node.data?.sectionKey === 'features' && (node.children?.length ?? 0) > sectionLimits.features) {
            <span class="topic-ia-limit-pill ml-2">{{ 'editPages.templates.topicIa.featuresLimitWarning' | translate }}</span>
          }
          @if (node.data?.sectionKey === 'mostRequested' && (node.children?.length ?? 0) > sectionLimits.mostRequested) {
            <span class="topic-ia-limit-pill ml-2">{{ 'editPages.templates.topicIa.mostRequestedLimitWarning' | translate }}</span>
          }
        } @else {
          <span class="flex align-items-center gap-2 w-full">
            @if (node.data?.httpStatus === undefined) {
              <i class="pi pi-arrows-alt cursor-move text-color-secondary" aria-hidden="true"></i>
            }
            <span class="flex align-items-end gap-1">
              <a [href]="nodeUrl(node)" class="ia-label flex flex-column" rel="noopener noreferrer" target="_blank">
                <span>{{ nodePrimaryLabel(node) }}</span>
                @if (nodeSecondaryLabel(node); as secondaryLabel) {
                  <span>{{ secondaryLabel }}</span>
                }
              </a>
              @if (nodeVisits(node) || nodeLevel(node)) {
                <span class="text-color-secondary text-sm">
                  (
                  @if (nodeVisits(node); as visits) {
                    {{ visits }} {{ 'editPages.templates.topicIa.visits' | translate }}
                  }
                  @if (nodeLevel(node); as level) {
                    @if (nodeVisits(node)) {
                      ,
                    }
                    {{ 'editPages.templates.topicIa.level' | translate }} {{ level }}
                  }
                  )
                </span>
              }
            </span>
            @if (node.data?.currentSection && ['move', 'remove', 'missingIaMove'].includes(node.data?.diffState)) {
              <span class="topic-ia-badge">{{ 'editPages.templates.topicIa.previouslyIn' | translate: { section: (previousSectionLabelKey(node) | translate) } }}</span>
            }
            @if (node.data?.dropdownOptionCount === 1) {
              <span class="topic-ia-badge">{{ 'editPages.templates.topicIa.dropdownOption' | translate: { count: node.data?.dropdownOptionCount } }}</span>
            } @else if ((node.data?.dropdownOptionCount ?? 0) > 1) {
              <span class="topic-ia-badge">{{ 'editPages.templates.topicIa.dropdownOptions' | translate: { count: node.data?.dropdownOptionCount } }}</span>
            }
            @if (node.data?.missingFromIa) {
              <span class="topic-ia-status-pill topic-ia-status-missing"
                ><i class="pi pi-exclamation-triangle" aria-hidden="true"></i> {{ 'editPages.templates.topicIa.notInDetectedIa' | translate }}</span
              >
            }
            @if (node.data?.httpStatus !== undefined) {
              <span class="flex align-items-center gap-1">
                <span class="topic-ia-broken-pill"><i class="pi pi-exclamation-triangle" aria-hidden="true"></i> {{ node.data.httpStatus }}</span>
                <p-button
                  [ariaLabel]="'editPages.templates.topicIa.brokenLinkHelp' | translate"
                  (onClick)="brokenLinkPopover.toggle($event)"
                  icon="pi pi-question-circle"
                  rounded
                  severity="secondary"
                  size="small"
                  text
                />
                <p-popover #brokenLinkPopover styleClass="w-30rem max-w-full">
                  <div class="flex flex-column gap-2">
                    <strong>{{ 'editPages.templates.topicIa.brokenLink' | translate }}</strong>
                    <span>{{ 'editPages.templates.topicIa.brokenLinkDescription' | translate: { status: node.data.httpStatus } }}</span>
                    <span>
                      <strong>{{ 'editPages.templates.topicIa.brokenPage' | translate }}:</strong>
                      <a [href]="node.data.url" class="topic-ia-broken-url ml-1" rel="noopener noreferrer" target="_blank">{{ node.data.url }}</a>
                    </span>
                    <span>
                      <strong>{{ 'editPages.templates.topicIa.parentPage' | translate }}:</strong>
                      <a [href]="node.data.originalParent" class="topic-ia-broken-url ml-1" rel="noopener noreferrer" target="_blank">{{ node.data.originalParent }}</a>
                    </span>
                  </div>
                </p-popover>
              </span>
            }
          </span>
        }
      </ng-template>
    </p-tree>

    <div class="flex flex-row flex-wrap justify-content-end align-items-end gap-3 mt-3">
      @if (unmatchedSelectedCount()) {
        <p-message class="w-full" severity="warn">
          <div>
            <div>{{ 'editPages.templates.topicIa.unmatchedSelectionDetail' | translate: { count: unmatchedSelectedCount() } }}</div>
            <ul class="mb-0 mt-2">
              @for (item of unmatchedSelected(); track $index) {
                <li>
                  <a [href]="item.finalUrl || item.url" rel="noopener noreferrer" target="_blank">{{ item.label || item.url }}</a>
                </li>
              }
            </ul>
          </div>
        </p-message>
      }
      <fieldset class="border-1 surface-border border-round px-3 pb-2 m-0">
        <legend class="font-semibold px-1 mb-2">{{ 'editPages.templates.topicIa.includeOptionalComponents' | translate }}</legend>
        <div class="flex flex-row flex-wrap align-items-center gap-3">
          <div class="flex align-items-center gap-2">
            <p-checkbox [binary]="true" [ngModel]="includeHeroImage()" (ngModelChange)="updateIncludeHeroImage($event)" inputId="topic-ia-include-hero-image" />
            <label for="topic-ia-include-hero-image">{{ 'editPages.templates.topicIa.topBannerImage' | translate }}</label>
          </div>
          <div class="flex align-items-center gap-2">
            <p-checkbox [binary]="true" [ngModel]="includeSocialMedia()" (ngModelChange)="updateIncludeSocialMedia($event)" inputId="topic-ia-include-social-media" />
            <label for="topic-ia-include-social-media">{{ 'editPages.templates.topicIa.socialMedia' | translate }}</label>
          </div>
        </div>
      </fieldset>
      <div class="flex flex-row flex-wrap align-items-center justify-content-end gap-3">
        <p-button
          [disabled]="!sourceHtml() || loading()"
          [label]="'editPages.templates.topicIa.generate' | translate"
          [loading]="generating() || applyingDraft()"
          (onClick)="generateTopicPage()"
          icon="pi pi-file-edit"
        />
        <p-button
          [disabled]="loading() || generating() || applyingDraft() || clearing()"
          [label]="'problems.clearResults' | translate"
          (onClick)="clearResults()"
          icon="pi pi-trash"
          severity="secondary"
        />
      </div>
    </div>

    <h2 #detectedIaHeading tabindex="-1">{{ 'editPages.templates.topicIa.detectedStructure' | translate }}</h2>
    @if (counterpartResult(); as pairedResult) {
      <p-message
        [severity]="crawlDiscrepancyCount() ? 'warn' : 'success'"
        [text]="'editPages.templates.topicIa.bilingualDiscrepancies' | translate: { count: crawlDiscrepancyCount() }"
        class="block mb-3"
      />
      @if (crawlRedirectCount()) {
        <p-message [text]="redirectSummaryKey() | translate: { count: crawlRedirectCount() }" class="block mb-3" severity="info" />
      }
      <div class="topic-ia-bilingual-trees">
        <section>
          <h3>{{ crawlLanguageKey(iaResult) | translate }}</h3>
          <ng-container *ngTemplateOutlet="detectedTree; context: { tree: detectedDisplayTree() }" />
        </section>
        <section>
          <h3>{{ crawlLanguageKey(pairedResult) | translate }}</h3>
          <ng-container *ngTemplateOutlet="detectedTree; context: { tree: counterpartDisplayTree() }" />
        </section>
      </div>
    } @else if (iaResult.tree.length) {
      <ng-container *ngTemplateOutlet="detectedTree; context: { tree: detectedDisplayTree() }" />
    } @else {
      <p>{{ 'editPages.templates.topicIa.noSubpages' | translate }}</p>
    }

    <ng-template #detectedTree let-tree="tree">
      <p-tree [value]="tree">
        <ng-template let-node pTemplate="default">
          <a [href]="nodeUrl(node)" class="ia-label" rel="noopener noreferrer" target="_blank">{{ node.label }}</a>
          @if (nodeVisits(node); as visits) {
            <span class="text-color-secondary ml-2">({{ visits }} {{ 'editPages.templates.topicIa.visits' | translate }})</span>
          }
          @if (node.data?.missingFromLanguage) {
            <span class="inline-flex align-items-center gap-1 ml-2">
              <span class="topic-ia-discrepancy-pill"><i class="pi pi-exclamation-triangle" aria-hidden="true"></i> {{ missingCrawlLabelKey(node) | translate }}</span>
              <p-button
                [ariaLabel]="'editPages.templates.topicIa.discrepancyHelp' | translate"
                (onClick)="discrepancyPopover.toggle($event)"
                icon="pi pi-question-circle"
                rounded
                severity="secondary"
                size="small"
                text
              />
              <p-popover #discrepancyPopover styleClass="w-30rem max-w-full">
                <div class="flex flex-column gap-2">
                  <strong>{{ missingCrawlLabelKey(node) | translate }}</strong>
                  <span
                    ><strong>{{ 'editPages.templates.topicIa.requestedUrl' | translate }}:</strong> {{ node.data.url }}</span
                  >
                  @if (isRedirect(node)) {
                    <span
                      ><strong>{{ 'editPages.templates.topicIa.finalUrl' | translate }}:</strong> {{ node.data.finalUrl }}</span
                    >
                  }
                  @if (node.data?.alternateLanguageUrl) {
                    <span
                      ><strong>{{ 'editPages.templates.topicIa.alternateUrl' | translate }}:</strong> {{ node.data.alternateLanguageUrl }}</span
                    >
                  }
                </div>
              </p-popover>
            </span>
          }
          @if (isRedirect(node)) {
            <span class="inline-flex align-items-center gap-1 ml-2">
              <span class="topic-ia-redirect-pill"><i class="pi pi-directions" aria-hidden="true"></i> {{ 'editPages.templates.topicIa.redirect' | translate }}</span>
              <p-button
                [ariaLabel]="'editPages.templates.topicIa.redirectHelp' | translate"
                (onClick)="redirectPopover.toggle($event)"
                icon="pi pi-question-circle"
                rounded
                severity="secondary"
                size="small"
                text
              />
              <p-popover #redirectPopover styleClass="w-30rem max-w-full">
                <div class="flex flex-column gap-2">
                  <strong>{{ 'editPages.templates.topicIa.redirect' | translate }}</strong>
                  <span
                    ><strong>{{ 'editPages.templates.topicIa.requestedUrl' | translate }}:</strong> {{ node.data.url }}</span
                  >
                  <span
                    ><strong>{{ 'editPages.templates.topicIa.finalUrl' | translate }}:</strong> {{ node.data.finalUrl }}</span
                  >
                </div>
              </p-popover>
            </span>
          }
          @if (node.data?.httpStatus !== undefined) {
            <span class="inline-flex align-items-center gap-1 ml-2">
              <span class="topic-ia-broken-pill"><i class="pi pi-exclamation-triangle" aria-hidden="true"></i> {{ node.data.httpStatus }}</span>
              <p-button
                [ariaLabel]="'editPages.templates.topicIa.brokenLinkHelp' | translate"
                (onClick)="detectedBrokenLinkPopover.toggle($event)"
                icon="pi pi-question-circle"
                rounded
                severity="secondary"
                size="small"
                text
              />
              <p-popover #detectedBrokenLinkPopover styleClass="w-30rem max-w-full">
                <div class="flex flex-column gap-2">
                  <strong>{{ 'editPages.templates.topicIa.brokenLink' | translate }}</strong>
                  <span>{{ 'editPages.templates.topicIa.brokenLinkDescription' | translate: { status: node.data.httpStatus } }}</span>
                  <span>
                    <strong>{{ 'editPages.templates.topicIa.brokenPage' | translate }}:</strong>
                    <a [href]="node.data.url" class="topic-ia-broken-url ml-1" rel="noopener noreferrer" target="_blank">{{ node.data.url }}</a>
                  </span>
                  <span>
                    <strong>{{ 'editPages.templates.topicIa.parentPage' | translate }}:</strong>
                    <a [href]="node.data.originalParent" class="topic-ia-broken-url ml-1" rel="noopener noreferrer" target="_blank">{{ node.data.originalParent }}</a>
                  </span>
                </div>
              </p-popover>
            </span>
          }
        </ng-template>
      </p-tree>
    </ng-template>
  }
</div>
`, styles: ["/* src/app/components/compare/compare-templates/topic-ia/topic-ia.component.css */\n:host {\n  display: block;\n}\n.topic-ia-legend,\n.topic-ia-legend > span {\n  align-items: center;\n  display: flex;\n}\n.topic-ia-legend {\n  flex-wrap: wrap;\n  gap: 0.5rem 1rem;\n  justify-content: flex-end;\n  margin-bottom: 0.5rem;\n}\n.topic-ia-legend > span {\n  gap: 0.375rem;\n  white-space: nowrap;\n}\n.topic-ia-legend-swatch {\n  border: 1px solid var(--p-surface-400);\n  border-radius: 0.25rem;\n  display: inline-block;\n  height: 1rem;\n  width: 1rem;\n}\n.topic-ia-legend-unchanged {\n  background: var(--p-surface-100);\n}\n.topic-ia-legend-new {\n  background: var(--p-green-100);\n}\n.topic-ia-legend-moved {\n  background: var(--p-amber-100);\n}\n.topic-ia-legend-removed {\n  background: var(--p-red-100);\n}\n:host-context(.dark-mode) .topic-ia-legend-unchanged {\n  background: var(--p-surface-700);\n}\n:host-context(.dark-mode) .topic-ia-legend-new {\n  background: var(--p-green-800);\n}\n:host-context(.dark-mode) .topic-ia-legend-moved {\n  background: var(--p-amber-700);\n}\n:host-context(.dark-mode) .topic-ia-legend-removed {\n  background: var(--p-red-700);\n}\n.ia-label {\n  color: var(--text-color) !important;\n  display: inline-block;\n  text-decoration: none !important;\n  white-space: pre-line;\n}\n:host ::ng-deep .p-tree li[class*=text-white] > .p-tree-node-content .ia-label,\n:host ::ng-deep .p-tree li[class*=text-white] > .p-tree-node-content .text-color-secondary {\n  color: #fff !important;\n}\n:host ::ng-deep .p-tree li[class*=text-black] > .p-tree-node-content .ia-label,\n:host ::ng-deep .p-tree li[class*=text-black] > .p-tree-node-content .text-color-secondary {\n  color: #000 !important;\n}\n:host ::ng-deep .p-tree-node-droppoint {\n  min-height: 0.5rem !important;\n}\n.topic-ia-count {\n  color: var(--text-color-secondary);\n  font-size: 0.875rem;\n}\n.topic-ia-badge,\n.topic-ia-status-pill {\n  background: var(--p-surface-200);\n  border: 1px solid var(--p-surface-300);\n  border-radius: 9999px;\n  color: var(--text-color-secondary);\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 0.125rem 0.375rem;\n  white-space: nowrap;\n}\n.topic-ia-limit-pill {\n  background: #ffebee;\n  border: 1px solid #ffcdd2;\n  border-radius: 9999px;\n  color: #d32f2f;\n  display: inline-block;\n  font-size: 0.875rem;\n  font-weight: 400;\n  padding: 0.125rem 0.5rem;\n  white-space: nowrap;\n}\n.topic-ia-status-missing .pi-exclamation-triangle {\n  color: var(--p-orange-600);\n}\n:host-context(.dark-mode) .topic-ia-status-missing .pi-exclamation-triangle {\n  color: var(--p-orange-300);\n}\n:host ::ng-deep .topic-bg-amber-100 {\n  background-color: var(--p-amber-100) !important;\n}\n:host ::ng-deep .topic-bg-amber-700 {\n  background-color: var(--p-amber-700) !important;\n}\n:host ::ng-deep .topic-hover-amber-200:hover {\n  background-color: var(--p-amber-200) !important;\n}\n:host ::ng-deep .topic-hover-amber-600:hover {\n  background-color: var(--p-amber-600) !important;\n}\n.topic-ia-instructions p {\n  margin: 0.5rem 0;\n}\n.topic-ia-broken-pill {\n  align-items: center;\n  background: var(--p-surface-200);\n  border-radius: 1rem;\n  color: var(--p-red-600);\n  display: inline-flex;\n  font-size: 0.75rem;\n  font-weight: 600;\n  gap: 0.25rem;\n  padding: 0.125rem 0.5rem;\n}\n:host-context(.dark-mode) .topic-ia-broken-pill {\n  background: var(--p-surface-700);\n  color: var(--p-red-300);\n}\n.topic-ia-broken-url {\n  overflow-wrap: anywhere;\n}\n.topic-ia-discrepancy-pill {\n  align-items: center;\n  background: var(--p-amber-100);\n  border: 1px solid var(--p-amber-500);\n  border-radius: 9999px;\n  color: #000;\n  display: inline-flex;\n  font-size: 0.75rem;\n  font-weight: 600;\n  gap: 0.25rem;\n  padding: 0.125rem 0.5rem;\n  white-space: nowrap;\n}\n.topic-ia-redirect-pill {\n  align-items: center;\n  background: var(--p-surface-200);\n  border-radius: 9999px;\n  color: #000;\n  display: inline-flex;\n  font-size: 0.75rem;\n  font-weight: 600;\n  gap: 0.25rem;\n  padding: 0.125rem 0.5rem;\n  white-space: nowrap;\n}\n.topic-ia-redirect-pill .pi {\n  color: var(--p-orange-600);\n}\n.topic-ia-bilingual-trees {\n  display: grid;\n  gap: 1rem;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.topic-ia-bilingual-trees > section {\n  min-width: 0;\n}\n@media (max-width: 991px) {\n  .topic-ia-bilingual-trees {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=topic-ia.component-DMNU2YMO.css.map */\n"] }]
  }], () => [], { sourceHtml: [{ type: Input, args: [{ isSignal: true, alias: "sourceHtml", required: false }] }], pagePath: [{ type: Input, args: [{ isSignal: true, alias: "pagePath", required: true }] }], applyingDraft: [{ type: Input, args: [{ isSignal: true, alias: "applyingDraft", required: false }] }], generatedHtml: [{ type: Output, args: ["generatedHtml"] }], detectedIaHeading: [{ type: ViewChild, args: ["detectedIaHeading", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TopicIaComponent, { className: "TopicIaComponent", filePath: "src/app/components/compare/compare-templates/topic-ia/topic-ia.component.ts", lineNumber: 40 });
})();
function isDefined(value) {
  return value !== null && value !== void 0;
}
var TOPIC_TREE_BACKGROUNDS_LIGHT = [
  "surface-0 hover:surface-100",
  "surface-50 hover:surface-200",
  "surface-100 hover:surface-300",
  "surface-200 hover:surface-400",
  "surface-300 hover:surface-500 text-black",
  "surface-400 hover:surface-600 text-white"
];
var TOPIC_TREE_BACKGROUNDS_DARK = [
  "surface-900 hover:surface-800 text-white",
  "surface-800 hover:surface-700 text-white",
  "surface-700 hover:surface-600 text-white",
  "surface-600 hover:surface-500 text-white",
  "surface-500 hover:surface-400 text-black",
  "surface-400 hover:surface-300 text-black"
];

// src/app/components/compare/compare-templates/compare-templates.component.ts
function CompareTemplatesComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "aida-topic-ia", 6);
    \u0275\u0275listener("generatedHtml", function CompareTemplatesComponent_Conditional_10_Template_aida_topic_ia_generatedHtml_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.generatedHtml.emit($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("applyingDraft", ctx_r1.applyingDraft())("pagePath", ctx_r1.pagePath())("sourceHtml", ctx_r1.sourceHtml());
  }
}
var CompareTemplatesComponent = class _CompareTemplatesComponent {
  sourceHtml = input("", ...ngDevMode ? [{ debugName: "sourceHtml" }] : (
    /* istanbul ignore next */
    []
  ));
  pagePath = input.required(...ngDevMode ? [{ debugName: "pagePath" }] : (
    /* istanbul ignore next */
    []
  ));
  applyingDraft = input(false, ...ngDevMode ? [{ debugName: "applyingDraft" }] : (
    /* istanbul ignore next */
    []
  ));
  generatedHtml = output();
  selectedTemplate = "topic";
  static \u0275fac = function CompareTemplatesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CompareTemplatesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CompareTemplatesComponent, selectors: [["aida-compare-templates"]], inputs: { sourceHtml: [1, "sourceHtml"], pagePath: [1, "pagePath"], applyingDraft: [1, "applyingDraft"] }, outputs: { generatedHtml: "generatedHtml" }, decls: 11, vars: 11, consts: [[1, "mt-0"], ["role", "radiogroup", 1, "flex", "flex-row", "flex-wrap", "gap-4"], [1, "flex", "flex-row", "align-items-center", "gap-2"], ["value", "topic", "inputId", "template-topic", "name", "page-template", 3, "ngModelChange", "ngModel"], ["for", "template-topic", 1, "cursor-pointer", "font-semibold"], [3, "applyingDraft", "pagePath", "sourceHtml"], [3, "generatedHtml", "applyingDraft", "pagePath", "sourceHtml"]], template: function CompareTemplatesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "p", 0);
      \u0275\u0275text(1);
      \u0275\u0275pipe(2, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div", 1);
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275elementStart(5, "div", 2)(6, "p-radiobutton", 3);
      \u0275\u0275twoWayListener("ngModelChange", function CompareTemplatesComponent_Template_p_radiobutton_ngModelChange_6_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.selectedTemplate, $event) || (ctx.selectedTemplate = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "label", 4);
      \u0275\u0275text(8);
      \u0275\u0275pipe(9, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(10, CompareTemplatesComponent_Conditional_10_Template, 1, 3, "aida-topic-ia", 5);
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 5, "editPages.templates.description"));
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(4, 7, "editPages.templates._title"));
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("ngModel", ctx.selectedTemplate);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 9, "editPages.templates.topic"));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.selectedTemplate === "topic" ? 10 : -1);
    }
  }, dependencies: [FormsModule, NgControlStatus, NgModel, RadioButtonModule, RadioButton, TopicIaComponent, TranslatePipe], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CompareTemplatesComponent, [{
    type: Component,
    args: [{ selector: "aida-compare-templates", imports: [FormsModule, TranslatePipe, RadioButtonModule, TopicIaComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<p class="mt-0">{{ 'editPages.templates.description' | translate }}</p>

<div [attr.aria-label]="'editPages.templates._title' | translate" class="flex flex-row flex-wrap gap-4" role="radiogroup">
  <div class="flex flex-row align-items-center gap-2">
    <p-radiobutton value="topic" [(ngModel)]="selectedTemplate" inputId="template-topic" name="page-template" />
    <label class="cursor-pointer font-semibold" for="template-topic">{{ 'editPages.templates.topic' | translate }}</label>
  </div>
</div>

@if (selectedTemplate === 'topic') {
  <aida-topic-ia [applyingDraft]="applyingDraft()" [pagePath]="pagePath()" [sourceHtml]="sourceHtml()" (generatedHtml)="generatedHtml.emit($event)" />
}
` }]
  }], null, { sourceHtml: [{ type: Input, args: [{ isSignal: true, alias: "sourceHtml", required: false }] }], pagePath: [{ type: Input, args: [{ isSignal: true, alias: "pagePath", required: true }] }], applyingDraft: [{ type: Input, args: [{ isSignal: true, alias: "applyingDraft", required: false }] }], generatedHtml: [{ type: Output, args: ["generatedHtml"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CompareTemplatesComponent, { className: "CompareTemplatesComponent", filePath: "src/app/components/compare/compare-templates/compare-templates.component.ts", lineNumber: 16 });
})();

// src/app/components/compare/compare-problems/design-components/alerts/alert-rewrite.service.ts
var AlertRewriteService = class _AlertRewriteService {
  loadExamples() {
    return Promise.resolve(AlertRewriteExamples);
  }
  inferAlertType(alertHtml) {
    const lower = alertHtml.toLowerCase();
    if (lower.includes("alert-danger") || lower.includes("alert-error"))
      return "error";
    if (lower.includes("alert-warning"))
      return "warning";
    if (lower.includes("alert-success"))
      return "success";
    return "info";
  }
  buildHeuristicPlan(input2) {
    const criteriaMatched = this.inferCriteriaFromIssues(input2.issues);
    const domainTags = this.inferDomainTags(input2.alertText, input2.issues);
    const purposeTags = this.inferPurposeTags(input2.alertHtml, input2.alertText, input2.issues, criteriaMatched);
    const directives = [];
    if (criteriaMatched.includes("C1_missing_next_step")) {
      directives.push({ op: "add_next_step" });
    }
    if (criteriaMatched.includes("C7_too_vague")) {
      directives.push({ op: "specify_subject" });
    }
    directives.push({ op: "add_heading" });
    directives.push({ op: "avoid_jargon" });
    return {
      alertType: input2.alertType || "info",
      domainTags,
      purposeTags,
      criteriaMatched,
      directives: this.uniqueDirectives(directives)
    };
  }
  selectExamples(plan, examples, count = 2, context) {
    const requestedCount = Math.max(1, count);
    const criteria = new Set(plan.criteriaMatched || []);
    const tags = new Set(plan.domainTags || []);
    const purposeTags = new Set(plan.purposeTags || []);
    const sourceText = this.normalizeComparisonText(`${context?.originalHeading || ""} ${context?.originalAlertText || ""}`);
    const scored = examples.map((example) => {
      let score = 0;
      for (const purposeTag of example.purposeTags || []) {
        if (purposeTags.has(purposeTag))
          score += 3;
      }
      for (const criterion of example.criteria || []) {
        if (criteria.has(criterion))
          score += 2;
      }
      for (const tag of example.tags || []) {
        if (tags.has(tag))
          score += 0.25;
      }
      score += this.calculateExampleTextRelevance(sourceText, example);
      return { example, score };
    });
    scored.sort((a, b) => b.score - a.score);
    const selected = [];
    const seenCriteriaSignatures = /* @__PURE__ */ new Set();
    for (const item of scored) {
      if (selected.length >= requestedCount)
        break;
      const signature = JSON.stringify((item.example.criteria || []).slice().sort());
      const isDuplicateSignature = seenCriteriaSignatures.has(signature);
      if (isDuplicateSignature && selected.length < requestedCount - 1) {
        continue;
      }
      selected.push(item.example);
      seenCriteriaSignatures.add(signature);
    }
    return selected;
  }
  buildAlertRewriteMessages(params) {
    return __async(this, null, function* () {
      const hasTooManyLinksIssue = params.issues.some((issue) => (issue.category || "").toLowerCase().includes("too many links")) || params.plan.criteriaMatched.includes("C3_too_many_links") || params.plan.directives.some((directive) => directive.op === "limit_links");
      const originalHasLink = /<a\b/i.test(params.originalAlertHtml || "");
      const linkManifest = this.buildAlertLinkManifest(params.originalAlertHtml, hasTooManyLinksIssue);
      const [linkRules, canadaCaStyleRules] = yield Promise.all([
        originalHasLink ? getLinkWritingPromptRules({
          hasTooManyLinksIssue
        }) : [],
        getCanadaCaStylePromptRules()
      ]);
      const promptConfig = PagePrompts[PagePromptKey.AlertRewrite];
      const rules = promptConfig.pipeline;
      this.debugLog("Alert rewrite link rules", {
        originalHasLink,
        hasTooManyLinksIssue,
        linkRulesIncluded: originalHasLink,
        linkRuleCount: linkRules.length
      });
      const styleRules = [...rules.styleRulesBase, ...params.terminologyRules || [], ...canadaCaStyleRules, ...linkRules];
      if (this.hasAcceptableFinalStandaloneLinkSentence(params.originalAlertHtml)) {
        styleRules.push(rules.conditionalInstructions.preserveFinalStandaloneLink);
      }
      if (linkManifest.hasLinks) {
        styleRules.push(rules.conditionalInstructions.enforceLinkManifest);
      }
      const retryInstructions = Array.from(new Set((params.retryInstructions || []).map((instruction) => (instruction || "").trim()).filter((instruction) => !!instruction)));
      if (retryInstructions.length) {
        styleRules.push(...retryInstructions);
      }
      const rawIssues = params.issues.map((issue) => {
        const category = this.cleanString(issue.category);
        const severity = this.cleanString(issue.severity);
        const description = this.cleanString(issue.description);
        const recommendation = this.cleanString(issue.recommendation);
        const alertIndex = typeof issue.alertIndex === "number" && Number.isFinite(issue.alertIndex) ? issue.alertIndex : void 0;
        const include = typeof issue.include === "boolean" ? issue.include : void 0;
        if (!category && !severity && !description && !recommendation && alertIndex === void 0 && include === void 0) {
          return null;
        }
        return __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({}, alertIndex !== void 0 ? { alertIndex } : {}), category ? { category } : {}), severity ? { severity } : {}), description ? { description } : {}), recommendation ? { recommendation } : {}), include !== void 0 ? { include } : {});
      }).filter((issue) => !!issue);
      const systemPromptLines = params.examples.length ? rules.systemPromptWithExamplesLines : rules.systemPromptWithoutExamplesLines;
      const outputSchema = params.examples.length ? rules.outputSchemas.withExamples : rules.outputSchemas.withoutExamples;
      const systemPrompt = [RoleFragment[promptConfig.role], ...systemPromptLines, OutputFragment[promptConfig.output], "Output schema:", outputSchema].join("\n");
      const userPayload = __spreadValues({
        styleRules,
        // Keep the separate example representations even though egHtml contains
        // the heading, text, and links. A-B testing showed that an egHtml-only
        // payload increased rigid action-link imitation (for example, copying
        // "Review the" from an unrelated example) and weakened source tense.
        examples: params.examples.map((example) => ({
          id: example.id,
          egHeading: example.egHeading || "",
          egText: example.egText,
          egHtml: example.egHtml || "",
          criteria: example.criteria,
          tags: example.tags,
          purposeTags: example.purposeTags || [],
          egLinks: example.egLinks || []
        })),
        plan: {
          alertType: params.plan.alertType,
          domainTags: params.plan.domainTags,
          purposeTags: params.plan.purposeTags,
          criteriaMatched: params.plan.criteriaMatched
        },
        issues: rawIssues,
        originalHeading: (params.originalHeading || "").trim(),
        originalAlertText: (params.originalAlertText || "").trim(),
        originalAlertHtml: (params.originalAlertHtml || "").trim(),
        linkManifest
      }, params.compactAlertPayload ? { compactAlertPayload: params.compactAlertPayload } : {});
      const serializedUserPayload = JSON.stringify(userPayload);
      this.debugLog("Alert rewrite prompt payload", {
        examplesProvided: params.examples.length,
        selectedExampleIds: params.examples.map((example) => example.id),
        retryInstructionCount: retryInstructions.length,
        baseStyleRuleCount: rules.styleRulesBase.length,
        canadaCaStyleRuleCount: canadaCaStyleRules.length,
        linkRuleCount: linkRules.length,
        finalStyleRuleCount: styleRules.length,
        systemPromptCharacters: systemPrompt.length,
        userPayloadCharacters: serializedUserPayload.length,
        originalAlertHtmlCharacters: (params.originalAlertHtml || "").length,
        originalAlertTextCharacters: (params.originalAlertText || "").length,
        compactAlertPayloadIncluded: !!params.compactAlertPayload,
        linkManifestCount: linkManifest.count,
        linkManifestMustPreserveAll: linkManifest.mustPreserveAll,
        linkManifestMustPreserveAtLeastOne: linkManifest.mustPreserveAtLeastOne,
        linkManifestAllowRemoval: linkManifest.allowRemoval
      });
      return [
        { role: "system", content: systemPrompt },
        { role: "user", content: serializedUserPayload }
      ];
    });
  }
  isDebugLoggingEnabled() {
    try {
      return localStorage.getItem("pageAssistant.alertRewriteDebug") === "true";
    } catch (e) {
      return false;
    }
  }
  debugLog(message, details) {
    if (this.isDebugLoggingEnabled()) {
      console.info(message, details);
    }
  }
  hasAcceptableFinalStandaloneLinkSentence(alertHtml) {
    try {
      const doc = new DOMParser().parseFromString(alertHtml || "", "text/html");
      const root = doc.body.firstElementChild;
      if (!root)
        return false;
      const paragraphs = Array.from(root.querySelectorAll("p"));
      const lastParagraph = paragraphs[paragraphs.length - 1];
      if (!lastParagraph)
        return false;
      if (this.hasAcceptableFinalStandaloneLinkList(root, lastParagraph)) {
        return true;
      }
      const anchors = Array.from(lastParagraph.querySelectorAll("a"));
      if (!anchors.length)
        return false;
      const markerPrefix = "[[link:";
      const markerSuffix = "]]";
      const paragraphWithMarkers = Array.from(lastParagraph.childNodes).map((node) => {
        if (node.nodeType === Node.ELEMENT_NODE && node.tagName.toLowerCase() === "a") {
          const anchorText = (node.textContent || "").trim();
          return `${markerPrefix}${anchorText}${markerSuffix}`;
        }
        return node.textContent || "";
      }).join(" ").replace(/\s+/g, " ").trim().toLowerCase();
      if (!paragraphWithMarkers)
        return false;
      const sentences = paragraphWithMarkers.match(/[^.!?]+[.!?]?/g)?.map((sentence) => sentence.trim()).filter((sentence) => !!sentence) ?? [];
      if (sentences.length !== 1)
        return false;
      return /^find out\s+\[\[link:[^\]]+\]\][.!?]?$/.test(paragraphWithMarkers) || /^learn about(?: the)?\s+\[\[link:[^\]]+\]\][.!?]?$/.test(paragraphWithMarkers) || /^for details:\s*\[\[link:[^\]]+\]\][.!?]?$/.test(paragraphWithMarkers) || /^refer to:\s*\[\[link:[^\]]+\]\][.!?]?$/.test(paragraphWithMarkers) || /^learn more:\s*\[\[link:[^\]]+\]\][.!?]?$/.test(paragraphWithMarkers);
    } catch (e) {
      return false;
    }
  }
  hasAcceptableFinalStandaloneLinkList(root, leadInParagraph) {
    const leadInText = (leadInParagraph.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
    if (leadInText !== "for details:" && leadInText !== "refer to:" && leadInText !== "learn more:") {
      return false;
    }
    let next = leadInParagraph.nextElementSibling;
    while (next && !next.textContent?.trim()) {
      next = next.nextElementSibling;
    }
    if (!next || !["ul", "ol"].includes(next.tagName.toLowerCase())) {
      return false;
    }
    if (!next.querySelector("a"))
      return false;
    let trailing = next.nextElementSibling;
    while (trailing && !trailing.textContent?.trim()) {
      trailing = trailing.nextElementSibling;
    }
    return !trailing && next.parentElement === root;
  }
  buildAlertLinkManifest(alertHtml, allowRemoval) {
    const items = [];
    try {
      const doc = new DOMParser().parseFromString(alertHtml || "", "text/html");
      doc.body.querySelectorAll("a[href]").forEach((anchor, index) => {
        const href = (anchor.getAttribute("href") || "").trim();
        if (!href)
          return;
        const text = this.toDescriptionSnippet(anchor.textContent || href, 140);
        const surroundingText = this.toDescriptionSnippet(anchor.closest("p, li, div, section, aside")?.textContent || "", 240);
        items.push(__spreadValues({
          index: index + 1,
          href,
          text
        }, surroundingText ? { surroundingText } : {}));
      });
    } catch (e) {
    }
    const canRemoveLinks = allowRemoval && items.length > 1;
    return {
      count: items.length,
      hasLinks: items.length > 0,
      allowRemoval: canRemoveLinks,
      mustPreserveAll: items.length > 0 && !canRemoveLinks,
      mustPreserveAtLeastOne: items.length > 0 && canRemoveLinks,
      items
    };
  }
  parseAlertRewriteResponse(text, plan, selectedExamples) {
    const parsed = this.looseJsonParse(this.stripCodeFences(text));
    if (!parsed || typeof parsed !== "object") {
      return null;
    }
    const root = this.resolveAlertRewriteRoot(parsed);
    const rawAlertHtml = this.cleanStringFromKeys(root, ["rewrittenAlertHtml", "rewritten_alert_html", "alertHtml", "alert_html", "html"]);
    const normalizedAlertHtml = this.normalizeAlertWrapperHtml(rawAlertHtml);
    if (!normalizedAlertHtml) {
      return null;
    }
    const parsedHeading = this.cleanStringFromKeys(root, ["rewrittenHeading", "rewritten_heading", "heading"]);
    const rawAlert = this.cleanStringFromKeys(root, ["rewrittenAlert", "rewritten_alert", "alertText", "alert_text", "text"]);
    const extractedHeading = this.extractHeadingFromAlertHtml(normalizedAlertHtml);
    const extractedBodyText = this.extractBodyTextFromAlertHtml(normalizedAlertHtml);
    const rewrittenHeading = extractedHeading || parsedHeading || this.buildFallbackHeading();
    const baseBodyText = extractedBodyText || rawAlert;
    if (!baseBodyText)
      return null;
    const rewrittenAlert = baseBodyText.trim();
    const appliedDirectives = this.toStringArray(root["appliedDirectives"] ?? root["applied_directives"]);
    const exampleIdsUsed = this.sanitizeExampleIdsUsed(this.toStringArray(root["exampleIdsUsed"] ?? root["example_ids_used"]), selectedExamples);
    return {
      rewrittenAlertHtml: normalizedAlertHtml,
      rewrittenHeading,
      rewrittenAlert,
      appliedDirectives,
      exampleIdsUsed
    };
  }
  parseAlertRewriteRepairCandidate(text, selectedExamples) {
    const parsed = this.looseJsonParse(this.stripCodeFences(text));
    if (!parsed || typeof parsed !== "object") {
      const rawHtml = this.extractAlertHtmlFragment(text);
      const normalizedHtml = this.normalizeAlertWrapperHtml(rawHtml);
      const rawText = normalizedHtml ? this.extractBodyTextFromAlertHtml(normalizedHtml) : this.extractBodyTextFromHtmlFragment(rawHtml);
      if (!rawHtml && !rawText) {
        return null;
      }
      return {
        rewrittenAlertHtml: normalizedHtml || rawHtml,
        rewrittenHeading: this.extractHeadingFromAlertHtml(rawHtml) || this.buildFallbackHeading(),
        rewrittenAlert: rawText,
        appliedDirectives: [],
        exampleIdsUsed: []
      };
    }
    const root = this.resolveAlertRewriteRoot(parsed);
    const rawAlertHtml = this.cleanStringFromKeys(root, ["rewrittenAlertHtml", "rewritten_alert_html", "alertHtml", "alert_html", "html"]);
    const normalizedAlertHtml = this.normalizeAlertWrapperHtml(rawAlertHtml);
    const parsedHeading = this.cleanStringFromKeys(root, ["rewrittenHeading", "rewritten_heading", "heading"]);
    const rawAlert = this.cleanStringFromKeys(root, ["rewrittenAlert", "rewritten_alert", "alertText", "alert_text", "text"]);
    const extractedHeading = normalizedAlertHtml ? this.extractHeadingFromAlertHtml(normalizedAlertHtml) : "";
    const extractedBodyText = normalizedAlertHtml ? this.extractBodyTextFromAlertHtml(normalizedAlertHtml) : this.extractBodyTextFromHtmlFragment(rawAlertHtml);
    const rewrittenHeading = extractedHeading || parsedHeading || this.buildFallbackHeading();
    const baseBodyText = extractedBodyText || rawAlert;
    if (!rawAlertHtml && !baseBodyText) {
      return null;
    }
    const appliedDirectives = this.toStringArray(root["appliedDirectives"] ?? root["applied_directives"]);
    const exampleIdsUsed = this.sanitizeExampleIdsUsed(this.toStringArray(root["exampleIdsUsed"] ?? root["example_ids_used"]), selectedExamples);
    return {
      rewrittenAlertHtml: normalizedAlertHtml || rawAlertHtml,
      rewrittenHeading,
      rewrittenAlert: (baseBodyText || "").trim(),
      appliedDirectives,
      exampleIdsUsed
    };
  }
  detectExampleCopy(params) {
    const rewrittenCombined = this.normalizeComparisonText(`${params.result.rewrittenHeading || ""} ${params.result.rewrittenAlert || ""}`);
    const originalCombined = this.normalizeComparisonText(`${params.originalHeading || ""} ${params.originalAlertText || ""}`);
    if (!rewrittenCombined) {
      return { isCopy: false };
    }
    const rewrittenTokenCount = this.tokenizeComparisonText(rewrittenCombined).length;
    for (const example of params.selectedExamples) {
      const exampleCombined = this.normalizeComparisonText(`${example.egHeading || ""} ${example.egText || ""}`);
      if (!exampleCombined)
        continue;
      const originalSimilarity = this.calculateJaccardSimilarity(originalCombined, exampleCombined);
      if (rewrittenCombined === exampleCombined && rewrittenCombined !== originalCombined && originalSimilarity < 0.8) {
        return {
          isCopy: true,
          exampleId: example.id,
          reason: "exact-example-match",
          similarity: 1
        };
      }
      if (rewrittenTokenCount < 8)
        continue;
      const similarity = this.calculateJaccardSimilarity(rewrittenCombined, exampleCombined);
      if (similarity >= 0.92 && originalSimilarity < 0.8) {
        return {
          isCopy: true,
          exampleId: example.id,
          reason: "near-example-match",
          similarity
        };
      }
    }
    return { isCopy: false };
  }
  buildPassthroughResult(params) {
    const normalizedAlertHtml = this.normalizeAlertWrapperHtml(params.alertHtml) || params.alertHtml.trim();
    const extractedHeading = this.extractHeadingFromAlertHtml(normalizedAlertHtml);
    const rewrittenHeading = (params.originalHeading || "").trim() || extractedHeading;
    return {
      rewrittenAlertHtml: normalizedAlertHtml,
      rewrittenHeading: rewrittenHeading || this.buildFallbackHeading(),
      rewrittenAlert: (params.originalAlertText || "").trim(),
      appliedDirectives: [],
      exampleIdsUsed: []
    };
  }
  inferCriteriaFromIssues(issues) {
    const criteria = /* @__PURE__ */ new Set();
    for (const issue of issues) {
      const category = (issue.category || "").toLowerCase();
      if (!category)
        continue;
      if (category.includes("nothing actionable") || category.includes("unclear impact")) {
        criteria.add("C1_missing_next_step");
      }
      if (category.includes("too wordy")) {
        criteria.add("C2_too_wordy");
      }
      if (category.includes("too many links")) {
        criteria.add("C3_too_many_links");
      }
      if (category.includes("missing heading")) {
        criteria.add("C4_missing_heading");
      }
      if (category.includes("focus order")) {
        criteria.add("C5_focus_order");
      }
      if (category.includes("misuse") || category.includes("wrong component")) {
        criteria.add("C6_component_misuse");
      }
      if (category.includes("vague")) {
        criteria.add("C7_too_vague");
      }
    }
    if (!criteria.size) {
      criteria.add("C7_too_vague");
    }
    return Array.from(criteria);
  }
  inferDomainTags(alertText, issues) {
    const tags = /* @__PURE__ */ new Set();
    const lower = (alertText || "").toLowerCase();
    const issueText = issues.map((issue) => `${issue.category || ""} ${issue.description || ""}`).join(" ").toLowerCase();
    const maybeAdd = (tag, pattern) => {
      if (pattern.test(lower) || pattern.test(issueText)) {
        tags.add(tag);
      }
    };
    maybeAdd("form", /\bform\b/);
    maybeAdd("submission", /\bsubmit|submission\b/);
    maybeAdd("login", /\blog ?in|sign ?in|account\b/);
    maybeAdd("payment", /\bpayment|pay|billing|invoice\b/);
    maybeAdd("deadline", /\bdue|deadline|date\b/);
    maybeAdd("support", /\bsupport|contact|help\b/);
    maybeAdd("missing-action", /\bnothing actionable|next step|action\b/);
    maybeAdd("vague", /\bvague|unclear\b/);
    return Array.from(tags).slice(0, 6);
  }
  inferPurposeTags(alertHtml, alertText, issues, criteriaMatched) {
    const tags = /* @__PURE__ */ new Set();
    const lower = (alertText || "").toLowerCase();
    const issueText = issues.map((issue) => `${issue.category || ""} ${issue.description || ""} ${issue.recommendation || ""}`).join(" ").toLowerCase();
    const combined = `${lower} ${issueText}`;
    const criteria = new Set(criteriaMatched || []);
    const linkCount = (alertHtml.match(/<a\b/gi) || []).length;
    const standaloneLinkCount = countStructurallyStandaloneLinks(new DOMParser().parseFromString(alertHtml || "", "text/html").body);
    const maybeAdd = (tag, pattern) => {
      if (pattern.test(combined)) {
        tags.add(tag);
      }
    };
    if (criteria.has("C4_missing_heading"))
      tags.add("missing-heading");
    if (criteria.has("C1_missing_next_step"))
      tags.add("action-required");
    if (criteria.has("C2_too_wordy"))
      tags.add("shorten-alert");
    if (criteria.has("C3_too_many_links")) {
      tags.add("remove-secondary-link");
      if (linkCount > 1) {
        tags.add("duplicate-link-cleanup");
      }
    }
    if (standaloneLinkCount > 1)
      tags.add("multiple-detail-links");
    if (linkCount === 1)
      tags.add("standalone-action-link");
    maybeAdd("service-delay", /\bdelay|processing time|service standard\b/);
    maybeAdd("service-change", /\bno longer|ending|must register|effective\b/);
    maybeAdd("service-update", /\bresumed|paused|interruption|operations\b/);
    maybeAdd("status-change", /\bresumed|paused|tentative agreement|strike|lockout\b/);
    maybeAdd("fraud-warning", /\bfalse information|disinformation|fraud|scam\b/);
    maybeAdd("correction", /\bdoes not exist|false information|correction\b/);
    maybeAdd("legislative-update", /\bproposed legislation|legislative|budget|tabled legislation\b/);
    maybeAdd("policy-caveat", /\bmay change|subject to parliamentary approval|proposal\b/);
    maybeAdd("date-sensitive", /\bas of|effective|starting|january|february|march|april|may|june|july|august|september|october|november|december\b/);
    maybeAdd("account-service", /\bcra account|my business account|access code|sign in\b/);
    maybeAdd("online-service", /\bonline|electronically|sign in|register\b/);
    maybeAdd("support-info", /\bsupport|relief|help|affected\b/);
    maybeAdd("technical-notice", /\bnotice [a-z]{2,}|technical information|excise\b/i);
    maybeAdd("benefit-change", /\bbenefit|credit|payment|top-up\b/);
    maybeAdd("new-program", /\bnew |replace|will replace\b/);
    maybeAdd("official-source-warning", /\bofficial government|official source|official web\b/);
    return Array.from(tags).slice(0, 8);
  }
  calculateExampleTextRelevance(sourceText, example) {
    if (!sourceText)
      return 0;
    const exampleText = this.normalizeComparisonText([example.egHeading || "", example.egText || "", example.notes || "", ...example.criteria || [], ...example.tags || [], ...example.purposeTags || []].join(" "));
    if (!exampleText) {
      return 0;
    }
    const sourceTokens = new Set(this.tokenizeComparisonText(sourceText));
    const exampleTokens = new Set(this.tokenizeComparisonText(exampleText));
    if (sourceTokens.size < 4 || exampleTokens.size < 4)
      return 0;
    const stopWords = /* @__PURE__ */ new Set([
      "a",
      "an",
      "and",
      "are",
      "as",
      "at",
      "be",
      "by",
      "can",
      "for",
      "from",
      "has",
      "have",
      "in",
      "is",
      "it",
      "its",
      "of",
      "on",
      "or",
      "our",
      "the",
      "their",
      "this",
      "to",
      "we",
      "will",
      "with",
      "you",
      "your"
    ]);
    const distinctiveMatches = Array.from(sourceTokens).filter((token) => token.length >= 4 && !stopWords.has(token) && exampleTokens.has(token)).length;
    const containment = this.calculateJaccardSimilarity(sourceText, exampleText) + this.calculateJaccardSimilarity(exampleText, sourceText);
    return Math.min(2.5, distinctiveMatches * 0.35 + containment);
  }
  toDirective(raw) {
    if (!raw || typeof raw !== "object")
      return null;
    const root = raw;
    const op = this.cleanString(root["op"]);
    if (!op)
      return null;
    const valueRaw = root["value"];
    const value = typeof valueRaw === "number" || typeof valueRaw === "string" ? valueRaw : void 0;
    return value !== void 0 ? { op, value } : { op };
  }
  uniqueDirectives(directives) {
    const seen = /* @__PURE__ */ new Set();
    const output2 = [];
    for (const directive of directives) {
      const key = `${directive.op}::${directive.value ?? ""}`;
      if (seen.has(key))
        continue;
      seen.add(key);
      output2.push(directive);
    }
    return output2;
  }
  stripCodeFences(input2) {
    return input2.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
  }
  looseJsonParse(input2) {
    const wholeInput = input2.trim();
    const candidates = [
      wholeInput,
      ...this.extractBalancedJsonCandidates(input2).filter((candidate) => candidate !== wholeInput).sort((a, b) => b.length - a.length)
    ].filter((candidate, index, all) => {
      return !!candidate && all.indexOf(candidate) === index;
    });
    for (const candidate of candidates) {
      try {
        return JSON.parse(candidate);
      } catch (e) {
      }
    }
    return null;
  }
  extractBalancedJsonCandidates(input2) {
    const candidates = [];
    for (let start = 0; start < input2.length; start += 1) {
      const first = input2[start];
      if (first !== "{" && first !== "[")
        continue;
      const stack = [];
      let inString = false;
      let escaped = false;
      for (let index = start; index < input2.length; index += 1) {
        const char = input2[index];
        if (inString) {
          if (escaped) {
            escaped = false;
          } else if (char === "\\") {
            escaped = true;
          } else if (char === '"') {
            inString = false;
          }
          continue;
        }
        if (char === '"') {
          inString = true;
          continue;
        }
        if (char === "{") {
          stack.push("}");
        } else if (char === "[") {
          stack.push("]");
        } else if (char === "}" || char === "]") {
          if (stack[stack.length - 1] !== char) {
            break;
          }
          stack.pop();
          if (!stack.length) {
            candidates.push(input2.slice(start, index + 1).trim());
            break;
          }
        }
      }
    }
    return candidates;
  }
  resolveAlertRewriteRoot(parsed) {
    const fromArray = (values) => {
      for (const value of values) {
        if (value && typeof value === "object" && !Array.isArray(value)) {
          const record = value;
          if (this.hasAlertRewriteShape(record))
            return record;
        }
      }
      return null;
    };
    if (Array.isArray(parsed)) {
      return fromArray(parsed) || {};
    }
    const root = parsed && typeof parsed === "object" ? parsed : {};
    if (this.hasAlertRewriteShape(root))
      return root;
    const nestedKeys = ["alertRewrite", "alert_rewrite", "rewrite", "rewrittenAlert", "rewritten_alert", "result", "output", "alert", "data"];
    for (const key of nestedKeys) {
      const value = root[key];
      if (Array.isArray(value)) {
        const arrayMatch = fromArray(value);
        if (arrayMatch)
          return arrayMatch;
      } else if (value && typeof value === "object") {
        const record = value;
        if (this.hasAlertRewriteShape(record))
          return record;
      }
    }
    for (const value of Object.values(root)) {
      if (value && typeof value === "object" && !Array.isArray(value)) {
        const record = value;
        if (this.hasAlertRewriteShape(record))
          return record;
      }
    }
    return root;
  }
  hasAlertRewriteShape(root) {
    return ["rewrittenAlertHtml", "rewritten_alert_html", "alertHtml", "alert_html", "rewrittenAlert", "rewritten_alert", "rewrittenHeading", "rewritten_heading"].some((key) => Object.prototype.hasOwnProperty.call(root, key));
  }
  cleanStringFromKeys(root, keys) {
    for (const key of keys) {
      const value = this.cleanString(root[key]);
      if (value)
        return value;
    }
    return "";
  }
  extractAlertHtmlFragment(text) {
    const stripped = this.stripCodeFences(text);
    const fencedHtmlMatch = stripped.match(/```(?:html)?\s*([\s\S]*?)\s*```/i);
    const candidates = [fencedHtmlMatch?.[1] || "", stripped].filter((candidate) => !!candidate.trim());
    for (const candidate of candidates) {
      const normalizedAlert = this.normalizeAlertWrapperHtml(candidate);
      if (normalizedAlert)
        return normalizedAlert;
      try {
        const doc = new DOMParser().parseFromString(candidate, "text/html");
        const alertEl = doc.body.querySelector(".alert");
        if (alertEl)
          return alertEl.outerHTML.trim();
        const bodyHtml = doc.body.innerHTML.trim();
        if (bodyHtml && /<\/?(h[1-6]|p|a|ul|ol|li)\b/i.test(bodyHtml)) {
          return bodyHtml;
        }
      } catch (e) {
      }
    }
    return "";
  }
  toStringArray(raw) {
    if (!Array.isArray(raw))
      return [];
    return raw.filter((value) => typeof value === "string").map((value) => value.trim()).filter((value) => !!value);
  }
  sanitizeExampleIdsUsed(rawIds, selectedExamples) {
    if (!selectedExamples.length || !rawIds.length)
      return [];
    const allowedIds = new Set(selectedExamples.map((example) => example.id));
    const seen = /* @__PURE__ */ new Set();
    return rawIds.filter((id) => {
      if (!allowedIds.has(id) || seen.has(id))
        return false;
      seen.add(id);
      return true;
    });
  }
  cleanString(value) {
    return typeof value === "string" ? value.trim() : "";
  }
  toDescriptionSnippet(value, maxLength) {
    const normalized = this.cleanString(value).replace(/\s+/g, " ");
    if (!normalized)
      return "";
    if (normalized.length <= maxLength)
      return normalized;
    const truncated = normalized.slice(0, maxLength);
    const boundary = Math.max(truncated.lastIndexOf(". "), truncated.lastIndexOf("; "), truncated.lastIndexOf(", "), truncated.lastIndexOf(" "));
    const clipped = boundary > Math.floor(maxLength * 0.6) ? truncated.slice(0, boundary).trim() : truncated.trim();
    return `${clipped}...`;
  }
  normalizeComparisonText(value) {
    return (value || "").toLowerCase().replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }
  tokenizeComparisonText(value) {
    const normalized = this.normalizeComparisonText(value);
    return normalized ? normalized.split(" ") : [];
  }
  calculateJaccardSimilarity(a, b) {
    const aTokens = new Set(this.tokenizeComparisonText(a));
    const bTokens = new Set(this.tokenizeComparisonText(b));
    if (!aTokens.size || !bTokens.size)
      return 0;
    let intersection = 0;
    for (const token of aTokens) {
      if (bTokens.has(token))
        intersection += 1;
    }
    const union = aTokens.size + bTokens.size - intersection;
    return union > 0 ? intersection / union : 0;
  }
  buildFallbackHeading() {
    return "[GenAI failure: include a heading]";
  }
  normalizeAlertWrapperHtml(rawHtml) {
    if (!rawHtml)
      return null;
    try {
      const doc = new DOMParser().parseFromString(rawHtml, "text/html");
      const firstElement = doc.body.firstElementChild;
      const alertEl = firstElement?.classList.contains("alert") ? firstElement : doc.body.querySelector(".alert");
      if (!alertEl)
        return null;
      return alertEl.outerHTML.trim();
    } catch (e) {
      return null;
    }
  }
  extractHeadingFromAlertHtml(alertHtml) {
    try {
      const doc = new DOMParser().parseFromString(alertHtml, "text/html");
      const heading = doc.body.querySelector("h1, h2, h3, h4, h5, h6");
      return (heading?.textContent || "").trim();
    } catch (e) {
      return "";
    }
  }
  extractBodyTextFromAlertHtml(alertHtml) {
    try {
      const doc = new DOMParser().parseFromString(alertHtml, "text/html");
      const alertEl = doc.body.firstElementChild;
      if (!alertEl)
        return "";
      const clone = alertEl.cloneNode(true);
      clone.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach((el) => el.remove());
      return (clone.textContent || "").trim();
    } catch (e) {
      return "";
    }
  }
  extractTextFromHtmlFragment(fragmentHtml) {
    if (!fragmentHtml)
      return "";
    try {
      const doc = new DOMParser().parseFromString(fragmentHtml, "text/html");
      return (doc.body.textContent || "").trim();
    } catch (e) {
      return "";
    }
  }
  extractBodyTextFromHtmlFragment(fragmentHtml) {
    if (!fragmentHtml)
      return "";
    try {
      const doc = new DOMParser().parseFromString(fragmentHtml, "text/html");
      const clone = doc.body.cloneNode(true);
      clone.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach((el) => el.remove());
      return (clone.textContent || "").trim();
    } catch (e) {
      return "";
    }
  }
  static \u0275fac = function AlertRewriteService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AlertRewriteService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AlertRewriteService, factory: _AlertRewriteService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AlertRewriteService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/components/compare/compare-problems/design-components/alerts/alert-rewrite-guard.service.ts
var AlertRewriteGuardService = class _AlertRewriteGuardService {
  alertRewrite = inject(AlertRewriteService);
  translate = inject(TranslateService);
  // Extracts the alert body text used by planning and copy-detection logic.
  getAlertTextForRewrite(alertElement) {
    const firstParagraph = alertElement.querySelector("p");
    const paragraphText = firstParagraph?.textContent?.trim() || "";
    if (paragraphText)
      return paragraphText;
    return (alertElement.textContent || "").trim();
  }
  // Pulls the alert heading so rewrite prompts and diagnostics can preserve it.
  getAlertHeadingForRewrite(alertElement) {
    const headingEl = alertElement.querySelector("h1, h2, h3, h4, h5, h6");
    return (headingEl?.textContent || "").trim();
  }
  // Keeps per-alert issues aligned with the alert being rewritten while still
  // preserving any global issues that apply to every alert.
  getIssuesForAlertIndex(issues, alertIndex) {
    const hasIndexedIssues = issues.some((issue) => Number.isFinite(issue.alertIndex));
    const globalIssues = issues.filter((issue) => !Number.isFinite(issue.alertIndex));
    const specificIssues = issues.filter((issue) => issue.alertIndex === alertIndex);
    if (!hasIndexedIssues) {
      return issues;
    }
    if (specificIssues.length) {
      return [...globalIssues, ...specificIssues];
    }
    return globalIssues;
  }
  // Alerts must expose a semantic heading for screen reader navigation.
  hasSemanticHeading(alertHtml) {
    try {
      const doc = new DOMParser().parseFromString(alertHtml, "text/html");
      return !!doc.body.querySelector("h1, h2, h3, h4, h5, h6");
    } catch (e) {
      return false;
    }
  }
  getExpectedAlertHeadingTag(alertElement) {
    return getExpectedAlertHeadingTag(alertElement);
  }
  hasAlertHeadingHierarchy(alertHtml, expectedTag) {
    try {
      const doc = new DOMParser().parseFromString(alertHtml, "text/html");
      const heading = doc.body.querySelector("h1, h2, h3, h4, h5, h6");
      if (heading?.tagName.toLowerCase() !== expectedTag.toLowerCase())
        return false;
      if (expectedTag.toLowerCase() === "h2")
        return heading.className.trim() === "h3";
      const semanticLevel = Number(expectedTag.slice(1));
      return Array.from(heading.classList).every((className) => {
        const headingSizeClass = className.match(/^h([1-6])$/i);
        return !headingSizeClass || Number(headingSizeClass[1]) > semanticLevel;
      });
    } catch (e) {
      return false;
    }
  }
  ensureAlertHeadingHierarchy(alertHtml, expectedTag, headingText) {
    try {
      if (!/^h[1-6]$/i.test(expectedTag))
        return alertHtml;
      const doc = new DOMParser().parseFromString(alertHtml, "text/html");
      const root = doc.body.firstElementChild;
      if (!root)
        return alertHtml;
      let heading = root.querySelector("h1, h2, h3, h4, h5, h6");
      if (!heading) {
        const normalizedHeading = (headingText || "").trim();
        if (!normalizedHeading)
          return root.outerHTML.trim();
        heading = doc.createElement(expectedTag.toLowerCase());
        heading.textContent = normalizedHeading;
        root.insertBefore(heading, root.firstChild);
      } else if (heading.tagName.toLowerCase() !== expectedTag.toLowerCase()) {
        const replacement = doc.createElement(expectedTag.toLowerCase());
        Array.from(heading.attributes).forEach((attribute) => replacement.setAttribute(attribute.name, attribute.value));
        replacement.append(...Array.from(heading.childNodes));
        heading.replaceWith(replacement);
        heading = replacement;
      }
      if (expectedTag.toLowerCase() === "h2") {
        heading.setAttribute("class", "h3");
      } else {
        const semanticLevel = Number(expectedTag.slice(1));
        Array.from(heading.classList).forEach((className) => {
          const headingSizeClass = className.match(/^h([1-6])$/i);
          if (headingSizeClass && Number(headingSizeClass[1]) <= semanticLevel) {
            heading.classList.remove(className);
          }
        });
        if (!heading.className.trim())
          heading.removeAttribute("class");
      }
      return root.outerHTML.trim();
    } catch (e) {
      return alertHtml;
    }
  }
  // Final heading insertion keeps the wrapper valid if retries and local repair
  // still return body-only content.
  ensureSemanticHeading(alertHtml, headingText) {
    try {
      const doc = new DOMParser().parseFromString(alertHtml, "text/html");
      if (doc.body.childElementCount !== 1)
        return doc.body.innerHTML.trim();
      const root = doc.body.firstElementChild;
      if (!root)
        return alertHtml;
      if (root.querySelector("h1, h2, h3, h4, h5, h6"))
        return root.outerHTML.trim();
      const normalizedHeading = (headingText || "").trim();
      if (!normalizedHeading)
        return root.outerHTML.trim();
      const headingEl = doc.createElement("h3");
      headingEl.textContent = normalizedHeading;
      root.insertBefore(headingEl, root.firstChild);
      return root.outerHTML.trim();
    } catch (e) {
      return alertHtml;
    }
  }
  // Keeps the source alert type unless a selected issue authorizes changing it.
  preserveOriginalAlertType(rewrittenHtml, originalHtml) {
    try {
      const typeClasses = ["alert-info", "alert-warning", "alert-danger", "alert-error", "alert-success"];
      const originalDoc = new DOMParser().parseFromString(originalHtml || "", "text/html");
      const rewrittenDoc = new DOMParser().parseFromString(rewrittenHtml || "", "text/html");
      const originalAlert = originalDoc.body.querySelector(".alert");
      const rewrittenAlert = rewrittenDoc.body.querySelector(".alert");
      if (!originalAlert || !rewrittenAlert)
        return rewrittenHtml;
      const originalTypeClasses = typeClasses.filter((className) => originalAlert.classList.contains(className));
      typeClasses.forEach((className) => rewrittenAlert.classList.remove(className));
      originalTypeClasses.forEach((className) => rewrittenAlert.classList.add(className));
      return rewrittenAlert.outerHTML.trim();
    } catch (e) {
      return rewrittenHtml;
    }
  }
  // Rejects outputs where link-direction text is malformed:
  // link-only sentences, embedded lead-ins, or lead-ins in the wrong paragraph shape.
  hasFullSentenceLinkWithoutAllowedLeadIn(alertHtml) {
    return this.getFullSentenceLinkLeadInIssue(alertHtml) !== null;
  }
  getFullSentenceLinkLeadInIssue(alertHtml) {
    try {
      const doc = new DOMParser().parseFromString(alertHtml, "text/html");
      const root = doc.body.firstElementChild;
      if (!root)
        return null;
      const blocks = this.getLeadInCheckBlocks(root, doc);
      for (const block of blocks) {
        const anchors = Array.from(block.querySelectorAll("a"));
        if (!anchors.length)
          continue;
        const markerPrefix = "[[link:";
        const markerSuffix = "]]";
        const paragraphWithMarkers = this.normalizeLeadInText(Array.from(block.childNodes).map((node) => {
          if (node.nodeType === Node.ELEMENT_NODE && node.tagName.toLowerCase() === "a") {
            const anchorText = this.normalizeLeadInText(node.textContent || "");
            return `${markerPrefix}${anchorText}${markerSuffix}`;
          }
          return node.textContent || "";
        }).join(" "));
        if (!paragraphWithMarkers)
          continue;
        const sentences = paragraphWithMarkers.match(/[^.!?]+[.!?]?/g)?.map((sentence) => sentence.trim()).filter((sentence) => !!sentence) ?? [];
        if (!sentences.length)
          continue;
        for (const sentence of sentences) {
          if (!sentence.includes(markerPrefix))
            continue;
          const sentenceWithoutLinks = this.normalizeLeadInText(sentence.replace(/\[\[link:[^\]]+\]\]/g, " "));
          const leadInText = sentenceWithoutLinks.replace(/[.!?]\s*$/g, "").trim();
          const hasAllowedLeadIn = this.isValidStandaloneLinkLeadIn(leadInText);
          const hasDirectionalLeadIn = this.hasDirectionalLinkLeadIn(leadInText);
          const nonLinkText = sentenceWithoutLinks.replace(/[:;,.!?()\-\u2013\u2014]/g, "").trim();
          const linkSentenceOnly = !nonLinkText;
          if ((hasAllowedLeadIn || hasDirectionalLeadIn) && sentences.length > 1) {
            return "linkLeadInNotStandalone";
          }
          if (hasAllowedLeadIn) {
            continue;
          }
          if (hasDirectionalLeadIn) {
            return "fullSentenceLinksNeedLeadIn";
          }
          if (linkSentenceOnly && this.hasStandaloneActionVerbLinkText(sentence, markerPrefix, markerSuffix)) {
            if (sentences.length > 1)
              return "linkLeadInNotStandalone";
            continue;
          }
          if (linkSentenceOnly)
            return "fullSentenceLinksNeedLeadIn";
        }
      }
      return null;
    } catch (e) {
      return null;
    }
  }
  repairEmbeddedStandaloneLeadInParagraphs(alertHtml, contentLanguage = "en") {
    try {
      const doc = new DOMParser().parseFromString(alertHtml || "", "text/html");
      const root = doc.body.firstElementChild;
      if (!root)
        return alertHtml;
      Array.from(root.querySelectorAll("p")).forEach((paragraph) => {
        const anchors = Array.from(paragraph.querySelectorAll("a")).filter((anchor2) => anchor2.parentElement === paragraph);
        if (!anchors.length)
          return;
        const anchor = anchors[anchors.length - 1];
        const childNodes = Array.from(paragraph.childNodes);
        const anchorIndex = childNodes.indexOf(anchor);
        if (anchorIndex === 0) {
          const afterNodes2 = childNodes.slice(1);
          if (anchors.length !== 1 || afterNodes2.some((node) => node.nodeType !== Node.TEXT_NODE))
            return;
          const afterText2 = afterNodes2.map((node) => node.textContent || "").join("");
          if (afterText2.replace(/[:;,.!?\s]/g, ""))
            return;
          paragraph.insertBefore(doc.createTextNode(`${this.getDefaultStandaloneLinkLeadIn(contentLanguage)} `), anchor);
          afterNodes2.forEach((node) => node.remove());
          return;
        }
        if (anchorIndex < 1)
          return;
        const beforeNode = childNodes[anchorIndex - 1];
        if (beforeNode.nodeType !== Node.TEXT_NODE)
          return;
        const afterNodes = childNodes.slice(anchorIndex + 1);
        if (afterNodes.some((node) => node.nodeType !== Node.TEXT_NODE))
          return;
        const beforeText = beforeNode.textContent || "";
        const afterText = afterNodes.map((node) => node.textContent || "").join("");
        if (afterText.replace(/[:;,.!?\s]/g, ""))
          return;
        if (/[.!?]\s*$/.test(beforeText) && this.containsActionVerbLinkText(anchor.textContent || "")) {
          beforeNode.textContent = beforeText.trimEnd();
          const linkParagraph = doc.createElement("p");
          linkParagraph.appendChild(anchor);
          afterNodes.forEach((node) => node.remove());
          paragraph.insertAdjacentElement("afterend", linkParagraph);
          return;
        }
        const split = beforeText.match(/^([\s\S]*[.!?])\s+([^.!?]+)$/);
        if (split) {
          const explanatoryText = (split[1] || "").trim();
          const leadInText = (split[2] || "").trim();
          const repairedLeadInText2 = this.getRepairedStandaloneLinkLeadIn(leadInText);
          if (!explanatoryText || !repairedLeadInText2) {
            return;
          }
          beforeNode.textContent = explanatoryText;
          const repairedAnchor = anchor.cloneNode(true);
          anchor.remove();
          afterNodes.forEach((node) => node.remove());
          const linkParagraph = doc.createElement("p");
          linkParagraph.appendChild(doc.createTextNode(`${repairedLeadInText2} `));
          linkParagraph.appendChild(repairedAnchor);
          paragraph.insertAdjacentElement("afterend", linkParagraph);
          return;
        }
        const repairedLeadInText = this.getRepairedStandaloneLinkLeadIn(beforeText.trim());
        if (!repairedLeadInText)
          return;
        const hasEarlierContent = childNodes.slice(0, anchorIndex - 1).some((node) => node.nodeType === Node.ELEMENT_NODE || !!(node.textContent || "").trim());
        if (hasEarlierContent) {
          const repairedAnchor = anchor.cloneNode(true);
          beforeNode.remove();
          anchor.remove();
          afterNodes.forEach((node) => node.remove());
          const linkParagraph = doc.createElement("p");
          linkParagraph.appendChild(doc.createTextNode(`${repairedLeadInText} `));
          linkParagraph.appendChild(repairedAnchor);
          paragraph.insertAdjacentElement("afterend", linkParagraph);
          return;
        }
        beforeNode.textContent = `${repairedLeadInText} `;
        afterNodes.forEach((node) => node.remove());
      });
      return root.outerHTML.trim();
    } catch (e) {
      return alertHtml;
    }
  }
  // Local repair is the last deterministic cleanup pass after model retries are exhausted.
  // It fixes wrapper/link issues without making another network call.
  tryLocalAlertRewriteRepair(params) {
    const originalHasAnchor = /<a\b/i.test(params.originalAlertHtml);
    const initialCandidate = this.alertRewrite.parseAlertRewriteResponse(JSON.stringify({
      rewrittenAlertHtml: this.stripLinkPlaceholders(params.result.rewrittenAlertHtml || ""),
      rewrittenHeading: this.stripLinkPlaceholders(params.result.rewrittenHeading || ""),
      rewrittenAlert: this.stripLinkPlaceholders(params.result.rewrittenAlert || ""),
      appliedDirectives: params.result.appliedDirectives,
      exampleIdsUsed: params.result.exampleIdsUsed
    }), params.plan, params.selectedExamples);
    const wrapperFallbackHtml = this.buildAlertWrapperFromOriginal({
      originalAlertHtml: params.originalAlertHtml,
      heading: this.stripLinkPlaceholders(params.result.rewrittenHeading || "") || params.originalHeading || "",
      text: this.stripLinkPlaceholders(params.result.rewrittenAlert || "") || params.originalAlertText
    }) || "";
    let candidate = initialCandidate;
    if (!candidate?.rewrittenAlertHtml && wrapperFallbackHtml) {
      candidate = this.alertRewrite.parseAlertRewriteResponse(JSON.stringify({
        rewrittenAlertHtml: wrapperFallbackHtml,
        rewrittenHeading: this.stripLinkPlaceholders(params.result.rewrittenHeading || "") || params.originalHeading || "",
        rewrittenAlert: this.stripLinkPlaceholders(params.result.rewrittenAlert || "") || params.originalAlertText,
        appliedDirectives: params.result.appliedDirectives,
        exampleIdsUsed: params.result.exampleIdsUsed
      }), params.plan, params.selectedExamples);
    }
    if (!candidate?.rewrittenAlertHtml)
      return null;
    let repairedHtml = candidate.rewrittenAlertHtml;
    if (!originalHasAnchor) {
      repairedHtml = this.removeAnchorsPreservingText(repairedHtml);
    } else if (!/<a\b/i.test(repairedHtml)) {
      repairedHtml = this.ensureAtLeastOneOriginalLink(repairedHtml, params.originalAlertHtml, params.contentLanguage ?? "en");
    }
    if (!this.hasSemanticHeading(repairedHtml)) {
      repairedHtml = this.ensureSemanticHeading(repairedHtml, candidate.rewrittenHeading || params.originalHeading || "");
    }
    repairedHtml = this.ensureAlertHeadingHierarchy(repairedHtml, params.expectedHeadingTag, candidate.rewrittenHeading || params.originalHeading || "");
    repairedHtml = this.moveAddedLearnAboutLeadInOutsideLink(repairedHtml, params.originalAlertHtml);
    repairedHtml = this.repairEmbeddedStandaloneLeadInParagraphs(repairedHtml, params.contentLanguage ?? "en");
    repairedHtml = this.stripRedundantLeadInsBeforeActionLinks(repairedHtml);
    repairedHtml = this.stripStandaloneLinkTerminalPunctuation(repairedHtml);
    const repaired = this.alertRewrite.parseAlertRewriteResponse(JSON.stringify({
      rewrittenAlertHtml: repairedHtml,
      rewrittenHeading: candidate.rewrittenHeading,
      rewrittenAlert: candidate.rewrittenAlert,
      appliedDirectives: candidate.appliedDirectives,
      exampleIdsUsed: candidate.exampleIdsUsed
    }), params.plan, params.selectedExamples);
    if (!repaired?.rewrittenAlertHtml)
      return null;
    const repairedHasAnchor = /<a\b/i.test(repaired.rewrittenAlertHtml);
    if (!this.hasSemanticHeading(repaired.rewrittenAlertHtml))
      return null;
    if (!this.hasAlertHeadingHierarchy(repaired.rewrittenAlertHtml, params.expectedHeadingTag))
      return null;
    if (!originalHasAnchor && repairedHasAnchor)
      return null;
    if (originalHasAnchor && !repairedHasAnchor) {
      return null;
    }
    if (originalHasAnchor && !params.allowLinkRemoval && this.getMissingOriginalLinkHrefs(params.originalAlertHtml, repaired.rewrittenAlertHtml).length) {
      return null;
    }
    if (repairedHasAnchor && this.hasFullSentenceLinkWithoutAllowedLeadIn(repaired.rewrittenAlertHtml)) {
      return null;
    }
    const copyCheck = this.alertRewrite.detectExampleCopy({
      result: repaired,
      selectedExamples: params.selectedExamples,
      originalHeading: params.originalHeading,
      originalAlertText: params.originalAlertText
    });
    if (copyCheck.isCopy)
      return null;
    return repaired;
  }
  // The rewrite may only drop links when the issue list or plan explicitly supports it.
  shouldAllowAlertLinkRemoval(issues, plan) {
    const hasTooManyLinksIssue = issues.some((issue) => (issue.category || "").toLowerCase().includes("too many links"));
    return hasTooManyLinksIssue || plan.criteriaMatched.includes("C3_too_many_links") || plan.directives.some((directive) => directive.op === "limit_links");
  }
  getMissingOriginalLinkHrefs(originalAlertHtml, rewrittenAlertHtml) {
    try {
      const originalDoc = new DOMParser().parseFromString(originalAlertHtml || "", "text/html");
      const rewrittenDoc = new DOMParser().parseFromString(rewrittenAlertHtml || "", "text/html");
      const originalHrefs = Array.from(originalDoc.body.querySelectorAll("a[href]")).map((anchor) => (anchor.getAttribute("href") || "").trim()).filter((href) => !!href);
      const rewrittenHrefs = new Set(Array.from(rewrittenDoc.body.querySelectorAll("a[href]")).map((anchor) => (anchor.getAttribute("href") || "").trim()).filter((href) => !!href));
      return Array.from(new Set(originalHrefs.filter((href) => !rewrittenHrefs.has(href))));
    } catch (e) {
      return [];
    }
  }
  // Applies the successful per-alert rewrites back onto the original document.
  applyAlertHtmlRewrites(originalHtml, rewrites) {
    if (!rewrites.length)
      return null;
    const parser = new DOMParser();
    const doc = parser.parseFromString(originalHtml, "text/html");
    removeAlertRewritePlacementReviewNotices(doc);
    const alerts = getReportableAlerts(doc, {
      interactiveResultLeadIns: this.getInteractiveResultLeadIns()
    });
    if (!alerts.length)
      return null;
    for (const rewrite of rewrites) {
      const target = alerts[rewrite.alert_index - 1];
      if (!target)
        continue;
      const updatedDoc = parser.parseFromString(rewrite.rewritten_alert_html, "text/html");
      const replacementNodes = Array.from(updatedDoc.body.childNodes).filter((node) => {
        if (node.nodeType !== Node.TEXT_NODE)
          return true;
        return !!(node.textContent || "").trim();
      });
      const replacementAlerts = replacementNodes.filter((node) => node.nodeType === Node.ELEMENT_NODE && node.classList.contains("alert"));
      if (!replacementNodes.length || !replacementAlerts.length)
        continue;
      const rewrittenAlert = replacementAlerts[replacementAlerts.length - 1];
      if (!rewrittenAlert)
        continue;
      if (rewrittenAlert.tagName !== target.tagName) {
        const normalizedAlert = updatedDoc.createElement(target.tagName.toLowerCase());
        Array.from(rewrittenAlert.attributes).forEach((attribute) => {
          normalizedAlert.setAttribute(attribute.name, attribute.value);
        });
        normalizedAlert.append(...Array.from(rewrittenAlert.childNodes));
        const rewrittenAlertIndex = replacementNodes.indexOf(rewrittenAlert);
        rewrittenAlert.replaceWith(normalizedAlert);
        if (rewrittenAlertIndex >= 0) {
          replacementNodes[rewrittenAlertIndex] = normalizedAlert;
        }
      }
      const importedNodes = replacementNodes.map((node) => doc.importNode(node, true));
      target.replaceWith(...importedNodes);
    }
    return doc.body.outerHTML;
  }
  removeRedundantLeadInsBeforeActionLinks(alertHtml) {
    return this.stripRedundantLeadInsBeforeActionLinks(alertHtml);
  }
  removeStandaloneLinkTerminalPunctuation(alertHtml) {
    return this.stripStandaloneLinkTerminalPunctuation(alertHtml);
  }
  preserveOriginalStandaloneLinkLeadIns(rewrittenHtml, originalAlertHtml) {
    try {
      const originalDoc = new DOMParser().parseFromString(originalAlertHtml || "", "text/html");
      const originalLeadInsByHref = /* @__PURE__ */ new Map();
      const originalLeadInsByNormalizedHref = /* @__PURE__ */ new Map();
      const originalLeadInsByLinkText = /* @__PURE__ */ new Map();
      originalDoc.body.querySelectorAll("a[href]").forEach((anchor) => {
        const href = anchor.getAttribute("href") || "";
        if (!href || originalLeadInsByHref.has(href))
          return;
        const leadIn = this.getOriginalStandaloneLinkLeadIn(anchor);
        if (!leadIn)
          return;
        originalLeadInsByHref.set(href, leadIn);
        this.setUniqueLeadIn(originalLeadInsByNormalizedHref, this.normalizeHrefForLeadInMatch(href), leadIn);
        this.setUniqueLeadIn(originalLeadInsByLinkText, this.normalizeLinkTextForLeadInMatch(anchor.textContent || ""), leadIn);
      });
      if (!originalLeadInsByHref.size && !originalLeadInsByNormalizedHref.size && !originalLeadInsByLinkText.size) {
        return rewrittenHtml;
      }
      const rewrittenDoc = new DOMParser().parseFromString(rewrittenHtml || "", "text/html");
      const root = rewrittenDoc.body.firstElementChild;
      if (!root)
        return rewrittenHtml;
      root.querySelectorAll("a[href]").forEach((anchor) => {
        const href = anchor.getAttribute("href") || "";
        const originalLeadIn = originalLeadInsByHref.get(href) || originalLeadInsByNormalizedHref.get(this.normalizeHrefForLeadInMatch(href)) || originalLeadInsByLinkText.get(this.normalizeLinkTextForLeadInMatch(anchor.textContent || ""));
        if (!originalLeadIn)
          return;
        this.restoreInlineStandaloneLeadIn(anchor, originalLeadIn);
        this.restorePreviousStandaloneLeadIn(anchor, originalLeadIn);
      });
      return root.outerHTML.trim();
    } catch (e) {
      return rewrittenHtml;
    }
  }
  moveAddedLearnAboutLeadInOutsideLink(rewrittenHtml, originalAlertHtml) {
    try {
      const originalDoc = new DOMParser().parseFromString(originalAlertHtml || "", "text/html");
      const originalTextByHref = /* @__PURE__ */ new Map();
      const originalTextByNormalizedHref = /* @__PURE__ */ new Map();
      originalDoc.body.querySelectorAll("a[href]").forEach((anchor) => {
        const href = anchor.getAttribute("href") || "";
        const text = (anchor.textContent || "").replace(/\s+/g, " ").trim();
        if (!href || !text)
          return;
        originalTextByHref.set(href, text);
        originalTextByNormalizedHref.set(this.normalizeHrefForLeadInMatch(href), text);
      });
      if (!originalTextByHref.size)
        return rewrittenHtml;
      const rewrittenDoc = new DOMParser().parseFromString(rewrittenHtml || "", "text/html");
      const root = rewrittenDoc.body.firstElementChild;
      if (!root)
        return rewrittenHtml;
      root.querySelectorAll("a[href]").forEach((anchor) => {
        const href = anchor.getAttribute("href") || "";
        const originalText = originalTextByHref.get(href) || originalTextByNormalizedHref.get(this.normalizeHrefForLeadInMatch(href));
        if (!originalText)
          return;
        const rewrittenText = (anchor.textContent || "").replace(/\s+/g, " ").trim();
        const match = rewrittenText.match(/^learn about(\s+the)?\s+(.+)$/i);
        if (!match)
          return;
        const destinationText = (match[2] || "").trim();
        if (this.normalizeLinkTextForLeadInMatch(destinationText) !== this.normalizeLinkTextForLeadInMatch(originalText))
          return;
        const paragraph = anchor.closest("p");
        if (!paragraph || anchor.parentElement !== paragraph)
          return;
        const beforeRange = rewrittenDoc.createRange();
        beforeRange.setStart(paragraph, 0);
        beforeRange.setEndBefore(anchor);
        const beforeText = beforeRange.toString().trim();
        beforeRange.detach();
        const afterRange = rewrittenDoc.createRange();
        afterRange.setStartAfter(anchor);
        afterRange.setEnd(paragraph, paragraph.childNodes.length);
        const afterText = afterRange.toString();
        afterRange.detach();
        if (afterText.replace(/[.!?\s]/g, ""))
          return;
        anchor.textContent = originalText;
        const leadIn = match[1] ? "Learn about the" : "Learn about";
        if (!beforeText) {
          paragraph.insertBefore(rewrittenDoc.createTextNode(`${leadIn} `), anchor);
          this.removeTextAfterNode(anchor);
          return;
        }
        if (!/[.!?]$/.test(beforeText))
          return;
        const linkParagraph = rewrittenDoc.createElement("p");
        linkParagraph.appendChild(rewrittenDoc.createTextNode(`${leadIn} `));
        this.removeTextAfterNode(anchor);
        linkParagraph.appendChild(anchor);
        const finalTextNode = Array.from(paragraph.childNodes).reverse().find((node) => node.nodeType === Node.TEXT_NODE);
        if (finalTextNode)
          finalTextNode.textContent = (finalTextNode.textContent || "").trimEnd();
        paragraph.insertAdjacentElement("afterend", linkParagraph);
      });
      return root.outerHTML.trim();
    } catch (e) {
      return rewrittenHtml;
    }
  }
  // The remaining helpers support the guard logic above and stay private so the
  // orchestration layer only depends on the high-level validation/repair API.
  normalizeLeadInText(value) {
    return (value || "").toLowerCase().replace(/\s+/g, " ").trim();
  }
  // Reuses paragraph validation when present, and falls back to direct alert-body
  // nodes when the model omits paragraph wrappers entirely.
  getLeadInCheckBlocks(root, doc) {
    const blocks = Array.from(root.querySelectorAll("p"));
    const fallback = doc.createElement("div");
    Array.from(root.childNodes).forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        if ((node.textContent || "").trim()) {
          fallback.appendChild(node.cloneNode(true));
        }
        return;
      }
      if (node.nodeType !== Node.ELEMENT_NODE)
        return;
      const element = node;
      const tagName = element.tagName.toLowerCase();
      if (/^h[1-6]$/.test(tagName) || tagName === "p")
        return;
      fallback.appendChild(element.cloneNode(true));
    });
    if (fallback.querySelector("a")) {
      blocks.push(fallback);
    }
    return blocks;
  }
  getInteractiveResultLeadIns() {
    return coerceInteractiveResultLeadIns(this.translate.instant("page.alerts.interactiveResultLeadIns"));
  }
  isValidStandaloneLinkLeadIn(leadInText) {
    const normalized = this.normalizeLeadInText(leadInText.replace(/[.!?]\s*$/g, ""));
    if (!normalized)
      return false;
    if (normalized === "refer to:" || normalized === "for details:" || normalized === "learn more:" || normalized === "en savoir plus :" || normalized === "consultez :" || /^learn about(?: the)?$/.test(normalized) || /^(?:consultez la page|renseignez-vous sur)$/.test(normalized) || /^(?:en savoir plus|renseignez-vous) sur(?: (?:le|la|les|l['’]))?$/.test(normalized)) {
      return true;
    }
    return normalized.startsWith("find out");
  }
  // Broader than the valid-lead-in check: used to catch malformed directional
  // sentences such as "refer to <link>" inside a substantive paragraph.
  hasDirectionalLinkLeadIn(leadInText) {
    const normalized = this.normalizeLeadInText(leadInText.replace(/[.!?]\s*$/g, ""));
    if (!normalized)
      return false;
    if (normalized === "apprenez-en" || normalized.startsWith("apprenez-en "))
      return true;
    return /\b(?:refer to|for details|learn more|en savoir plus|apprenez-en plus|consultez|renseignez-vous sur)\b/.test(normalized) || /^pour plus d['’](?:informations|information),?\s+consultez la page:?$/.test(normalized) || /^pour plus de renseignements,?\s+consultez la page:?$/.test(normalized);
  }
  getRepairedStandaloneLinkLeadIn(leadInText) {
    const normalized = this.normalizeLeadInText(leadInText.replace(/[.!?]\s*$/g, ""));
    if (/^(?:for details|for more information),?\s+(?:refer to|visit)(?:\s+(?:the|this|that))?:?$/.test(normalized)) {
      return "For details:";
    }
    if (/^refer to(?:\s+(?:the|this|that))?:?$/.test(normalized)) {
      return "Refer to:";
    }
    if (normalized === "en savoir plus" || normalized === "en savoir plus :" || /^pour plus d['’](?:informations|information),?\s+consultez la page:?$/.test(normalized) || /^pour plus de renseignements,?\s+consultez la page:?$/.test(normalized)) {
      return "En savoir plus :";
    }
    if (normalized === "apprenez-en" || normalized.startsWith("apprenez-en ")) {
      return "En savoir plus :";
    }
    if (normalized === "consultez" || normalized === "consultez :") {
      return "Consultez :";
    }
    return this.isValidStandaloneLinkLeadIn(leadInText) ? leadInText.trim() : null;
  }
  getDefaultStandaloneLinkLeadIn(contentLanguage) {
    return contentLanguage === "fr" ? "En savoir plus :" : "Refer to:";
  }
  hasStandaloneActionVerbLinkText(sentence, markerPrefix, markerSuffix) {
    const escapedPrefix = markerPrefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const escapedSuffix = markerSuffix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const linkTextPattern = new RegExp(`${escapedPrefix}([^\\]]+)${escapedSuffix}`, "g");
    const linkTexts = Array.from(sentence.matchAll(linkTextPattern)).map((match) => this.normalizeLeadInText(match[1] || "")).filter((text) => !!text);
    return linkTexts.length > 0 && linkTexts.every((text) => this.containsActionVerbLinkText(text));
  }
  containsActionVerbLinkText(linkText) {
    const normalized = this.normalizeLeadInText(linkText);
    if (!normalized || /^learn more\b/.test(normalized))
      return false;
    return /^(?:how to\s+)?(?:view|get|apply|register|sign in|sign up|log in|login|file|review|check|submit|download|pay|request|update|manage|start|use|learn|find out|create|cancel|send|confirm)\b/.test(normalized);
  }
  stripRedundantLeadInsBeforeActionLinks(alertHtml) {
    try {
      const doc = new DOMParser().parseFromString(alertHtml || "", "text/html");
      const root = doc.body.firstElementChild;
      if (!root)
        return alertHtml;
      Array.from(root.querySelectorAll("p")).forEach((paragraph) => {
        const anchors = Array.from(paragraph.querySelectorAll("a"));
        if (anchors.length !== 1)
          return;
        const anchor = anchors[0];
        const anchorText = (anchor.textContent || "").trim();
        if (!this.containsActionVerbLinkText(anchorText))
          return;
        const beforeRange = doc.createRange();
        beforeRange.setStart(paragraph, 0);
        beforeRange.setEndBefore(anchor);
        const beforeText = this.normalizeLeadInText(beforeRange.toString());
        beforeRange.detach();
        if (beforeText !== "refer to:" && beforeText !== "for details:" && beforeText !== "learn more:")
          return;
        const afterRange = doc.createRange();
        afterRange.setStartAfter(anchor);
        afterRange.setEnd(paragraph, paragraph.childNodes.length);
        const afterText = afterRange.toString();
        afterRange.detach();
        if (afterText.replace(/[.!?\s]/g, ""))
          return;
        while (paragraph.firstChild && paragraph.firstChild !== anchor) {
          paragraph.removeChild(paragraph.firstChild);
        }
        this.removeTextAfterNode(anchor);
      });
      return root.outerHTML;
    } catch (e) {
      return alertHtml;
    }
  }
  stripStandaloneLinkTerminalPunctuation(alertHtml) {
    try {
      const doc = new DOMParser().parseFromString(alertHtml || "", "text/html");
      const root = doc.body.firstElementChild;
      if (!root)
        return alertHtml;
      Array.from(root.querySelectorAll("p")).forEach((paragraph) => {
        const anchors = Array.from(paragraph.querySelectorAll("a"));
        if (anchors.length !== 1)
          return;
        const anchor = anchors[0];
        const beforeRange = doc.createRange();
        beforeRange.setStart(paragraph, 0);
        beforeRange.setEndBefore(anchor);
        const beforeText = this.normalizeLeadInText(beforeRange.toString());
        beforeRange.detach();
        const isStandaloneLink = !beforeText || this.isValidStandaloneLinkLeadIn(beforeText) || this.containsActionVerbLinkText(anchor.textContent || "");
        if (!isStandaloneLink)
          return;
        const afterRange = doc.createRange();
        afterRange.setStartAfter(anchor);
        afterRange.setEnd(paragraph, paragraph.childNodes.length);
        const afterText = afterRange.toString();
        afterRange.detach();
        if (!/^[\s.!?]+$/.test(afterText))
          return;
        this.removeTextAfterNode(anchor);
      });
      return root.outerHTML.trim();
    } catch (e) {
      return alertHtml;
    }
  }
  removeTextAfterNode(node) {
    const parent = node.parentNode;
    if (!parent)
      return;
    while (node.nextSibling) {
      parent.removeChild(node.nextSibling);
    }
  }
  stripLinkPlaceholders(value) {
    return (value || "").replace(/\[(?:\/?\s*LINK|END\s+LINK)\]/gi, "").trim();
  }
  // Converts unexpected anchors back to plain text when the original alert had no links.
  removeAnchorsPreservingText(alertHtml) {
    try {
      const doc = new DOMParser().parseFromString(alertHtml, "text/html");
      const root = doc.body.firstElementChild;
      if (!root)
        return alertHtml;
      root.querySelectorAll("a").forEach((anchor) => {
        const textNode = doc.createTextNode(anchor.textContent || "");
        anchor.replaceWith(textNode);
      });
      return root.outerHTML.trim();
    } catch (e) {
      return alertHtml;
    }
  }
  // Restores one original link when the rewrite incorrectly removed a required anchor.
  // Keep it in a standalone final paragraph so link-direction validation can pass.
  ensureAtLeastOneOriginalLink(rewrittenHtml, originalAlertHtml, contentLanguage) {
    try {
      const sourceDoc = new DOMParser().parseFromString(originalAlertHtml, "text/html");
      const sourceAnchor = sourceDoc.body.querySelector("a");
      if (!sourceAnchor)
        return rewrittenHtml;
      const rewrittenDoc = new DOMParser().parseFromString(rewrittenHtml, "text/html");
      const root = rewrittenDoc.body.firstElementChild;
      if (!root)
        return rewrittenHtml;
      if (root.querySelector("a"))
        return root.outerHTML.trim();
      const leadIn = this.getOriginalStandaloneLinkLeadIn(sourceAnchor) || this.getDefaultStandaloneLinkLeadIn(contentLanguage);
      const linkParagraph = rewrittenDoc.createElement("p");
      linkParagraph.insertAdjacentHTML("beforeend", `${leadIn} ${sourceAnchor.outerHTML}`);
      root.appendChild(linkParagraph);
      return root.outerHTML.trim();
    } catch (e) {
      return rewrittenHtml;
    }
  }
  getOriginalStandaloneLinkLeadIn(sourceAnchor) {
    const inlineParagraph = sourceAnchor.closest("p");
    if (inlineParagraph?.querySelectorAll("a").length === 1) {
      const ownerDocument = inlineParagraph.ownerDocument;
      const beforeRange = ownerDocument.createRange();
      beforeRange.setStart(inlineParagraph, 0);
      beforeRange.setEndBefore(sourceAnchor);
      const leadIn = this.cleanOriginalLeadIn(beforeRange.toString());
      beforeRange.detach();
      if (leadIn)
        return leadIn;
    }
    const linkBlock = sourceAnchor.closest("p, ul, ol");
    let previous = linkBlock?.previousElementSibling || null;
    while (previous) {
      const text = (previous.textContent || "").trim();
      if (text) {
        return this.cleanOriginalLeadIn(text);
      }
      previous = previous.previousElementSibling;
    }
    return null;
  }
  restoreInlineStandaloneLeadIn(anchor, originalLeadIn) {
    const paragraph = anchor.closest("p");
    if (paragraph?.querySelectorAll("a").length !== 1)
      return;
    const ownerDocument = paragraph.ownerDocument;
    const beforeRange = ownerDocument.createRange();
    beforeRange.setStart(paragraph, 0);
    beforeRange.setEndBefore(anchor);
    const currentLeadIn = this.cleanOriginalLeadIn(beforeRange.toString());
    beforeRange.detach();
    if (!currentLeadIn || currentLeadIn === originalLeadIn)
      return;
    while (paragraph.firstChild && paragraph.firstChild !== anchor) {
      paragraph.removeChild(paragraph.firstChild);
    }
    paragraph.insertBefore(ownerDocument.createTextNode(`${originalLeadIn} `), anchor);
  }
  restorePreviousStandaloneLeadIn(anchor, originalLeadIn) {
    const linkBlock = anchor.closest("ul, ol");
    if (!linkBlock)
      return;
    let previous = linkBlock.previousElementSibling;
    while (previous) {
      const currentLeadIn = this.cleanOriginalLeadIn(previous.textContent || "");
      if (currentLeadIn) {
        if (currentLeadIn !== originalLeadIn) {
          previous.textContent = originalLeadIn;
        }
        return;
      }
      if ((previous.textContent || "").trim())
        return;
      previous = previous.previousElementSibling;
    }
  }
  cleanOriginalLeadIn(leadInText) {
    const leadIn = leadInText.replace(/[.!?]\s*$/g, "").trim();
    return this.isValidStandaloneLinkLeadIn(leadIn) ? leadIn : null;
  }
  setUniqueLeadIn(map, key, leadIn) {
    if (!key)
      return;
    if (map.has(key) && map.get(key) !== leadIn) {
      map.delete(key);
      return;
    }
    map.set(key, leadIn);
  }
  normalizeHrefForLeadInMatch(href) {
    const value = (href || "").trim();
    if (!value)
      return "";
    try {
      const url = new URL(value, "https://www.canada.ca");
      return `${url.pathname}${url.search}${url.hash}`.toLowerCase();
    } catch (e) {
      return value.toLowerCase();
    }
  }
  normalizeLinkTextForLeadInMatch(value) {
    return (value || "").replace(/\s+/g, " ").trim().toLowerCase();
  }
  // Rebuilds a minimal alert wrapper when the model returns usable text but invalid structure.
  buildAlertWrapperFromOriginal(params) {
    try {
      const sourceDoc = new DOMParser().parseFromString(params.originalAlertHtml, "text/html");
      const sourceRoot = sourceDoc.body.firstElementChild;
      const doc = document.implementation.createHTMLDocument("");
      const wrapperTag = sourceRoot?.tagName?.toLowerCase() || "div";
      const wrapper = doc.createElement(wrapperTag);
      wrapper.setAttribute("class", sourceRoot?.getAttribute("class") || "alert alert-info");
      const headingText = (params.heading || "").trim();
      if (headingText) {
        const headingEl = doc.createElement("h3");
        headingEl.textContent = headingText;
        wrapper.appendChild(headingEl);
      }
      const bodyText = (params.text || "").trim();
      if (bodyText) {
        const bodyEl = doc.createElement("p");
        bodyEl.textContent = bodyText;
        wrapper.appendChild(bodyEl);
      }
      return wrapper.outerHTML.trim();
    } catch (e) {
      return null;
    }
  }
  static \u0275fac = function AlertRewriteGuardService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AlertRewriteGuardService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AlertRewriteGuardService, factory: _AlertRewriteGuardService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AlertRewriteGuardService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/components/compare/compare-problems/design-components/alerts/alert-rewrite-orchestrator.service.ts
var AlertRewriteOrchestratorService = class _AlertRewriteOrchestratorService {
  alertRewrite = inject(AlertRewriteService);
  alertRewriteGuard = inject(AlertRewriteGuardService);
  alertContext = inject(AlertContextService);
  htmlNormalization = inject(HtmlNormalizationService);
  openRouter = inject(OpenRouterService);
  translate = inject(TranslateService);
  formatReasonsForLog(reasons) {
    return reasons.length ? reasons.join(", ") : "none";
  }
  createTimings() {
    return {
      parseAlertsMs: 0,
      loadExamplesMs: 0,
      buildCompactContextMs: 0,
      rewritePromptMs: 0,
      rewriteAiMs: 0,
      parseAndGuardMs: 0,
      localRepairMs: 0,
      applyRewritesMs: 0,
      formatHtmlMs: 0
    };
  }
  addElapsed(timings, key, start) {
    timings[key] += performance.now() - start;
  }
  roundTimings(timings) {
    return Object.fromEntries(Object.entries(timings).map(([key, value]) => [key, Math.round(value)]));
  }
  isDebugLoggingEnabled() {
    try {
      return localStorage.getItem("pageAssistant.alertRewriteDebug") === "true";
    } catch (e) {
      return false;
    }
  }
  debugLog(message, details) {
    if (this.isDebugLoggingEnabled()) {
      console.debug(message, details);
    }
  }
  buildPlacementReviewNoticeHtml() {
    const doc = document.implementation.createHTMLDocument("");
    const notice = doc.createElement("div");
    notice.className = "alert-rewrite-placement-notice";
    notice.setAttribute("data-alert-rewrite-status", "placement-review");
    notice.setAttribute("role", "note");
    notice.style.cssText = "display: block; width: fit-content; max-width: 100%; border: 1px solid #d8d8d8; border-left: 5px solid #a94442; border-radius: 6px; box-shadow: 0 3px 10px rgba(0, 0, 0, 0.18); padding: 9px 12px; margin: 0 0 16px; background-color: #fff7f7;";
    const summary = doc.createElement("p");
    summary.className = "text-danger";
    summary.style.cssText = "font-size: 16px; font-weight: 600; line-height: 1.25; margin: 0 0 4px;";
    summary.textContent = this.translate.instant("alertRewrite.placement.summary");
    const detail = doc.createElement("p");
    detail.style.cssText = "font-size: 14px; line-height: 1.35; margin: 0;";
    detail.textContent = this.translate.instant("alertRewrite.placement.detail");
    notice.append(summary, detail);
    return notice.outerHTML;
  }
  // Runs the full alert-rewrite workflow:
  // plan each alert, generate rewrites, apply retry/repair guards, then patch the page HTML.
  generateRecommendations(params) {
    return __async(this, null, function* () {
      const start = performance.now();
      const timings = this.createTimings();
      const rewriteConfig = PagePrompts[PagePromptKey.AlertRewrite].pipeline;
      const retryInstructions = rewriteConfig.retryInstructions;
      let timingStart = performance.now();
      const alertDoc = new DOMParser().parseFromString(params.html, "text/html");
      const contentLanguage = params.contentLanguage ?? this.getContentLanguage(alertDoc);
      yield this.ensureTerminologyTranslationsLoaded(contentLanguage);
      const terminologyEntries = resolveCraTerminologyEntries(contentLanguage, (key) => String(this.translate.instant(key, void 0, contentLanguage)));
      const alertEls = getReportableAlerts(alertDoc, {
        interactiveResultLeadIns: this.getInteractiveResultLeadIns()
      });
      this.addElapsed(timings, "parseAlertsMs", timingStart);
      if (!alertEls.length) {
        throw new Error("No reportable .alert elements found in the page.");
      }
      timingStart = performance.now();
      const examples = params.includeExamples ? yield this.alertRewrite.loadExamples() : [];
      this.addElapsed(timings, "loadExamplesMs", timingStart);
      const rewrites = [];
      const fallbackNotices = [];
      timingStart = performance.now();
      const compactAlertPayloads = params.useCompactAlertsPageContext ? this.alertContext.buildCompactAlertRewritePayloads(alertDoc) : [];
      this.addElapsed(timings, "buildCompactContextMs", timingStart);
      for (let i = 0; i < alertEls.length; i += 1) {
        const alertElement = alertEls[i];
        if (!alertElement)
          continue;
        const alertIndex = i + 1;
        const relevantIssues = this.alertRewriteGuard.getIssuesForAlertIndex(params.issues, alertIndex);
        const expectedHeadingTag = this.alertRewriteGuard.getExpectedAlertHeadingTag(alertElement);
        const needsPlacementReview = relevantIssues.some((issue) => (issue.category || "").trim().toLowerCase() === "wrong placement");
        const mayChangeAlertType = relevantIssues.some((issue) => /^(?:wrong|incorrect) (?:alert )?type$/.test((issue.category || "").trim().toLowerCase()));
        if (!params.includeExamples && !relevantIssues.length) {
          console.info("Alert rewrite skipped for alert without selected issues", {
            alertIndex
          });
          continue;
        }
        const alertHtml = alertElement.outerHTML;
        const originalHeading = this.alertRewriteGuard.getAlertHeadingForRewrite(alertElement);
        const alertText = this.alertRewriteGuard.getAlertTextForRewrite(alertElement);
        if (!alertText)
          continue;
        const compactAlertPayload = params.useCompactAlertsPageContext ? compactAlertPayloads[i] : void 0;
        const initialPlan = this.alertRewrite.buildHeuristicPlan({
          alertHtml,
          alertText,
          alertType: this.alertRewrite.inferAlertType(alertHtml),
          issues: relevantIssues
        });
        const matchedTerminology = getMatchedCraTerminology(alertHtml, terminologyEntries);
        const terminologyRules = matchedTerminology.length ? [
          this.buildTerminologyInstruction(CraTerminologyInstructions.preserveAtomic, matchedTerminology),
          ...Array.from(new Set(matchedTerminology.flatMap((entry) => entry.additionalInstructions ?? [])))
        ] : [];
        const selectedExamples = params.includeExamples ? this.alertRewrite.selectExamples(initialPlan, examples, 2, {
          originalHeading,
          originalAlertText: alertText
        }) : [];
        let rewriteResult = null;
        let rewriteModelName = "unknown";
        let copyGuardTriggered = false;
        let blockedExampleId = null;
        let lastRepairCandidate = null;
        let softRejectedResult = null;
        let softRejectedReasons = [];
        let lastRetryReasons = [];
        let rewriteResultSource = "model";
        const originalHasAnchor = /<a\b/i.test(alertHtml);
        const allowLinkRemoval = this.alertRewriteGuard.shouldAllowAlertLinkRemoval(relevantIssues, initialPlan);
        let retryInstructionsForAttempt = [];
        for (let attempt = 0; attempt < 2; attempt += 1) {
          timingStart = performance.now();
          const alertRewriteMessages = yield this.alertRewrite.buildAlertRewriteMessages({
            originalHeading,
            originalAlertText: alertText,
            originalAlertHtml: alertHtml,
            compactAlertPayload,
            plan: initialPlan,
            issues: relevantIssues,
            examples: selectedExamples,
            terminologyRules,
            retryInstructions: retryInstructionsForAttempt
          });
          this.addElapsed(timings, "rewritePromptMs", timingStart);
          timingStart = performance.now();
          const rewriteResponse = yield this.openRouter.sendMessages(alertRewriteMessages, params.preferredModel, attempt > 0 ? 0.2 : 0);
          const rewriteResponseText = rewriteResponse.choices?.[0]?.message?.content ?? "";
          const rewriteAiElapsedMs = performance.now() - timingStart;
          timings.rewriteAiMs += rewriteAiElapsedMs;
          rewriteModelName = rewriteResponse.model ?? params.preferredModel ?? "unknown";
          this.debugLog("Alert rewrite AI call timing", {
            alertIndex,
            attempt: attempt + 1,
            requestedModel: params.preferredModel,
            usedModel: rewriteModelName,
            elapsedMs: Math.round(rewriteAiElapsedMs),
            responseCharacters: rewriteResponseText.length
          });
          timingStart = performance.now();
          let parsedResult = this.alertRewrite.parseAlertRewriteResponse(rewriteResponseText, initialPlan, selectedExamples);
          this.debugLog("Alert rewrite parsed model output", {
            alertIndex,
            attempt: attempt + 1,
            rewrittenAlertHtml: parsedResult?.rewrittenAlertHtml,
            rewrittenAlert: parsedResult?.rewrittenAlert
          });
          if (!parsedResult?.rewrittenAlertHtml) {
            const repairCandidate = this.alertRewrite.parseAlertRewriteRepairCandidate(rewriteResponseText, selectedExamples);
            if (repairCandidate) {
              lastRepairCandidate = repairCandidate;
            }
            console.warn(`Alert rewrite retry triggered for alert ${alertIndex}, attempt ${attempt + 1}: ${this.formatReasonsForLog(["invalidWrapperHtml"])}`, {
              alertIndex,
              attempt: attempt + 1,
              reasons: ["invalidWrapperHtml"],
              reasonsText: "invalidWrapperHtml",
              willRetryWithNewModelCall: true
            });
            lastRetryReasons = ["invalidWrapperHtml"];
            retryInstructionsForAttempt = [retryInstructions.invalidWrapperHtml];
            this.addElapsed(timings, "parseAndGuardMs", timingStart);
            continue;
          }
          const normalizedLearnAboutHtml = this.alertRewriteGuard.moveAddedLearnAboutLeadInOutsideLink(parsedResult.rewrittenAlertHtml, alertHtml);
          const preservedLeadInHtml = this.alertRewriteGuard.preserveOriginalStandaloneLinkLeadIns(normalizedLearnAboutHtml, alertHtml);
          const normalizedHeadingHtml = this.alertRewriteGuard.ensureAlertHeadingHierarchy(preservedLeadInHtml, expectedHeadingTag, parsedResult.rewrittenHeading || originalHeading);
          const deterministicAdjustmentApplied = normalizedHeadingHtml !== parsedResult.rewrittenAlertHtml;
          if (deterministicAdjustmentApplied) {
            const leadInPreservedResult = this.alertRewrite.parseAlertRewriteResponse(JSON.stringify(__spreadProps(__spreadValues({}, parsedResult), {
              rewrittenAlertHtml: normalizedHeadingHtml
            })), initialPlan, selectedExamples);
            if (leadInPreservedResult?.rewrittenAlertHtml) {
              parsedResult = leadInPreservedResult;
            }
          }
          lastRepairCandidate = parsedResult;
          const retryReasons = [];
          const retryInstructionsForResult = [];
          const addRetryInstruction = (reason, instruction) => {
            retryReasons.push(reason);
            retryInstructionsForResult.push(instruction);
          };
          if (!this.alertRewriteGuard.hasSemanticHeading(parsedResult.rewrittenAlertHtml)) {
            addRetryInstruction("mustHaveHeading", retryInstructions.mustHaveHeading);
          } else if (!this.alertRewriteGuard.hasAlertHeadingHierarchy(parsedResult.rewrittenAlertHtml, expectedHeadingTag)) {
            addRetryInstruction("mustRespectPageHeadingHierarchy", `The page hierarchy requires a semantic <${expectedHeadingTag}> alert heading. Use an actual <${expectedHeadingTag}> element. Preserve existing classes when the semantic heading level remains unchanged; when correcting the semantic level, you may remove the existing styling class.`);
          }
          const rewrittenHasAnchor = /<a\b/i.test(parsedResult.rewrittenAlertHtml);
          if (!originalHasAnchor && rewrittenHasAnchor) {
            addRetryInstruction("noLinksAllowed", retryInstructions.noLinksAllowed);
          }
          if (originalHasAnchor && !rewrittenHasAnchor) {
            addRetryInstruction("mustKeepLink", retryInstructions.mustKeepLink);
          } else if (originalHasAnchor && !allowLinkRemoval && this.alertRewriteGuard.getMissingOriginalLinkHrefs(alertHtml, parsedResult.rewrittenAlertHtml).length) {
            addRetryInstruction("mustKeepAllLinks", retryInstructions.mustKeepAllLinks);
          }
          const terminologyViolations = findCraTerminologyViolations(alertHtml, parsedResult.rewrittenAlertHtml, terminologyEntries);
          const introducedTerms = terminologyViolations.filter((violation) => violation.type === "introduced").map((violation) => violation.entry);
          const shortenedTerms = terminologyViolations.filter((violation) => violation.type === "shortened").map((violation) => violation.entry);
          if (introducedTerms.length) {
            addRetryInstruction("protectedTerminologyIntroduced", this.buildTerminologyInstruction(CraTerminologyInstructions.retrySourceOnly, introducedTerms));
          }
          if (shortenedTerms.length) {
            addRetryInstruction("protectedTerminologyShortened", this.buildTerminologyInstruction(CraTerminologyInstructions.retryAtomic, shortenedTerms));
          }
          const linkLeadInIssue = originalHasAnchor && rewrittenHasAnchor ? this.alertRewriteGuard.getFullSentenceLinkLeadInIssue(parsedResult.rewrittenAlertHtml) : null;
          if (linkLeadInIssue) {
            addRetryInstruction(linkLeadInIssue, retryInstructions.fullSentenceLinksNeedLeadIn.join(" "));
          }
          const copyCheck = this.alertRewrite.detectExampleCopy({
            result: parsedResult,
            selectedExamples,
            originalHeading,
            originalAlertText: alertText
          });
          if (copyCheck.isCopy) {
            copyGuardTriggered = true;
            blockedExampleId = copyCheck.exampleId || null;
            addRetryInstruction("avoidExampleCopy", retryInstructions.avoidExampleCopy);
            console.warn("Alert rewrite copy guard triggered", {
              alertIndex,
              attempt: attempt + 1,
              reason: copyCheck.reason,
              exampleId: copyCheck.exampleId,
              similarity: copyCheck.similarity
            });
          }
          const hasOnlyLocallyRepairableLinkLeadInIssue = retryReasons.length === 1 && (retryReasons[0] === "linkLeadInNotStandalone" || retryReasons[0] === "fullSentenceLinksNeedLeadIn");
          if (!params.forceLocalRepairForTesting && hasOnlyLocallyRepairableLinkLeadInIssue) {
            const repairedHtml = this.alertRewriteGuard.repairEmbeddedStandaloneLeadInParagraphs(parsedResult.rewrittenAlertHtml, contentLanguage);
            if (repairedHtml !== parsedResult.rewrittenAlertHtml) {
              const repairedResult = this.alertRewrite.parseAlertRewriteResponse(JSON.stringify(__spreadProps(__spreadValues({}, parsedResult), {
                rewrittenAlertHtml: repairedHtml
              })), initialPlan, selectedExamples);
              if (repairedResult?.rewrittenAlertHtml && !this.alertRewriteGuard.getFullSentenceLinkLeadInIssue(repairedResult.rewrittenAlertHtml) && !this.alertRewrite.detectExampleCopy({
                result: repairedResult,
                selectedExamples,
                originalHeading,
                originalAlertText: alertText
              }).isCopy) {
                rewriteResult = repairedResult;
                rewriteResultSource = "local-repair";
                lastRepairCandidate = repairedResult;
                this.addElapsed(timings, "parseAndGuardMs", timingStart);
                break;
              }
            }
          }
          if (retryReasons.length) {
            const hardRetryReasons = retryReasons.filter((reason) => reason !== "mustHaveHeading");
            if (!hardRetryReasons.length) {
              softRejectedResult = parsedResult;
              softRejectedReasons = [...retryReasons];
            }
            console.warn(`Alert rewrite retry triggered for alert ${alertIndex}, attempt ${attempt + 1}: ${this.formatReasonsForLog(retryReasons)}`, {
              alertIndex,
              attempt: attempt + 1,
              reasons: retryReasons,
              reasonsText: retryReasons.join(", "),
              willRetryWithNewModelCall: true
            });
            lastRetryReasons = [...retryReasons];
            retryInstructionsForAttempt = Array.from(new Set(retryInstructionsForResult));
            this.addElapsed(timings, "parseAndGuardMs", timingStart);
            continue;
          }
          if (!copyCheck.isCopy) {
            if (params.forceLocalRepairForTesting) {
              console.warn("Forcing local repair for testing", { alertIndex });
              this.addElapsed(timings, "parseAndGuardMs", timingStart);
              break;
            }
            rewriteResult = parsedResult;
            rewriteResultSource = deterministicAdjustmentApplied ? "local-repair" : "model";
            this.addElapsed(timings, "parseAndGuardMs", timingStart);
            break;
          }
          this.addElapsed(timings, "parseAndGuardMs", timingStart);
        }
        if (!rewriteResult && lastRepairCandidate) {
          timingStart = performance.now();
          console.warn(`Alert rewrite attempting local repair for alert ${alertIndex}: ${this.formatReasonsForLog(lastRetryReasons)}`, {
            alertIndex,
            hadModelOutput: true,
            lastRetryReasons,
            lastRetryReasonsText: lastRetryReasons.join(", "),
            willRetryWithNewModelCall: false
          });
          rewriteResult = this.alertRewriteGuard.tryLocalAlertRewriteRepair({
            result: lastRepairCandidate,
            originalAlertHtml: alertHtml,
            originalHeading,
            originalAlertText: alertText,
            plan: initialPlan,
            selectedExamples,
            allowLinkRemoval,
            contentLanguage,
            expectedHeadingTag
          });
          if (rewriteResult) {
            rewriteResultSource = "local-repair";
          }
          this.addElapsed(timings, "localRepairMs", timingStart);
        }
        if (!rewriteResult && softRejectedResult) {
          console.warn(`Alert rewrite using soft-failure candidate for alert ${alertIndex}: ${this.formatReasonsForLog(softRejectedReasons)}`, {
            alertIndex,
            softRejectedReasons,
            softRejectedReasonsText: softRejectedReasons.join(", "),
            willRetryWithNewModelCall: false
          });
          rewriteResult = softRejectedResult;
          rewriteResultSource = "soft-failure-candidate";
          lastRetryReasons = [...softRejectedReasons];
        }
        if (!rewriteResult) {
          console.warn(`Alert rewrite falling back to passthrough result for alert ${alertIndex}: ${this.formatReasonsForLog(lastRetryReasons)}`, {
            alertIndex,
            lastRetryReasons,
            lastRetryReasonsText: lastRetryReasons.join(", "),
            willRetryWithNewModelCall: false
          });
          rewriteResult = this.alertRewrite.buildPassthroughResult({
            alertHtml,
            originalHeading,
            originalAlertText: alertText
          });
          rewriteResultSource = "passthrough";
          fallbackNotices.push({
            alertIndex,
            reasons: [...lastRetryReasons]
          });
        }
        const finalTerminologyViolations = findCraTerminologyViolations(alertHtml, rewriteResult.rewrittenAlertHtml, terminologyEntries);
        if (finalTerminologyViolations.length) {
          const terminologyReasons = Array.from(new Set(finalTerminologyViolations.map((violation) => `protectedTerminology${violation.type === "introduced" ? "Introduced" : "Shortened"}`)));
          console.warn(`Alert rewrite falling back because protected terminology could not be safely validated for alert ${alertIndex}`, {
            alertIndex,
            reasons: terminologyReasons,
            terms: finalTerminologyViolations.map((violation) => violation.entry.term)
          });
          rewriteResult = this.alertRewrite.buildPassthroughResult({
            alertHtml,
            originalHeading,
            originalAlertText: alertText
          });
          rewriteResultSource = "passthrough";
          fallbackNotices.push({
            alertIndex,
            reasons: terminologyReasons
          });
        }
        rewriteResult.rewrittenAlertHtml = this.alertRewriteGuard.ensureSemanticHeading(rewriteResult.rewrittenAlertHtml, rewriteResult.rewrittenHeading);
        rewriteResult.rewrittenAlertHtml = this.alertRewriteGuard.removeRedundantLeadInsBeforeActionLinks(rewriteResult.rewrittenAlertHtml);
        rewriteResult.rewrittenAlertHtml = this.alertRewriteGuard.preserveOriginalStandaloneLinkLeadIns(rewriteResult.rewrittenAlertHtml, alertHtml);
        rewriteResult.rewrittenAlertHtml = this.alertRewriteGuard.removeStandaloneLinkTerminalPunctuation(rewriteResult.rewrittenAlertHtml);
        if (!mayChangeAlertType) {
          rewriteResult.rewrittenAlertHtml = this.alertRewriteGuard.preserveOriginalAlertType(rewriteResult.rewrittenAlertHtml, alertHtml);
        }
        if (needsPlacementReview) {
          rewriteResult.rewrittenAlertHtml = `${this.buildPlacementReviewNoticeHtml()}
${rewriteResult.rewrittenAlertHtml}`;
        }
        rewrites.push({
          alert_index: alertIndex,
          rewritten_alert_html: rewriteResult.rewrittenAlertHtml
        });
        const compactExampleDetails = (examples2) => examples2.map((example) => ({
          id: example.id,
          criteria: example.criteria,
          tags: example.tags,
          egHeading: example.egHeading || ""
        }));
        const examplesUsedDetails = compactExampleDetails(rewriteResult.exampleIdsUsed.map((id) => selectedExamples.find((example) => example.id === id)).filter((example) => !!example));
        const suppliedExampleIds = selectedExamples.map((example) => example.id);
        console.info("Alert rewrite terminology", {
          alertIndex,
          contentLanguage,
          matchedTerminology: matchedTerminology.map((entry) => entry.term),
          violations: finalTerminologyViolations.map((violation) => ({
            type: violation.type,
            term: violation.entry.term
          }))
        });
        console.info("Alert rewrite examples", {
          alertIndex,
          originalAlertType: initialPlan.alertType,
          finalAlertType: this.alertRewrite.inferAlertType(rewriteResult.rewrittenAlertHtml),
          mayChangeAlertType,
          selectedIssueCategories: relevantIssues.map((issue) => issue.category || "").filter((category) => !!category),
          suppliedExampleIds,
          exampleIdsUsed: rewriteResult.exampleIdsUsed
        });
        this.debugLog("Alert rewrite examples used", {
          alertIndex,
          suppliedExampleIds,
          suppliedExamples: compactExampleDetails(selectedExamples),
          usedExamples: examplesUsedDetails,
          suppliedCount: selectedExamples.length,
          usedCount: rewriteResult.exampleIdsUsed.length,
          exampleIdsUsed: rewriteResult.exampleIdsUsed
        });
        this.debugLog("Alert rewrite iteration", {
          alertIndex,
          resultSource: rewriteResultSource,
          plan: initialPlan,
          selectedExampleIds: selectedExamples.map((example) => example.id),
          originalHeading,
          finalHeading: rewriteResult.rewrittenHeading,
          finalRewrite: rewriteResult.rewrittenAlert,
          finalRewriteHtml: rewriteResult.rewrittenAlertHtml,
          appliedDirectives: rewriteResult.appliedDirectives,
          exampleIdsUsed: rewriteResult.exampleIdsUsed,
          planModel: "heuristic",
          rewriteModel: rewriteModelName,
          copyGuardTriggered,
          blockedExampleId,
          lastRetryReasons,
          humanRating: null
        });
      }
      timingStart = performance.now();
      const finalHtml = this.alertRewriteGuard.applyAlertHtmlRewrites(params.html, rewrites);
      this.addElapsed(timings, "applyRewritesMs", timingStart);
      if (!finalHtml) {
        console.info("Alert rewrite skipped because no alerts had selected issues.");
        timingStart = performance.now();
        const formattedHtml2 = yield this.htmlNormalization.formatHtml(params.html);
        this.addElapsed(timings, "formatHtmlMs", timingStart);
        console.info("Alert rewrite timing", {
          requestedModel: params.preferredModel,
          rewrites: 0,
          totalMs: Math.round(performance.now() - start),
          timings: this.roundTimings(timings)
        });
        return {
          formattedHtml: formattedHtml2,
          fallbackNotices
        };
      }
      timingStart = performance.now();
      const formattedHtml = yield this.htmlNormalization.formatHtml(finalHtml);
      this.addElapsed(timings, "formatHtmlMs", timingStart);
      console.info("Alert rewrite timing", {
        requestedModel: params.preferredModel,
        rewrites: rewrites.length,
        totalMs: Math.round(performance.now() - start),
        timings: this.roundTimings(timings)
      });
      return { formattedHtml, fallbackNotices };
    });
  }
  getInteractiveResultLeadIns() {
    return coerceInteractiveResultLeadIns(this.translate.instant("problems.alerts.interactiveResultLeadIns"));
  }
  getContentLanguage(doc) {
    const documentLanguage = (doc.documentElement.getAttribute("lang") || "").trim().toLowerCase();
    if (documentLanguage.startsWith("fr"))
      return "fr";
    if (documentLanguage.startsWith("en"))
      return "en";
    return this.translate.currentLang()?.startsWith("fr") ? "fr" : "en";
  }
  ensureTerminologyTranslationsLoaded(language) {
    return __async(this, null, function* () {
      const probeKey = CraTerminologyEntries.find((entry) => entry.language === language)?.termKey;
      if (!probeKey)
        return;
      const translations = this.translate.getTranslations(language);
      if (translations && Object.prototype.hasOwnProperty.call(translations, probeKey))
        return;
      yield firstValueFrom(this.translate.reloadLang(language));
    });
  }
  buildTerminologyInstruction(template, entries) {
    const terms = Array.from(new Set(entries.map((entry) => `"${entry.term}"`))).join("; ");
    return template.replace("{{terms}}", terms).trim();
  }
  static \u0275fac = function AlertRewriteOrchestratorService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AlertRewriteOrchestratorService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AlertRewriteOrchestratorService, factory: _AlertRewriteOrchestratorService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AlertRewriteOrchestratorService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/common/prompts/examples-doormat-rewrite.ts
var DoormatRewriteExampleAsset = {
  version: "2026-09-29",
  sourceDocument: "Doormat examples - rewrites - Sept 24.docx",
  scope: "Complete bilingual editorial reference sets. Runtime selects issue-matched items and necessary context only. Before text is authentic, not deliberately bad. Preference changes are not mandatory corrections. Link names apply to both versions; only description revisions were supplied. Count annotations are excluded.",
  examples: [
    {
      id: "gst-hst-businesses",
      pageTopic: "GST/HST for businesses",
      sets: {
        en: {
          items: [
            {
              position: 1,
              linkText: "Who needs to register for GST/HST",
              before: "Find out if you have to register and start charging the GST/HST",
              after: "Find out if you need to register for a GST/HST account and start charging the tax",
              issueTags: [],
              changeType: "preference",
              reason: "Clarifies the object of registration. Optional when the existing description is already adequate."
            },
            {
              position: 2,
              linkText: "Get a GST/HST number and manage your account",
              before: "Register for a GST/HST account or change or close your account",
              after: "Register for a GST/HST account, manage or close your account",
              issueTags: [],
              changeType: "preference",
              reason: "Groups account actions compactly. Do not rewrite adequate wording solely to imitate this phrasing."
            },
            {
              position: 3,
              linkText: "Charge and collect the GST/HST",
              before: "Determine the rate to charge, manage receipts, and what to do with tax you collect",
              after: "Determine the rate to charge, manage receipts, what to do with tax you collect",
              issueTags: [],
              changeType: "preference",
              reason: "A separator preference, not a universal rule to remove conjunctions from natural task phrases."
            },
            {
              position: 4,
              linkText: "Calculate and prepare to report the GST/HST",
              before: "How to calculate net tax, determine input tax credits and prepare a return",
              after: "How to calculate net tax, determine input tax credits, prepare a GST/HST return",
              issueTags: [],
              changeType: "preference",
              reason: "Specifies the return type while retaining how-to framing. Do not add repeated tax names just to imitate this example."
            },
            {
              position: 5,
              linkText: "File your GST/HST return",
              before: "When and how to file a return for each period, confirm and make changes after you file",
              after: "When and how to file a return for each period, how to confirm or make changes to your return",
              issueTags: [],
              changeType: "preference",
              reason: "Makes the object of confirmation and changes explicit. Keep existing wording when it already conveys this clearly."
            },
            {
              position: 6,
              linkText: "Remit (pay) the GST/HST you collected",
              before: "When and how to remit (pay) the tax, including by instalments",
              after: "When and how to remit (pay) the tax, including by instalments, how we charge interest",
              issueTags: ["description-missing-needed-information"],
              changeType: "content-selection",
              reason: "Interest is supported by the destination. Add it only for a relevant content gap; secondary details do not justify exceeding the length target.",
              destinationEvidence: {
                summary: "The destination explains payment methods, deadlines, instalments and interest on late or insufficient payments.",
                urls: ["https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/remit-pay-gst-hst-collected.html"],
                verifiedOn: "2026-09-29"
              }
            },
            {
              position: 7,
              linkText: "Claim a GST/HST rebate",
              before: "Claim a rebate of the GST/HST (or QST) you paid in certain situations",
              after: "Review situations where you may claim a rebate for the GST/HST or QST you paid",
              issueTags: ["description-lacks-clarity", "generated-placeholder-description", "missing-description"],
              changeType: "clarity",
              reason: "Describe choosing a relevant rebate situation rather than implying submission on this page. Follow destination evidence, not the example topic.",
              contextPositions: [8],
              destinationEvidence: {
                summary: "The destination lists rebate situations with links to specific guidance and forms; users choose a rebate to check whether it applies.",
                urls: ["https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/gst-hst-rebates.html"],
                verifiedOn: "2026-09-29"
              }
            },
            {
              position: 8,
              linkText: "Confirm a GST/HST number",
              before: "Find out if a business is registered to charge the GST/HST",
              after: "Find out if a business is registered to charge the GST/HST",
              issueTags: [],
              changeType: "unchanged",
              reason: "No change: the existing description already explains the destination. Preserve adequate text when neighbouring doormats change."
            }
          ]
        },
        fr: {
          items: [
            {
              position: 1,
              linkText: "Qui doit s\u2019inscrire \xE0 la TPS/TVH",
              before: "D\xE9terminez si vous devez vous inscrire et commencer \xE0 facturer la TPS/TVH",
              after: "D\xE9terminez si vous devez vous inscrire \xE0 la TPS/TVH et commencer \xE0 facturer la taxe",
              issueTags: [],
              changeType: "preference",
              reason: "Pr\xE9ciser l'objet de l'inscription. Facultatif si la description existante est d\xE9j\xE0 suffisante."
            },
            {
              position: 2,
              linkText: "Obtenir un num\xE9ro de TPS/TVH et g\xE9rer votre compte",
              before: "Inscrivez-vous \xE0 un compte de TPS/TVH ou modifiez ou fermez votre compt",
              after: "Inscrivez-vous \xE0 un compte de TPS/TVH, g\xE9rez ou fermez votre compte",
              issueTags: [],
              changeType: "preference",
              reason: "Regrouper les actions du compte. Ne pas r\xE9\xE9crire un texte ad\xE9quat uniquement pour imiter cette formulation."
            },
            {
              position: 3,
              linkText: "Facturer et percevoir la TPS/TVH",
              before: "D\xE9terminez le taux \xE0 appliquer, g\xE9rez les re\xE7us, et quoi faire avec les taxes que vous percevez",
              after: "D\xE9terminez le taux \xE0 appliquer, g\xE9rez les re\xE7us, quoi faire avec la taxe que vous percevez",
              issueTags: [],
              changeType: "preference",
              reason: "Une pr\xE9f\xE9rence de s\xE9paration, pas une r\xE8gle g\xE9n\xE9rale supprimant les conjonctions dans les formulations naturelles."
            },
            {
              position: 4,
              linkText: "Calculer et se pr\xE9parer \xE0 d\xE9clarer la TPS/TVH",
              before: "Comment calculer la taxe nette, d\xE9terminer les cr\xE9dits de taxe sur les intrants et produire une d\xE9claration",
              after: "Comment calculer la taxe nette, d\xE9terminer les cr\xE9dits de taxe sur les intrants, pr\xE9parer une d\xE9claration de TPS/TVH",
              issueTags: [],
              changeType: "preference",
              reason: "Pr\xE9ciser le type de d\xE9claration en conservant la formulation explicative. Ne pas r\xE9p\xE9ter la taxe uniquement pour imiter cet exemple."
            },
            {
              position: 5,
              linkText: "Produire votre d\xE9claration de TPS/TVH",
              before: "Quand et comment produire une d\xE9claration pour chaque p\xE9riode, confirmer et apporter des changements apr\xE8s la production",
              after: "Quand et comment produire une d\xE9claration pour chaque p\xE9riode, comment confirmer et modifier votre d\xE9claration",
              issueTags: [],
              changeType: "preference",
              reason: "Pr\xE9ciser ce qui est confirm\xE9 ou modifi\xE9. Conserver le texte existant s'il l'exprime d\xE9j\xE0 clairement."
            },
            {
              position: 6,
              linkText: "Verser (payer) la TPS/TVH que vous avez per\xE7ue",
              before: "Quand et comment verser (payer) la taxe, y compris par acomptes provisionnels",
              after: "Quand et comment verser (payer) la taxe, y compris par acomptes provisionnels, comment nous appliquons les int\xE9r\xEAts",
              issueTags: ["description-missing-needed-information"],
              changeType: "content-selection",
              reason: "Les int\xE9r\xEAts sont appuy\xE9s par la destination. Les ajouter seulement pour un manque pertinent; les d\xE9tails secondaires ne justifient pas de d\xE9passer la longueur cible.",
              destinationEvidence: {
                summary: "La destination explique les modes de paiement, les \xE9ch\xE9ances, les acomptes et les int\xE9r\xEAts sur les paiements en retard ou insuffisants.",
                urls: ["https://www.canada.ca/fr/agence-revenu/services/impot/entreprises/sujets/tps-tvh-entreprises/verser-payer-tps-tvh-percue.html"],
                verifiedOn: "2026-09-29"
              }
            },
            {
              position: 7,
              linkText: "Demander un remboursement de la TPS/TVH",
              before: "Demandez un remboursement de la TPS/TVH (ou TVQ) que vous avez pay\xE9e dans certaines situations",
              after: "V\xE9rifiez dans quelles situations vous pourriez demander un remboursement de la TPS/TVH (ou TVQ) que vous avez pay\xE9e",
              issueTags: ["description-lacks-clarity", "generated-placeholder-description", "missing-description"],
              changeType: "clarity",
              reason: "Pr\xE9senter le choix d'une situation de remboursement plut\xF4t que laisser croire \xE0 une soumission sur cette page. Suivre les preuves de la destination.",
              contextPositions: [8],
              destinationEvidence: {
                summary: "La destination propose des situations de remboursement avec des liens vers les renseignements et formulaires; les utilisateurs choisissent la situation pertinente.",
                urls: ["https://www.canada.ca/fr/agence-revenu/services/impot/entreprises/sujets/tps-tvh-entreprises/remboursements-tps-tvh.html"],
                verifiedOn: "2026-09-29"
              }
            },
            {
              position: 8,
              linkText: "Confirmer un num\xE9ro de compte de TPS/TVH",
              before: "D\xE9terminez si une entreprise qui vous demande de payer la TPS/TVH est inscrite",
              after: "D\xE9terminez si une entreprise qui vous demande de payer la TPS/TVH est inscrite au registre",
              issueTags: [],
              changeType: "preference",
              reason: "La mention du registre est une pr\xE9cision facultative; elle n'oblige pas \xE0 modifier une description d\xE9j\xE0 claire."
            }
          ]
        }
      }
    },
    {
      id: "savings-and-pension-plans",
      pageTopic: "Savings and pension plans",
      sets: {
        en: {
          items: [
            {
              position: 1,
              linkText: "Registered retirement savings plan (RRSP)",
              before: "Set up a registered retirement savings plan, and make a contribution.",
              after: "How to set up an RRSP, make contributions and withdrawals, find out about related plans",
              issueTags: ["description-repeats-link-text", "description-missing-needed-information"],
              changeType: "content-selection",
              reason: "Use the acronym after the link names the plan. Describe guidance and add only destination-supported topics; do not list every related plan.",
              destinationEvidence: {
                summary: "The destination covers RRSP setup and contributions, withdrawals for home buying and education, and related retirement plans.",
                urls: ["https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans.html"],
                verifiedOn: "2026-09-29"
              }
            },
            {
              position: 2,
              linkText: "Tax-free savings accounts (TFSA)",
              before: "How to open a TFSA, calculate your contribution room, and make withdrawals",
              after: "How to open a TFSA, calculate your contribution room, make withdrawals and transfers",
              issueTags: ["description-missing-needed-information"],
              changeType: "content-selection",
              reason: "Keep explanatory wording. Add transfers only for a relevant content gap; the original is not automatically incorrect.",
              destinationEvidence: {
                summary: "The destination covers opening, contribution room, withdrawals and transfers between TFSAs or institutions.",
                urls: ["https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account.html"],
                verifiedOn: "2026-09-29"
              }
            },
            {
              position: 3,
              linkText: "Registered education savings plan (RESP)",
              before: "Learn how registered education savings plans work, who can apply and receive payments, and the rules on contributions.",
              after: "How RESPs work, who can apply, how to contribute, rules for payments and transfers",
              issueTags: ["description-repeats-link-text", "duplicate-or-near-duplicate-description"],
              changeType: "clarity",
              reason: "Reduce repetition while retaining how/who framing. Compare the neighbouring disability plan to keep each description specific.",
              contextPositions: [4],
              destinationEvidence: {
                summary: "The destination covers subscribers, contributions and payments, and links to transfers and rollovers.",
                urls: ["https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-education-savings-plans-resps.html"],
                verifiedOn: "2026-09-29"
              }
            },
            {
              position: 4,
              linkText: "Registered disability savings plan",
              before: "Learn how registered disability savings plans work, who can apply and receive payments, and the rules on contributions.",
              after: "How the plans work, who can be a holder, who can receive payments, what the contribution rules are",
              issueTags: ["description-lacks-clarity", "duplicate-or-near-duplicate-description", "description-repeats-link-text"],
              changeType: "clarity",
              reason: "Distinguish holders from payment recipients. Keep explanatory framing and compare the neighbouring education plan.",
              contextPositions: [3],
              destinationEvidence: {
                summary: "The destination distinguishes opening a plan and being its holder from beneficiary eligibility, contributions and payment rules.",
                urls: ["https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp.html"],
                verifiedOn: "2026-09-29"
              }
            },
            {
              position: 5,
              linkText: "Pooled registered pension plan",
              before: "Join a pooled registered pension plan, and get information about contributions, transfers, and withdrawals.",
              after: "How to join a pooled registered pension plan, make contributions, transfers, withdrawals",
              issueTags: [],
              changeType: "preference",
              reason: "An editorial choice of explanatory framing, not a requirement to start every product description with How to."
            },
            {
              position: 6,
              linkText: "Savings and pension plan administration",
              before: "Annual limits, administrative procedures for registered plans, and links to bulletins, newsletters, and manuals.",
              after: "Annual limits, administrative procedures for registered plans, links to guides, forms, publications",
              issueTags: ["description-missing-needed-information"],
              changeType: "content-selection",
              reason: "Use the resource types actually offered by the destination, only when this resolves the selected content gap.",
              destinationEvidence: {
                summary: "The destination covers annual limits and administration, with links to registered-plan forms, guides and publications.",
                urls: ["https://www.canada.ca/en/services/taxes/savings-and-pension-plans/savings-and-pension-plan-administration.html"],
                verifiedOn: "2026-09-29"
              }
            },
            {
              position: 7,
              linkText: "First home savings account (FHSA)",
              before: "Who can open a first home savings account, annual and lifetime limits, and the rules on contributions, transfers, and withdrawals.",
              after: "Who can open a FHSA, annual and lifetime limits, the rules on contributions, transfers, withdrawals",
              issueTags: ["description-too-long", "description-repeats-link-text"],
              changeType: "compression",
              reason: "Replace the repeated full account name with its acronym while preserving who can open it, limits and rules. Preserve essential meaning."
            }
          ]
        },
        fr: {
          items: [
            {
              position: 1,
              linkText: "R\xE9gimes enregistr\xE9s d'\xE9pargne-retraite (REER)",
              before: "\xC9tablissez un r\xE9gime enregistr\xE9 d'\xE9pargne-retraite et versez des cotisations.",
              after: "Comment souscrire un REER, verser des cotisations et en retirer, en apprendre plus sur les r\xE9gimes connexes",
              issueTags: ["description-repeats-link-text", "description-missing-needed-information"],
              changeType: "content-selection",
              reason: "Employer le sigle apr\xE8s le nom dans le lien. Pr\xE9senter les conseils et seulement les sujets appuy\xE9s par la destination.",
              destinationEvidence: {
                summary: "La destination couvre la souscription et les cotisations aux REER, les retraits pour une habitation ou des \xE9tudes et les r\xE9gimes connexes.",
                urls: ["https://www.canada.ca/fr/agence-revenu/services/impot/particuliers/sujets/reer-regimes-connexes.html"],
                verifiedOn: "2026-09-29"
              }
            },
            {
              position: 2,
              linkText: "Comptes d'\xE9pargne libre d'imp\xF4t (CELI)",
              before: "Comment ouvrir un CELI, calculer vos droits de cotisation et effectuer des retraits.",
              after: "Comment ouvrir un CELI, calculer vos droits de cotisation, effectuer des retraits et des transferts",
              issueTags: ["description-missing-needed-information"],
              changeType: "content-selection",
              reason: "Conserver la formulation explicative. Ajouter les transferts seulement pour un manque pertinent; la version originale n'est pas n\xE9cessairement incorrecte.",
              destinationEvidence: {
                summary: "La destination couvre l'ouverture, les droits de cotisation, les retraits et les transferts entre CELI ou institutions.",
                urls: ["https://www.canada.ca/fr/agence-revenu/services/impot/particuliers/sujets/compte-epargne-libre-impot.html"],
                verifiedOn: "2026-09-29"
              }
            },
            {
              position: 3,
              linkText: "R\xE9gimes enregistr\xE9s d'\xE9pargne-\xE9tudes",
              before: "Comment fonctionnent les REEE, qui peut souscrire et recevoir des paiements et les r\xE8gles li\xE9es aux cotisations.",
              after: "Comment fonctionnent les REEE, qui peut souscrire, comment cotiser, r\xE8gles li\xE9es aux paiements et aux transferts",
              issueTags: ["description-repeats-link-text", "duplicate-or-near-duplicate-description"],
              changeType: "clarity",
              reason: "R\xE9duire la r\xE9p\xE9tition en conservant comment/qui. Comparer avec le r\xE9gime d'invalidit\xE9 voisin pour distinguer les descriptions.",
              contextPositions: [4],
              destinationEvidence: {
                summary: "La destination couvre les souscripteurs, les cotisations et les paiements. Sa page li\xE9e sur les paiements explique aussi les transferts entre REEE.",
                urls: [
                  "https://www.canada.ca/fr/agence-revenu/services/impot/particuliers/sujets/regime-enregistre-epargne-etudes-reee.html",
                  "https://www.canada.ca/fr/agence-revenu/services/impot/particuliers/sujets/regime-enregistre-epargne-etudes-reee/paiements-reee.html"
                ],
                verifiedOn: "2026-09-29"
              }
            },
            {
              position: 4,
              linkText: "R\xE9gime enregistr\xE9 d'\xE9pargne-invalidit\xE9",
              before: "Comment fonctionnent les REEI, qui peut souscrire et recevoir des paiements et les r\xE8gles li\xE9es aux cotisations.",
              after: "Comment fonctionnent les REEI, qui peut devenir titulaire, qui peut recevoir des paiements, r\xE8gles li\xE9es aux cotisations",
              issueTags: ["description-lacks-clarity", "duplicate-or-near-duplicate-description", "description-repeats-link-text"],
              changeType: "clarity",
              reason: "Distinguer les titulaires des personnes qui re\xE7oivent les paiements. Conserver la formulation explicative et comparer avec le r\xE9gime d'\xE9tudes voisin.",
              contextPositions: [3],
              destinationEvidence: {
                summary: "La destination distingue l'ouverture et le titulaire du r\xE9gime de l'admissibilit\xE9 des b\xE9n\xE9ficiaires, des cotisations et des r\xE8gles de paiement.",
                urls: ["https://www.canada.ca/fr/agence-revenu/services/impot/particuliers/sujets/regime-enregistre-epargne-invalidite-reei.html"],
                verifiedOn: "2026-09-29"
              }
            },
            {
              position: 5,
              linkText: "R\xE9gimes de pension agr\xE9\xE9s collectifs",
              before: "Joignez-vous \xE0 un r\xE9gime de pension agr\xE9\xE9 collectif renseignez-vous sur les cotisations, les transferts et les retraits.",
              after: "Comment se joindre \xE0 un r\xE9gime de pension agr\xE9\xE9 collectif, faire des cotisations, des transferts et des retraits",
              issueTags: [],
              changeType: "preference",
              reason: "Un choix de formulation explicative, pas une obligation de commencer toutes les descriptions par Comment."
            },
            {
              position: 6,
              linkText: "Administration des r\xE9gimes d'\xE9pargne et de pension",
              before: "Plafonds annuels, proc\xE9dures administratives pour les r\xE9gimes et liens vers les bulletins, les manuels et l'information.",
              after: "Plafonds annuels, proc\xE9dures administratives pour les r\xE9gimes, liens vers les guides, formulaires et publications",
              issueTags: ["description-missing-needed-information"],
              changeType: "content-selection",
              reason: "Nommer les types de ressources offerts \xE0 destination seulement si cela corrige le manque de contenu s\xE9lectionn\xE9.",
              destinationEvidence: {
                summary: "La destination couvre les plafonds annuels et l'administration, avec des liens vers les formulaires, guides et publications.",
                urls: ["https://www.canada.ca/fr/services/impots/regimes-depargne-et-de-pension/administration-des-regimes-depargne-et-de-pension.html"],
                verifiedOn: "2026-09-29"
              }
            },
            {
              position: 7,
              linkText: "Compte d'\xE9pargne libre d'imp\xF4t pour l'achat d'une premi\xE8re propri\xE9t\xE9",
              before: "Qui peut ouvrir un compte d'\xE9pargne libre d'imp\xF4t pour l'achat d'une premi\xE8re propri\xE9t\xE9, droit de participation annuel et plafond \xE0 vie et les r\xE8gles sur les cotisations, transferts et retraits.",
              after: "Qui peut ouvrir un CELIAPP, droits de participation annuels et \xE0 vie, r\xE8gles sur les cotisations, transferts et retraits",
              issueTags: ["description-too-long", "description-repeats-link-text"],
              changeType: "compression",
              reason: "Remplacer le nom r\xE9p\xE9t\xE9 du compte par son sigle en conservant qui peut l'ouvrir, les plafonds et les r\xE8gles."
            }
          ]
        }
      }
    }
  ]
};
var DoormatRewriteExamples = DoormatRewriteExampleAsset.examples;

// src/app/components/compare/compare-problems/design-components/doormats/doormat-example-selector.ts
var MAX_MATCHED_ITEMS = 2;
var MAX_TOTAL_ITEMS = 3;
function selectDoormatExamples(examples, language, issueIds, format) {
  const selectedIssueIds = new Set(issueIds.filter(Boolean));
  if (!selectedIssueIds.size)
    return [];
  const matched = [];
  for (const example of examples) {
    for (const item of getItems(example, language)) {
      if (!item.issueTags?.some((tag) => selectedIssueIds.has(tag)))
        continue;
      matched.push({ example, item });
      if (matched.length === MAX_MATCHED_ITEMS)
        break;
    }
    if (matched.length === MAX_MATCHED_ITEMS)
      break;
  }
  if (!matched.length)
    return [];
  const selected = [...matched];
  const context = findContextItem(matched, language);
  if (context && selected.length < MAX_TOTAL_ITEMS)
    selected.push(context);
  const grouped = /* @__PURE__ */ new Map();
  for (const selection of selected) {
    const items = grouped.get(selection.example) ?? [];
    if (!items.includes(selection.item))
      items.push(selection.item);
    grouped.set(selection.example, items);
  }
  return Array.from(grouped, ([example, items]) => ({
    id: example.id,
    pageTopic: example.pageTopic,
    selectedLanguage: language,
    items: items.map((item) => formatItem(item, format))
  }));
}
function findContextItem(matched, language) {
  for (const selection of matched) {
    const items = getItems(selection.example, language);
    for (const position of selection.item.contextPositions ?? []) {
      const item = items.find((candidate) => candidate.position === position);
      if (item && !matched.some((entry) => entry.item === item))
        return { example: selection.example, item };
    }
  }
  for (const selection of matched) {
    const item = getItems(selection.example, language).find((candidate) => candidate.changeType === "unchanged" && !matched.some((entry) => entry.item === candidate));
    if (item)
      return { example: selection.example, item };
  }
  return null;
}
function getItems(example, language) {
  return example.sets?.[language]?.items ?? [];
}
function formatItem(item, format) {
  const value = format === "final-only" ? { position: item.position, linkText: item.linkText, description: item.after } : {
    position: item.position,
    linkText: item.linkText,
    before: item.before,
    after: item.after,
    issueTags: item.issueTags,
    changeType: item.changeType,
    reason: item.reason,
    destinationEvidence: item.destinationEvidence
  };
  return Object.fromEntries(Object.entries(value).filter(([, entry]) => entry !== void 0));
}

// src/app/components/compare/compare-problems/design-components/doormats/doormat-punctuation.ts
var TRAILING_DOORMAT_PUNCTUATION = /\s*[.:;?!,\u2026]+\s*$/u;
var DOORMAT_EXCLUDED_TEXT_SELECTOR = '.label, .badge, [class*="label-"], [class*="badge-"], .wb-fieldflow';
function cleanDoormatElementTrailingPunctuation(element) {
  const textNodes = [];
  const walker = element.ownerDocument.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    const textNode = node;
    if (!textNode.parentElement?.closest(DOORMAT_EXCLUDED_TEXT_SELECTOR))
      textNodes.push(textNode);
    node = walker.nextNode();
  }
  for (let index = textNodes.length - 1; index >= 0; index -= 1) {
    const textNode = textNodes[index];
    if (!textNode.data.trim())
      continue;
    const cleaned = textNode.data.replace(TRAILING_DOORMAT_PUNCTUATION, "");
    if (cleaned === textNode.data)
      return 0;
    textNode.data = cleaned;
    return 1;
  }
  return 0;
}
function cleanAllDoormatTrailingPunctuation(root) {
  const descriptions = /* @__PURE__ */ new Set();
  let cleaned = 0;
  Array.from(root.querySelectorAll(".gc-srvinfo h2 a[href], .gc-srvinfo h3 a[href]")).forEach((link) => {
    cleaned += cleanDoormatElementTrailingPunctuation(link);
    const item = findDoormatItem(link);
    const description = item?.querySelector("p");
    if (description)
      descriptions.add(description);
  });
  descriptions.forEach((description) => {
    cleaned += cleanDoormatElementTrailingPunctuation(description);
  });
  return cleaned;
}
function findDoormatItem(link) {
  const section = link.closest(".gc-srvinfo");
  if (!section)
    return null;
  let current = link.parentElement;
  while (current && current !== section) {
    if (current.querySelector("p"))
      return current;
    current = current.parentElement;
  }
  return section.querySelector("p") ? section : null;
}

// src/app/components/compare/compare-problems/design-components/doormats/doormat-rewrite-orchestrator.service.ts
var LOCAL_ONLY_ISSUES = /* @__PURE__ */ new Set(["description-trailing-punctuation", "broken-link", "redirected-link"]);
var MANUAL_REVIEW_ISSUES = /* @__PURE__ */ new Set(["missing-needed-doormat", "unnecessary-doormat", "too-many-doormats-in-section"]);
var LINK_TEXT_ISSUES = /* @__PURE__ */ new Set([
  "link-name-too-long",
  "link-name-trailing-punctuation",
  "link-name-lacks-clarity",
  "link-name-not-unique",
  "link-name-too-different-from-destination-title",
  "mixed-link-name-styles-in-section",
  "inconsistent-link-name-style"
]);
var DoormatRewriteOrchestratorService = class _DoormatRewriteOrchestratorService {
  analysis = inject(DoormatAnalysisService);
  doormats = inject(DoormatService);
  htmlNormalization = inject(HtmlNormalizationService);
  openRouter = inject(OpenRouterService);
  templateNormalizer = inject(DoormatTemplateNormalizerService);
  translate = inject(TranslateService);
  generatePairedRepairs(drafts, preferredModel) {
    return __async(this, null, function* () {
      const prepare = (language) => __async(this, null, function* () {
        const draft = drafts[language];
        const summaries = this.doormats.analyze(draft.html)?.summaries ?? [];
        const issues = draft.issues.filter((issue) => issue.include && issue.severity !== "OK");
        const redirects = this.getRedirectReplacements(issues, summaries);
        const html = issues.length ? (yield this.generateRecommendations({
          html: draft.html,
          issues: draft.issues,
          preferredModel,
          pageUrl: draft.plan.rootUrl,
          sourceVersion: "live",
          featurePlaceholderHrefs: /* @__PURE__ */ new Set()
        })).formattedHtml : draft.html;
        const original = this.parse(draft.html);
        const proposal = this.parse(html);
        const originalItems = this.getItemsByHref(original.body);
        const proposedItems = this.getItemsByHref(proposal.body);
        const normalize = (href) => {
          try {
            const url = new URL(href, draft.plan.rootUrl);
            return url.origin + url.pathname + url.hash;
          } catch (e) {
            return "";
          }
        };
        const items = summaries.flatMap((summary) => {
          const before = originalItems.get(summary.href);
          const redirect = redirects.get(summary.index);
          const after = proposedItems.get(redirect ? this.formatVerifiedRedirectHref(summary.href, redirect) : summary.href);
          if (!before || !after)
            return [];
          const url = normalize(summary.href);
          const planned = draft.plan.sections.find((section) => section.key === "doormats")?.items.find((item) => [item.url, item.finalUrl].some((href) => href && normalize(href) === url));
          const aliases = [url, planned?.url, planned?.finalUrl].filter((href) => !!href).map(normalize);
          const itemIssues = issues.filter((issue) => this.getAffectedIndexes([issue], summaries).has(summary.index));
          if (!itemIssues.length && before.outerHTML !== after.outerHTML) {
            const restored = before.cloneNode(true);
            after.replaceWith(restored);
            return [{ summary, before, after: restored, aliases, alternate: planned?.alternateLanguageUrl, issues: itemIssues }];
          }
          return [{ summary, before, after, aliases, alternate: planned?.alternateLanguageUrl, issues: itemIssues }];
        });
        return { draft, proposal, items, normalize };
      });
      const [en, fr] = yield Promise.all([prepare("en"), prepare("fr")]);
      const changed = (item) => item.before.outerHTML !== item.after.outerHTML;
      for (const side of [en, fr]) {
        for (const item of side.items) {
          if (item.alternate || !changed(item))
            continue;
          const context = yield this.analysis.buildDestinationRewriteContext(item.summary.href, side.draft.plan.rootUrl, "live");
          const alternate = context?.["alternateLanguageUrl"];
          if (typeof alternate === "string")
            item.alternate = alternate;
        }
      }
      const matches = (english, french) => !!english.alternate && french.aliases.includes(fr.normalize(english.alternate)) || !!french.alternate && english.aliases.includes(en.normalize(french.alternate));
      const text = (element) => {
        const paragraph = element.querySelector("p");
        return paragraph ? this.getDescriptionTextWithoutFieldflow(paragraph) : "";
      };
      const restore = (item) => item.after.replaceWith(item.before.cloneNode(true));
      const matchedFrench = /* @__PURE__ */ new Set();
      let unresolved = 0;
      for (const english of en.items) {
        const candidates = fr.items.filter((french2) => matches(english, french2));
        const french = candidates.length === 1 ? candidates[0] : void 0;
        if (!french || en.items.filter((item) => matches(item, french)).length !== 1) {
          if (changed(english)) {
            restore(english);
            unresolved++;
          }
          continue;
        }
        matchedFrench.add(french);
        if (text(english.before) === text(english.after) && text(french.before) === text(french.after))
          continue;
        const proposal = yield this.reconcilePairedDescriptions(english, french, en.draft.plan.rootUrl, fr.draft.plan.rootUrl, preferredModel);
        if (!proposal) {
          restore(english);
          restore(french);
          unresolved++;
          continue;
        }
        for (const [item, description] of [
          [english, proposal.en],
          [french, proposal.fr]
        ]) {
          if (description === text(item.after))
            continue;
          const revised = item.after.cloneNode(true);
          const paragraph = revised.querySelector("p") ?? revised.appendChild(revised.ownerDocument.createElement("p"));
          paragraph.textContent = description;
          const link = revised.querySelector("h2 a[href], h3 a[href]");
          const href = link?.getAttribute("href");
          if (href)
            this.patchItem(item.after.ownerDocument, item.after, revised, href);
        }
      }
      for (const french of fr.items) {
        if (!matchedFrench.has(french) && changed(french)) {
          restore(french);
          unresolved++;
        }
      }
      this.debugLog("Bilingual doormat repair results", { paired: matchedFrench.size, unresolved });
      return {
        en: this.serializeLikeInput(en.draft.html, en.proposal),
        fr: this.serializeLikeInput(fr.draft.html, fr.proposal),
        unresolved
      };
    });
  }
  reconcilePairedDescriptions(en, fr, enUrl, frUrl, preferredModel) {
    return __async(this, null, function* () {
      const evidence = (item, url) => __async(this, null, function* () {
        const paragraph = item.after.querySelector("p");
        const context = yield this.analysis.buildDestinationRewriteContext(item.summary.href, url, "live");
        if (!context || context["status"] !== "available")
          return null;
        const section = item.after.closest(".gc-srvinfo");
        const siblings = Array.from(section?.querySelectorAll("p") ?? []).filter((sibling) => sibling !== paragraph && !sibling.hasAttribute(MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_ATTRIBUTE)).map((sibling) => this.getDescriptionTextWithoutFieldflow(sibling)).filter(Boolean).slice(0, 3);
        return {
          original: item.summary.description,
          proposed: paragraph ? this.getDescriptionTextWithoutFieldflow(paragraph) : "",
          heading: item.summary.sectionTitle,
          siblings,
          issues: item.issues.map((issue) => this.toIssuePayload(issue)),
          destination: context
        };
      });
      const [english, french] = yield Promise.all([evidence(en, enUrl), evidence(fr, frUrl)]);
      if (!english || !french)
        return null;
      const request = (fullEvidence) => __async(this, null, function* () {
        return this.openRouter.sendMessages([
          {
            role: "system",
            content: [
              "Reconcile two proposed Canada.ca doormat description repairs. Use English as the reference for shared meaning and preserve useful additions required by either report.",
              "For length, grammar or wording repairs that preserve meaning, keep the other language unchanged. Match each section\u2019s sibling style and each destination\u2019s terminology.",
              "Both destinations must support the shared meaning.",
              fullEvidence ? 'This request contains the fuller destination evidence. If it still does not support a safe repair, return {"supported":false}.' : 'This request contains abbreviated destination evidence. If you need more context to verify a claim, terminology, or whether the destinations actually differ, return {"needsFullEvidence":true}. Only return {"supported":false} if the evidence establishes a material conflict or an unsafe repair.',
              'Otherwise return only JSON {"supported":true,"en":"English description","fr":"Canadian French description"}. Use plain text, at most 120 characters each, without trailing punctuation or introductory filler.'
            ].join(" ")
          },
          {
            role: "user",
            content: JSON.stringify({
              english: fullEvidence ? english : __spreadProps(__spreadValues({}, english), { destination: this.compactDestinationEvidence(english.destination) }),
              french: fullEvidence ? french : __spreadProps(__spreadValues({}, french), { destination: this.compactDestinationEvidence(french.destination) })
            })
          }
        ], preferredModel, 0, "paid", `bilingual doormat repair reconciliation / ${fullEvidence ? "full evidence / retry" : "compact evidence"}`);
      });
      const parse = (response) => {
        try {
          const raw = (response.choices?.[0]?.message?.content ?? "").trim().replace(/^```(?:json)?\s*|\s*```$/gi, "");
          return JSON.parse(raw);
        } catch (e) {
          return null;
        }
      };
      let result = parse(yield request(false));
      if (result?.["needsFullEvidence"] === true) {
        this.debugLog("Bilingual doormat reconciliation retry with fuller evidence", { en: en.summary.href, fr: fr.summary.href });
        result = parse(yield request(true));
      }
      const valid = (value) => typeof value === "string" && !!value.trim() && value.trim().length <= 120 && !/[<>\r\n]|[.!?;:]$/.test(value.trim()) && !/^(?:learn how|learn (?:more )?about|find out|apprenez comment|découvrez comment|en savoir plus)\b/i.test(value.trim());
      return result?.["supported"] === true && valid(result["en"]) && valid(result["fr"]) ? { en: result["en"].trim(), fr: result["fr"].trim() } : null;
    });
  }
  compactDestinationEvidence(context) {
    const excerpt = (value, count) => Array.isArray(value) ? value.slice(0, count) : [];
    return {
      pageTitle: context["pageTitle"],
      pageHeading: context["pageHeading"],
      introParagraphs: excerpt(context["introParagraphs"], 3).map((text) => String(text).slice(0, 400)),
      sectionHeadings: excerpt(context["sectionHeadings"], 10).map((text) => String(text).slice(0, 160)),
      navigationItems: excerpt(context["navigationItems"], 5)
    };
  }
  generatePairedPlaceholders(en, fr, preferredModel) {
    return __async(this, null, function* () {
      const docs = { en: this.parse(en.html), fr: this.parse(fr.html) };
      const featureTexts = docs.en.querySelector(".gc-features p") || docs.fr.querySelector(".gc-features p") ? yield this.featurePlaceholderTexts() : /* @__PURE__ */ new Set();
      const normalize = (href, base) => {
        try {
          const url = new URL(href, base);
          return url.origin + url.pathname + url.hash;
        } catch (e) {
          return "";
        }
      };
      const findTargets = (doc, plan) => {
        const sections = /* @__PURE__ */ new Map();
        const targets = [];
        const add = (key, heading, kind, href, title, paragraph) => {
          const section = sections.get(key) ?? { heading, items: [] };
          sections.set(key, section);
          const marker2 = paragraph?.getAttribute(MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_ATTRIBUTE);
          const placeholder = paragraph && (kind === "features" ? this.isFeaturePlaceholder(paragraph, featureTexts) : marker2 === MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_VALUE);
          section.items.push({ title, href, description: paragraph && !placeholder && !marker2 ? this.getDescriptionTextWithoutFieldflow(paragraph) : null });
          if (paragraph && placeholder) {
            targets.push({ href, title, paragraph, kind, section });
          }
        };
        const doormatItems = this.getItemsByHref(doc.body);
        for (const summary of this.doormats.extractSummaries(doc)) {
          add(summary.sectionIndex, summary.sectionTitle, "doormats", summary.href, summary.linkText, doormatItems.get(summary.href)?.querySelector("p"));
        }
        for (const link of doc.querySelectorAll(".gc-features h2 a[href], .gc-features h3 a[href]")) {
          const section = link.closest(".gc-features");
          const href = link.getAttribute("href")?.trim();
          if (section && href) {
            add(section, this.cleanText(section.querySelector("h2")?.textContent), "features", href, this.cleanText(link.textContent), this.featureDescriptionForLink(link, featureTexts));
          }
        }
        return targets.map((target) => {
          const url = normalize(target.href, plan.rootUrl);
          const planned = plan.sections.find((section) => section.key === target.kind)?.items.find((item) => [item.url, item.finalUrl].some((href) => href && normalize(href, plan.rootUrl) === url));
          return __spreadProps(__spreadValues({}, target), { url, planned });
        });
      };
      const englishTargets = findTargets(docs.en, en.plan);
      const frenchTargets = findTargets(docs.fr, fr.plan);
      const countByKind = (targets) => {
        const features = targets.filter(({ kind }) => kind === "features").length;
        return { doormats: targets.length - features, features };
      };
      this.debugLog("Bilingual placeholder detection", { en: countByKind(englishTargets), fr: countByKind(frenchTargets) });
      if (!englishTargets.length && !frenchTargets.length)
        return null;
      const addEvidence = (targets, base) => __async(this, null, function* () {
        return Promise.all(targets.map((target) => __async(this, null, function* () {
          const evidence = yield this.analysis.buildDestinationRewriteContext(target.href, base, "live");
          const finalUrl = typeof evidence?.["finalUrl"] === "string" ? evidence["finalUrl"] : void 0;
          const alternateUrl = evidence?.["alternateLanguageUrl"];
          const alternate = target.planned?.alternateLanguageUrl ?? (typeof alternateUrl === "string" ? alternateUrl : "");
          return __spreadProps(__spreadValues({}, target), {
            aliases: new Set([target.url, target.planned?.url, target.planned?.finalUrl, finalUrl].filter((href) => !!href).map((href) => normalize(href, base)).filter(Boolean)),
            alternate,
            destination: evidence?.["status"] === "available" ? this.compactDestinationEvidence(evidence) : null
          });
        })));
      });
      const [english, french] = yield Promise.all([addEvidence(englishTargets, en.plan.rootUrl), addEvidence(frenchTargets, fr.plan.rootUrl)]);
      const matches = (source, target) => source.kind === target.kind && (!!source.alternate && target.aliases.has(normalize(source.alternate, fr.plan.rootUrl)) || !!target.alternate && source.aliases.has(normalize(target.alternate, en.plan.rootUrl)));
      const pairs = english.flatMap((source, index) => {
        const candidates = french.filter((target) => matches(source, target));
        if (candidates.length !== 1 || english.filter((item) => matches(item, candidates[0])).length !== 1)
          return [];
        return [{ id: String(index + 1), source, target: candidates[0] }];
      });
      this.debugLog("Bilingual placeholder pairing", { english: english.length, french: french.length, matched: pairs.length });
      const translationUsage = { calls: 0, retries: 0, inputTokens: 0, outputTokens: 0, callsWithMissingUsage: 0, failedCalls: 0 };
      const descriptions = { en: /* @__PURE__ */ new Map(), fr: /* @__PURE__ */ new Map() };
      const writingRules = this.placeholderWritingRules();
      const write = (language, eligible) => __async(this, null, function* () {
        const groups = /* @__PURE__ */ new Map();
        for (const pair of eligible) {
          const section = (language === "en" ? pair.source : pair.target).section;
          const group = groups.get(section) ?? [];
          group.push(pair);
          groups.set(section, group);
        }
        for (const [section, group] of groups) {
          const kind = group[0].source.kind === "features" ? "feature" : "doormat";
          let pending = group;
          for (let attempt = 0; attempt < 2 && pending.length; attempt++) {
            const retry = attempt > 0;
            const stage = `${kind} placeholder batch / ${language} / compact evidence${retry ? " / retry" : ""}`;
            const prompt = [
              language === "en" ? `Write an English Canada.ca ${kind} description for each target using its own destination evidence. Keep the H2 section style and avoid introductory filler. ${writingRules}` : "Translate each English description into natural Canadian French. Preserve its meaning and use the French destination\u2019s terminology where supplied. Translate the full meaning, even if the French is longer.",
              'Use plain text without trailing punctuation. Siblings with a null description are placeholders and are not writing examples. Return only JSON {"descriptions":[{"id":"1","description":"..."}]}. Copy each supplied ID exactly. Omit a target if it cannot be completed.',
              retry ? "Retry only the supplied targets that did not produce usable plain text." : ""
            ].filter(Boolean).join("\n");
            if (language === "fr") {
              translationUsage.calls++;
              if (retry)
                translationUsage.retries++;
            }
            try {
              const response = yield this.openRouter.sendMessages([
                { role: "system", content: prompt },
                {
                  role: "user",
                  content: JSON.stringify({
                    section,
                    targets: pending.map(({ id, source, target }) => {
                      const item = language === "en" ? source : target;
                      return __spreadValues({
                        id,
                        title: item.title,
                        href: item.href,
                        destination: item.destination
                      }, language === "fr" ? { englishDescription: descriptions.en.get(id) } : {});
                    })
                  })
                }
              ], preferredModel, 0, "paid", stage);
              if (language === "fr") {
                const input2 = response.usage?.prompt_tokens;
                const output2 = response.usage?.completion_tokens;
                if (input2 == null || output2 == null)
                  translationUsage.callsWithMissingUsage++;
                translationUsage.inputTokens += input2 ?? 0;
                translationUsage.outputTokens += output2 ?? 0;
              }
              const returned = this.parsePlaceholderBatch(response.choices?.[0]?.message?.content ?? "", new Set(pending.map(({ id }) => id)));
              for (const [id, description] of returned)
                descriptions[language].set(id, description);
              pending = pending.filter(({ id }) => !returned.has(id));
            } catch (error) {
              if (language === "fr")
                translationUsage.failedCalls++;
              throw error;
            }
          }
          this.debugLog("Bilingual placeholder batch results", { language, kind, heading: section.heading, targets: group.length, unresolved: pending.map(({ id }) => id) });
        }
      });
      try {
        yield write("en", pairs.filter(({ source }) => !!source.destination));
        yield write("fr", pairs.filter(({ id }) => descriptions.en.has(id)));
      } finally {
        this.debugLog("French description translation summary", __spreadProps(__spreadValues({}, translationUsage), {
          totalTokens: translationUsage.inputTokens + translationUsage.outputTokens
        }));
      }
      let written = 0;
      for (const { id, source, target } of pairs) {
        const englishDescription = descriptions.en.get(id);
        const frenchDescription = descriptions.fr.get(id);
        if (!englishDescription || !frenchDescription)
          continue;
        this.replacePlaceholderText(source.paragraph, englishDescription);
        this.replacePlaceholderText(target.paragraph, frenchDescription);
        written++;
      }
      const unresolved = english.length + french.length - pairs.length - written;
      this.debugLog("Bilingual doormat results", { written, unresolved });
      return {
        en: written ? yield this.htmlNormalization.formatHtml(this.serializeLikeInput(en.html, docs.en)) : en.html,
        fr: written ? yield this.htmlNormalization.formatHtml(this.serializeLikeInput(fr.html, docs.fr)) : fr.html,
        unresolved
      };
    });
  }
  placeholderWritingRules() {
    const task = getPromptTaskText(PagePrompts[PagePromptKey.Doormats].task);
    const marker2 = "## Authoritative rewrite rules";
    const start = task.indexOf(marker2);
    try {
      const config = JSON.parse(task.slice(start + marker2.length));
      const relevant = /* @__PURE__ */ new Set(["sentence-case", "description-purpose", "description-intent", "preserve-human-framing", "description-length", "description-style", "description-quality"]);
      return config.rules.filter(({ id }) => relevant.has(id)).map(({ text }) => text).join("\n");
    } catch (e) {
      return "Use sentence case and aim for 120 characters. Add useful scope beyond the link title and choose wording that reflects whether the destination explains a task or lets users do it.";
    }
  }
  parsePlaceholderBatch(raw, requested) {
    const descriptions = /* @__PURE__ */ new Map();
    const seen = /* @__PURE__ */ new Set();
    try {
      const parsed = JSON.parse(raw.trim().replace(/^\x60\x60\x60(?:json)?\s*|\s*\x60\x60\x60$/gi, ""));
      if (!Array.isArray(parsed?.descriptions))
        return descriptions;
      for (const entry of parsed.descriptions) {
        if (!entry || typeof entry !== "object")
          continue;
        const { id, description } = entry;
        if (typeof id !== "string" || !requested.has(id))
          continue;
        if (seen.has(id)) {
          descriptions.delete(id);
          continue;
        }
        seen.add(id);
        if (typeof description !== "string" || /[<>\r\n\x60]/.test(description))
          continue;
        const text = description.trim().replace(/[.!?;:,…]+$/u, "").trimEnd();
        if (text)
          descriptions.set(id, text);
      }
    } catch (e) {
    }
    return descriptions;
  }
  replacePlaceholderText(paragraph, description) {
    const fieldflow = paragraph.querySelector(".wb-fieldflow");
    if (fieldflow) {
      const container = Array.from(paragraph.children).find((child) => child.contains(fieldflow)) ?? fieldflow;
      paragraph.replaceChildren(description + " ", container);
    } else {
      paragraph.textContent = description;
    }
    paragraph.removeAttribute(MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_ATTRIBUTE);
  }
  generateRecommendations(params) {
    return __async(this, null, function* () {
      const normalized = this.templateNormalizer.normalizeLegacyDoormats(params.html);
      const sourceHtml = normalized.html;
      const selectedIssues = params.issues.filter((issue) => issue.include && issue.severity !== "OK");
      const featureTargets = params.featurePlaceholderHrefs?.size === 0 ? [] : yield this.buildFeatureRewriteTargets(sourceHtml, params.pageUrl, params.sourceVersion, params.featurePlaceholderHrefs);
      const context = selectedIssues.length || !featureTargets.length ? yield this.analysis.buildRewriteContext(sourceHtml, params.pageUrl, params.sourceVersion) : null;
      if (!context?.summaries.length && !featureTargets.length)
        throw new Error("No topic doormats were found in the current page.");
      if (selectedIssues.length && !this.hasCurrentTemplate(sourceHtml))
        throw new Error("The topic doormat markup could not be normalized for rewriting.");
      if (!selectedIssues.length && !featureTargets.length)
        throw new Error("No included topic doormat issues or missing feature descriptions are available to rewrite.");
      const language = context?.language ?? (params.pageUrl?.includes("/fr/") ? "fr" : "en");
      const sourceSummaries = context?.summaries ?? [];
      const redirectReplacements = this.getRedirectReplacements(selectedIssues, sourceSummaries);
      const redirectedHtml = this.applyVerifiedRedirects(sourceHtml, sourceSummaries, redirectReplacements);
      const summaries = sourceSummaries.map((summary) => __spreadProps(__spreadValues({}, summary), {
        href: redirectReplacements.has(summary.index) ? this.formatVerifiedRedirectHref(summary.href, redirectReplacements.get(summary.index)) : summary.href
      }));
      const punctuationIndexes = this.getAffectedIndexes(selectedIssues.filter((issue) => issue.issueId === "description-trailing-punctuation"), summaries);
      const htmlForRewrite = this.cleanSelectedDescriptionPunctuation(redirectedHtml, summaries, punctuationIndexes);
      const brokenIndexes = new Set(params.issues.filter((issue) => issue.issueId === "broken-link" && typeof issue.doormatIndex === "number").map((issue) => issue.doormatIndex));
      const modelIssues = this.excludeIndexes(selectedIssues.filter((issue) => !LOCAL_ONLY_ISSUES.has(issue.issueId) && !MANUAL_REVIEW_ISSUES.has(issue.issueId)), brokenIndexes, summaries);
      if (!modelIssues.length && !featureTargets.length) {
        const locallyCleaned = this.cleanAllPunctuation(htmlForRewrite);
        return {
          formattedHtml: yield this.htmlNormalization.formatHtml(locallyCleaned),
          frozenBrokenLinkIndexes: Array.from(brokenIndexes).sort((a, b) => a - b),
          unchangedRequiredIndexes: []
        };
      }
      const affectedIndexes = this.getAffectedIndexes(modelIssues, summaries);
      const requiredAcronymIntroductions = this.getRequiredAcronymIntroductions(htmlForRewrite, summaries, affectedIndexes);
      const linkTextAllowedIndexes = this.getAffectedIndexes(modelIssues.filter((issue) => LINK_TEXT_ISSUES.has(issue.issueId)), summaries);
      const requiredIndexes = this.getRequiredChangeIndexes(modelIssues, summaries);
      const acronymLengthExceptionIndexes = this.getAcronymLengthExceptionIndexes(modelIssues, summaries, requiredIndexes, requiredAcronymIntroductions);
      acronymLengthExceptionIndexes.forEach((index) => requiredIndexes.delete(index));
      yield this.ensureTerminologyTranslationsLoaded(language);
      const terminologyEntries = resolveCraTerminologyEntries(language, (key) => String(this.translate.instant(key, void 0, language)));
      const affectedSourceText = summaries.filter((summary) => affectedIndexes.has(summary.index)).map((summary) => `${summary.linkText} ${summary.description}`).join(" ");
      const protectedTerminology = getMatchedCraTerminology(affectedSourceText, terminologyEntries);
      const promptConfig = PagePrompts[PagePromptKey.Doormats];
      const pipeline = promptConfig.pipeline;
      const terminologyInstruction = protectedTerminology.length ? pipeline.protectedTerminologyInstruction.replace("{{terms}}", protectedTerminology.map((entry) => `"${entry.term}"`).join(", ")) : "";
      const canadaCaStyleRules = `${pipeline.canadaCaStyleHeading}
${getCanadaCaStylePromptRules().join("\n")}`;
      const prompt = [getPromptTaskText(promptConfig.task), canadaCaStyleRules, terminologyInstruction].filter(Boolean).join("\n\n");
      const examples = params.includeExamples === false ? [] : selectDoormatExamples(DoormatRewriteExamples, language, modelIssues.map((issue) => issue.issueId), "before-after");
      const destinationByIndex = new Map((context?.doormats ?? []).map((doormat) => [Number(doormat["doormatIndex"]), doormat]));
      const response = yield this.sendRewriteRequest(prompt, this.buildUserPayload(htmlForRewrite, modelIssues, summaries, affectedIndexes, destinationByIndex, examples, featureTargets), params.preferredModel, "initial");
      let patchedHtml = affectedIndexes.size ? this.applyRewriteToPage(htmlForRewrite, response.html, summaries, affectedIndexes) : htmlForRewrite;
      patchedHtml = this.applyFeatureRewriteToPage(patchedHtml, response.html, featureTargets);
      patchedHtml = this.preserveUnauthorizedLinkText(patchedHtml, summaries, linkTextAllowedIndexes);
      patchedHtml = this.restoreRequiredAcronymIntroductions(patchedHtml, htmlForRewrite, summaries, requiredAcronymIntroductions);
      let terminologyViolationIndexes = this.getTerminologyViolationIndexes(htmlForRewrite, patchedHtml, affectedIndexes, summaries, terminologyEntries);
      this.debugLog("Doormat rewrite validation", {
        stage: "initial",
        terminologyViolationIndexes: [...terminologyViolationIndexes]
      });
      let unchangedSelectedIndexes = this.getUnchangedIndexes(htmlForRewrite, patchedHtml, requiredIndexes, summaries);
      this.debugLog("Doormat rewrite required changes", {
        stage: "initial",
        requiredIndexes: [...requiredIndexes],
        acronymLengthExceptionIndexes: [...acronymLengthExceptionIndexes],
        unchangedSelectedIndexes: [...unchangedSelectedIndexes],
        terminologyViolationIndexes: [...terminologyViolationIndexes]
      });
      let unchangedRequired = /* @__PURE__ */ new Set([...unchangedSelectedIndexes, ...terminologyViolationIndexes]);
      let model2 = response.model;
      if (unchangedRequired.size) {
        const repairIssues = this.limitIssuesToIndexes(modelIssues, unchangedRequired, summaries);
        if (repairIssues.length) {
          const repairExamples = params.includeExamples === false ? [] : selectDoormatExamples(DoormatRewriteExamples, language, repairIssues.map((issue) => issue.issueId), "before-after");
          const repair = yield this.sendRewriteRequest(prompt, this.buildRepairPayload(patchedHtml, repairIssues, summaries, unchangedRequired, destinationByIndex, repairExamples), params.preferredModel, "repair");
          patchedHtml = this.applyRewriteToPage(patchedHtml, repair.html, summaries, unchangedRequired);
          patchedHtml = this.preserveUnauthorizedLinkText(patchedHtml, summaries, linkTextAllowedIndexes);
          patchedHtml = this.restoreRequiredAcronymIntroductions(patchedHtml, htmlForRewrite, summaries, requiredAcronymIntroductions);
          model2 = repair.model;
          terminologyViolationIndexes = this.getTerminologyViolationIndexes(htmlForRewrite, patchedHtml, unchangedRequired, summaries, terminologyEntries);
          this.debugLog("Doormat rewrite validation", {
            stage: "repair",
            terminologyViolationIndexes: [...terminologyViolationIndexes]
          });
          unchangedSelectedIndexes = this.getUnchangedIndexes(htmlForRewrite, patchedHtml, unchangedRequired, summaries);
          this.debugLog("Doormat rewrite required changes", {
            stage: "repair",
            requiredIndexes: [...unchangedRequired],
            acronymLengthExceptionIndexes: [...acronymLengthExceptionIndexes],
            unchangedSelectedIndexes: [...unchangedSelectedIndexes],
            terminologyViolationIndexes: [...terminologyViolationIndexes]
          });
          unchangedRequired = /* @__PURE__ */ new Set([...unchangedSelectedIndexes, ...terminologyViolationIndexes]);
        }
      }
      patchedHtml = this.cleanSelectedDescriptionPunctuation(patchedHtml, summaries, punctuationIndexes);
      patchedHtml = this.cleanAllPunctuation(patchedHtml);
      patchedHtml = this.restoreFrozenDoormats(patchedHtml, htmlForRewrite, summaries, terminologyViolationIndexes);
      patchedHtml = this.restoreFrozenDoormats(patchedHtml, sourceHtml, sourceSummaries, brokenIndexes);
      return {
        formattedHtml: yield this.htmlNormalization.formatHtml(patchedHtml),
        frozenBrokenLinkIndexes: Array.from(brokenIndexes).sort((a, b) => a - b),
        unchangedRequiredIndexes: Array.from(unchangedRequired).sort((a, b) => a - b),
        model: model2
      };
    });
  }
  sendRewriteRequest(prompt, payload, preferredModel, stage = "initial") {
    return __async(this, null, function* () {
      const serializedPayload = JSON.stringify(payload);
      this.debugLog("Doormat rewrite request size", {
        stage,
        systemPromptCharacters: prompt.length,
        payloadCharacters: serializedPayload.length
      });
      const messages = [
        { role: "system", content: prompt },
        { role: "user", content: serializedPayload }
      ];
      const response = yield this.openRouter.sendMessages(messages, preferredModel, 0, "paid", `doormat rewrite / ${stage}`);
      this.debugLog("Doormat rewrite model response", {
        stage,
        model: response.model ?? preferredModel ?? "unknown",
        promptTokens: response.usage?.prompt_tokens,
        completionTokens: response.usage?.completion_tokens,
        finishReason: response.choices?.[0]?.finish_reason
      });
      const raw = response.choices?.[0]?.message?.content ?? "";
      const html = this.extractRewriteHtml(raw);
      if (!html || !/<[a-z][\s\S]*>/i.test(html)) {
        throw new Error("The model did not return usable topic doormat HTML.");
      }
      return { html, model: response.model ?? preferredModel };
    });
  }
  debugLog(message, details) {
    if (!environment.production)
      console.debug(message, details);
  }
  buildUserPayload(html, issues, summaries, affectedIndexes, destinationByIndex, examples, featureTargets) {
    return __spreadValues(__spreadValues({
      page_html: html,
      topic_doormat_issue_analysis: {
        status: "selected-issues",
        instruction: "Fix the selected issues where safe. Preserve hrefs, order, Fieldflow controls, unrelated doormats, and unrelated page HTML.",
        selected_issues: issues.map((issue) => this.toIssuePayload(issue))
      },
      doormats_with_selected_issues: Array.from(affectedIndexes).map((index) => this.toDestinationPayload(summaries.find((summary) => summary.index === index), destinationByIndex.get(index))).filter((item) => !!item)
    }, featureTargets.length ? {
      features_requiring_descriptions: featureTargets.map((feature) => ({
        href: feature.href,
        current_link_text: feature.linkText,
        current_description: "",
        destination: feature.destination
      })),
      feature_draft_instruction: "Replace each generated feature description placeholder with a concise description grounded in its destination evidence. Preserve feature hrefs, link text, images, order, and markup, and do not edit other feature content."
    } : {}), examples.length ? { topic_doormat_examples: examples } : {});
  }
  buildRepairPayload(html, issues, summaries, requiredIndexes, destinationByIndex, examples) {
    return __spreadValues({
      page_html: html,
      topic_doormat_repair: {
        status: "selected-issues-left-unchanged",
        instruction: "The previous rewrite left these selected targets unchanged. Rewrite only these doormats and fix their selected issues. Preserve hrefs, order, labels, Fieldflow controls, unrelated doormats, and unrelated page HTML.",
        selected_issues: issues.map((issue) => this.toIssuePayload(issue)),
        affected_doormat_indexes: Array.from(requiredIndexes)
      },
      doormats_requiring_repair: Array.from(requiredIndexes).map((index) => this.toDestinationPayload(summaries.find((summary) => summary.index === index), destinationByIndex.get(index))).filter((item) => !!item)
    }, examples.length ? { topic_doormat_examples: examples } : {});
  }
  toIssuePayload(issue) {
    return {
      row_type: issue.rowType,
      severity: issue.severity,
      issue_id: issue.issueId,
      issue: issue.issue,
      recommendation: issue.recommendation,
      evidence: issue.evidence,
      evidence_params: issue.evidenceParams,
      section_index: issue.sectionIndex,
      section_title: issue.sectionTitle,
      section_item_index: issue.sectionItemIndex,
      doormat_index: issue.doormatIndex,
      affected_doormat_indexes: issue.affectedDoormatIndexes
    };
  }
  toDestinationPayload(summary, source) {
    if (!summary)
      return null;
    const context = this.asRecord(source?.["destinationContext"]);
    const destination = context ? {
      url: context["finalUrl"] || context["requestedUrl"],
      requested_url: context["requestedUrl"],
      http_status: context["httpStatus"],
      title: context["pageTitle"],
      h1: context["pageHeading"],
      page_type: context["pageType"],
      intro_paragraphs: context["introParagraphs"] ?? [],
      h2_headings: context["sectionHeadings"] ?? [],
      navigation_items: context["navigationItems"] ?? [],
      label_evidence: context["labelEvidence"] ?? [],
      main_html: context["mainHtml"] ?? "",
      main_html_truncated: context["mainHtmlTruncated"] ?? false,
      context_status: context["status"],
      breadcrumb_parent_url: context["breadcrumbParentUrl"]
    } : void 0;
    return {
      index: summary.index,
      section_index: summary.sectionIndex,
      section_title: summary.sectionTitle,
      section_item_index: summary.sectionItemIndex,
      href: summary.href,
      current_link_text: summary.linkText,
      current_description: summary.description,
      labels: summary.labels,
      destination
    };
  }
  asRecord(value) {
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  }
  getRedirectReplacements(issues, summaries) {
    const indexes = this.getAffectedIndexes(issues.filter((issue) => issue.issueId === "redirected-link"), summaries);
    const replacements = /* @__PURE__ */ new Map();
    for (const issue of issues) {
      if (issue.issueId !== "redirected-link")
        continue;
      const replacement = String(issue.evidenceParams?.["url"] ?? "").trim();
      if (!replacement)
        continue;
      for (const index of this.getAffectedIndexes([issue], summaries)) {
        if (indexes.has(index))
          replacements.set(index, replacement);
      }
    }
    return replacements;
  }
  applyVerifiedRedirects(html, summaries, replacements) {
    if (!replacements.size)
      return html;
    const doc = this.parse(html);
    const summaryByHref = new Map(summaries.map((summary) => [summary.href, summary]));
    this.getItemsByHref(doc.body).forEach((item, href) => {
      const summary = summaryByHref.get(href);
      const replacement = summary ? replacements.get(summary.index) : void 0;
      if (!replacement)
        return;
      this.findHeadingLink(item, href)?.setAttribute("href", this.formatVerifiedRedirectHref(href, replacement));
    });
    return this.serializeLikeInput(html, doc);
  }
  formatVerifiedRedirectHref(originalHref, replacement) {
    if (!originalHref.startsWith("/") || originalHref.startsWith("//"))
      return replacement;
    try {
      const url = new URL(replacement);
      return `${url.pathname}${url.search}${url.hash}`;
    } catch (e) {
      return replacement;
    }
  }
  cleanSelectedDescriptionPunctuation(html, summaries, indexes) {
    if (!indexes.size)
      return html;
    const doc = this.parse(html);
    const summaryByHref = new Map(summaries.filter((summary) => indexes.has(summary.index)).map((summary) => [summary.href, summary]));
    this.getItemsByHref(doc.body).forEach((item, href) => {
      if (!summaryByHref.has(href))
        return;
      const description = item.querySelector("p");
      if (description)
        cleanDoormatElementTrailingPunctuation(description);
    });
    return this.serializeLikeInput(html, doc);
  }
  cleanAllPunctuation(html) {
    const doc = this.parse(html);
    cleanAllDoormatTrailingPunctuation(doc);
    return this.serializeLikeInput(html, doc);
  }
  buildFeatureRewriteTargets(html, pageUrl, sourceVersion, hrefs) {
    return __async(this, null, function* () {
      const doc = this.parse(html);
      const paragraphs = Array.from(doc.body.querySelectorAll(".gc-features p"));
      if (!paragraphs.length)
        return [];
      const featureTexts = yield this.featurePlaceholderTexts();
      const links = paragraphs.filter((description) => this.isFeaturePlaceholder(description, featureTexts)).map((description) => this.featureLinkForDescription(description)).filter((link) => !!link && (!hrefs || hrefs.has(link.getAttribute("href") ?? "")));
      return Promise.all(links.map((link) => __async(this, null, function* () {
        return {
          href: link.getAttribute("href") ?? "",
          linkText: this.cleanText(link.textContent),
          destination: yield this.analysis.buildDestinationRewriteContext(link.getAttribute("href") ?? "", pageUrl, sourceVersion)
        };
      })));
    });
  }
  applyFeatureRewriteToPage(originalHtml, rewriteHtml, targets) {
    if (!targets.length)
      return originalHtml;
    const originalDoc = this.parse(originalHtml);
    const rewriteDoc = this.parse(rewriteHtml);
    for (const target of targets) {
      const originalLink = this.findFeatureLinkByHref(originalDoc, target.href);
      const rewrittenLink = this.findFeatureLinkByHref(rewriteDoc, target.href);
      const originalDescription = originalLink ? this.featureDescriptionForLink(originalLink) : null;
      const rewrittenDescription = rewrittenLink ? this.featureDescriptionForLink(rewrittenLink) : null;
      const originalText = this.cleanText(originalDescription?.textContent);
      const rewrittenText = this.cleanFeatureDescriptionPunctuation(this.cleanText(rewrittenDescription?.textContent), target.href);
      if (!originalDescription || !rewrittenText || rewrittenText === originalText)
        continue;
      originalDescription.textContent = rewrittenText;
      originalDescription.removeAttribute(MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_ATTRIBUTE);
    }
    return this.serializeLikeInput(originalHtml, originalDoc);
  }
  cleanFeatureDescriptionPunctuation(description, href) {
    const repaired = description.replace(/[.!?;:,…]+$/u, "").trimEnd();
    if (repaired !== description)
      this.debugLog("Removed trailing feature description punctuation", { href });
    return repaired;
  }
  featureLinkForDescription(description) {
    return description.closest(".well, .col-sm-6, .col-lg-4")?.querySelector("h2 a[href], h3 a[href]") ?? null;
  }
  featurePlaceholderTexts() {
    return __async(this, null, function* () {
      const key = MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_KEY;
      const texts = yield Promise.all(["en", "fr"].map((language) => __async(this, null, function* () {
        const cached = this.translate.getTranslations(language)?.[key];
        if (typeof cached === "string")
          return this.cleanText(cached);
        try {
          const loaded = yield firstValueFrom(this.translate.reloadLang(language));
          const value = loaded[key];
          return typeof value === "string" ? this.cleanText(value) : "";
        } catch (e) {
          return "";
        }
      })));
      return new Set(texts.filter(Boolean));
    });
  }
  isFeaturePlaceholder(paragraph, texts) {
    return paragraph.getAttribute(MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_ATTRIBUTE) === MISSING_FEATURE_DESCRIPTION_PLACEHOLDER_VALUE || texts.has(this.getDescriptionTextWithoutFieldflow(paragraph));
  }
  featureDescriptionForLink(link, placeholderTexts) {
    const card = link.closest(".well, .col-sm-6, .col-lg-4");
    if (!card)
      return null;
    const paragraphs = Array.from(card.querySelectorAll("p"));
    return (placeholderTexts && paragraphs.find((paragraph) => this.isFeaturePlaceholder(paragraph, placeholderTexts))) ?? paragraphs[0] ?? null;
  }
  findFeatureLinkByHref(doc, href) {
    return Array.from(doc.body.querySelectorAll(".gc-features h2 a[href], .gc-features h3 a[href]")).find((link) => link.getAttribute("href") === href) ?? null;
  }
  applyRewriteToPage(originalHtml, rewriteHtml, summaries, authorizedIndexes) {
    const originalDoc = this.parse(originalHtml);
    const rewriteDoc = this.parse(rewriteHtml);
    const rewrittenItems = this.getItemsByHref(rewriteDoc.body);
    if (!rewrittenItems.size)
      throw new Error("The model response did not contain recognizable topic doormat items.");
    const summaryByHref = new Map(summaries.map((summary) => [summary.href, summary]));
    this.getItemsByHref(originalDoc.body).forEach((originalItem, href) => {
      const summary = summaryByHref.get(href);
      const rewrittenItem = rewrittenItems.get(href);
      if (!summary || !authorizedIndexes.has(summary.index) || !rewrittenItem)
        return;
      this.patchItem(originalDoc, originalItem, rewrittenItem, href);
    });
    return this.serializeLikeInput(originalHtml, originalDoc);
  }
  patchItem(doc, originalItem, rewrittenItem, href) {
    const originalLink = this.findHeadingLink(originalItem, href);
    const rewrittenLink = this.findHeadingLink(rewrittenItem, href);
    if (originalLink && rewrittenLink)
      originalLink.textContent = this.cleanText(rewrittenLink.textContent);
    const rewrittenDescription = rewrittenItem.querySelector("p");
    if (!rewrittenDescription)
      return;
    let originalDescription = originalItem.querySelector("p");
    if (!originalDescription) {
      const heading = originalLink?.closest("h2, h3");
      if (!heading)
        return;
      originalDescription = doc.createElement("p");
      heading.insertAdjacentElement("afterend", originalDescription);
    }
    const fieldflow = originalDescription.querySelector(".wb-fieldflow");
    const rewrittenText = this.getDescriptionTextWithoutFieldflow(rewrittenDescription);
    if (!fieldflow) {
      originalDescription.textContent = rewrittenText;
      originalDescription.removeAttribute(MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_ATTRIBUTE);
      return;
    }
    const fieldflowContainer = Array.from(originalDescription.childNodes).find((node) => node === fieldflow || node instanceof Element && node.contains(fieldflow));
    if (!fieldflowContainer)
      return;
    while (originalDescription.firstChild && originalDescription.firstChild !== fieldflowContainer) {
      originalDescription.firstChild.remove();
    }
    originalDescription.insertBefore(doc.createTextNode(rewrittenText ? `${rewrittenText} ` : ""), fieldflowContainer);
    originalDescription.removeAttribute(MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_ATTRIBUTE);
  }
  getDescriptionTextWithoutFieldflow(description) {
    const clone = description.cloneNode(true);
    clone.querySelectorAll(".wb-fieldflow").forEach((fieldflow) => fieldflow.remove());
    return this.cleanText(clone.textContent);
  }
  preserveUnauthorizedLinkText(html, summaries, allowedIndexes) {
    const doc = this.parse(html);
    const summaryByHref = new Map(summaries.map((summary) => [summary.href, summary]));
    this.getItemsByHref(doc.body).forEach((item, href) => {
      const summary = summaryByHref.get(href);
      if (!summary || allowedIndexes.has(summary.index))
        return;
      const link = this.findHeadingLink(item, href);
      if (link)
        link.textContent = summary.linkText;
    });
    return this.serializeLikeInput(html, doc);
  }
  getRequiredAcronymIntroductions(html, summaries, affectedIndexes) {
    const snapshots = this.getSnapshots(html, summaries);
    const required = /* @__PURE__ */ new Map();
    for (let position = 0; position < summaries.length; position += 1) {
      const summary = summaries[position];
      if (!affectedIndexes.has(summary.index))
        continue;
      const snapshot = snapshots.get(summary.index);
      if (!snapshot)
        continue;
      const introductions = this.extractParentheticalAcronyms(snapshot.linkText);
      const laterText = summaries.slice(position + 1).map((laterSummary) => {
        const later = snapshots.get(laterSummary.index);
        return later ? `${later.linkText} ${later.description}` : "";
      }).join(" ");
      const dependedOn = introductions.filter((acronym) => this.hasAcronymOnlyUse(laterText, acronym));
      if (dependedOn.length)
        required.set(summary.index, dependedOn);
    }
    return required;
  }
  restoreRequiredAcronymIntroductions(html, originalHtml, summaries, required) {
    if (!required.size)
      return html;
    const doc = this.parse(html);
    const originalDoc = this.parse(originalHtml);
    const currentItems = this.getItemsByHref(doc.body);
    const originalItems = this.getItemsByHref(originalDoc.body);
    const restored = {};
    for (const summary of summaries) {
      const acronyms = required.get(summary.index);
      if (!acronyms?.length)
        continue;
      const currentItem = currentItems.get(summary.href);
      const originalItem = originalItems.get(summary.href);
      if (!currentItem || !originalItem)
        continue;
      const currentLink = this.findHeadingLink(currentItem, summary.href);
      const originalLink = this.findHeadingLink(originalItem, summary.href);
      if (!currentLink || !originalLink)
        continue;
      for (const acronym of acronyms) {
        if (this.extractParentheticalAcronyms(this.cleanText(currentLink.textContent)).includes(acronym))
          continue;
        const originalText = this.cleanText(originalLink.textContent);
        const parenthetical = new RegExp(`\\s*\\(${this.escapeRegExp(acronym)}\\)`, "u");
        const originalBase = this.cleanText(originalText.replace(parenthetical, ""));
        const currentText = this.cleanText(currentLink.textContent);
        currentLink.textContent = currentText.localeCompare(originalBase, void 0, { sensitivity: "base" }) === 0 ? `${currentText} (${acronym})` : originalText;
        (restored[summary.index] ??= []).push(acronym);
      }
    }
    if (Object.keys(restored).length)
      this.debugLog("Doormat rewrite restored required acronym introductions", { restored });
    return this.serializeLikeInput(html, doc);
  }
  extractParentheticalAcronyms(value) {
    return [...value.matchAll(/\(([A-ZÀ-ÖØ-Þ]{2,}(?:[&/][A-ZÀ-ÖØ-Þ]{2,})*)\)/gu)].map((match) => match[1]);
  }
  hasAcronymOnlyUse(value, acronym) {
    const escaped = this.escapeRegExp(acronym);
    const withoutIntroductions = value.replace(new RegExp(`\\(\\s*${escaped}\\s*\\)`, "gu"), "");
    return new RegExp(`(^|[^\\p{L}\\p{N}])${escaped}(?=$|[^\\p{L}\\p{N}])`, "u").test(withoutIntroductions);
  }
  escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  restoreFrozenDoormats(html, originalHtml, summaries, frozenIndexes) {
    if (!frozenIndexes.size)
      return html;
    const doc = this.parse(html);
    const originalDoc = this.parse(originalHtml);
    const originalItems = this.getItemsByHref(originalDoc.body);
    const frozenHrefs = new Set(summaries.filter((summary) => frozenIndexes.has(summary.index)).map((summary) => summary.href));
    this.getItemsByHref(doc.body).forEach((item, href) => {
      const originalItem = originalItems.get(href);
      if (!frozenHrefs.has(href) || !originalItem)
        return;
      item.replaceWith(doc.importNode(originalItem, true));
    });
    return this.serializeLikeInput(html, doc);
  }
  getAcronymLengthExceptionIndexes(issues, summaries, requiredIndexes, requiredAcronymIntroductions) {
    return new Set(Array.from(requiredIndexes).filter((index) => {
      const summary = summaries.find((item) => item.index === index);
      if (!summary || summary.linkTextCharacterCount > 75 || !requiredAcronymIntroductions.has(index))
        return false;
      const requiredIssues = issues.filter((issue) => issue.issueId !== "description-too-long" && this.getAffectedIndexes([issue], summaries).has(index));
      return requiredIssues.length > 0 && requiredIssues.every((issue) => issue.issueId === "link-name-too-long");
    }));
  }
  getRequiredChangeIndexes(issues, summaries) {
    const required = /* @__PURE__ */ new Set();
    for (const issue of issues) {
      if (issue.issueId === "description-too-long")
        continue;
      this.getAffectedIndexes([issue], summaries).forEach((index) => required.add(index));
    }
    return required;
  }
  getUnchangedIndexes(beforeHtml, afterHtml, required, summaries) {
    const before = this.getSnapshots(beforeHtml, summaries);
    const after = this.getSnapshots(afterHtml, summaries);
    return new Set(Array.from(required).filter((index) => {
      const previous = before.get(index);
      const next = after.get(index);
      return !!previous && !!next && previous.linkText === next.linkText && previous.description === next.description;
    }));
  }
  getTerminologyViolationIndexes(beforeHtml, afterHtml, indexes, summaries, terminologyEntries) {
    const before = this.getSnapshots(beforeHtml, summaries);
    const after = this.getSnapshots(afterHtml, summaries);
    return new Set(Array.from(indexes).filter((index) => {
      const previous = before.get(index);
      const next = after.get(index);
      if (!previous || !next)
        return false;
      const source = `${previous.linkText} ${previous.description}`;
      const output2 = `${next.linkText} ${next.description}`;
      return findCraTerminologyViolations(source, output2, terminologyEntries).length > 0;
    }));
  }
  ensureTerminologyTranslationsLoaded(language) {
    return __async(this, null, function* () {
      const probeKey = CraTerminologyEntries.find((entry) => entry.language === language)?.termKey;
      if (!probeKey)
        return;
      const translations = this.translate.getTranslations(language);
      if (translations && Object.prototype.hasOwnProperty.call(translations, probeKey))
        return;
      yield firstValueFrom(this.translate.reloadLang(language));
    });
  }
  getSnapshots(html, summaries) {
    const doc = this.parse(html);
    const summaryByHref = new Map(summaries.map((summary) => [summary.href, summary]));
    const snapshots = /* @__PURE__ */ new Map();
    this.getItemsByHref(doc.body).forEach((item, href) => {
      const summary = summaryByHref.get(href);
      if (!summary)
        return;
      snapshots.set(summary.index, {
        linkText: this.cleanText(this.findHeadingLink(item, href)?.textContent),
        description: this.cleanText(item.querySelector("p")?.textContent)
      });
    });
    return snapshots;
  }
  limitIssuesToIndexes(issues, indexes, summaries) {
    return issues.flatMap((issue) => {
      const affected = Array.from(this.getAffectedIndexes([issue], summaries)).filter((index) => indexes.has(index));
      if (!affected.length)
        return [];
      return [__spreadProps(__spreadValues({}, issue), { affectedDoormatIndexes: affected })];
    });
  }
  excludeIndexes(issues, excluded, summaries) {
    if (!excluded.size)
      return issues;
    return issues.flatMap((issue) => {
      const affected = Array.from(this.getAffectedIndexes([issue], summaries)).filter((index) => !excluded.has(index));
      if (!affected.length)
        return [];
      return [__spreadProps(__spreadValues({}, issue), { doormatIndex: affected.length === 1 ? affected[0] : issue.doormatIndex, affectedDoormatIndexes: affected })];
    });
  }
  getAffectedIndexes(issues, summaries) {
    const indexes = /* @__PURE__ */ new Set();
    for (const issue of issues) {
      if (typeof issue.doormatIndex === "number")
        indexes.add(issue.doormatIndex);
      issue.affectedDoormatIndexes.forEach((index) => indexes.add(index));
      if (issue.rowType === "section" && !issue.affectedDoormatIndexes.length) {
        summaries.filter((summary) => summary.sectionIndex === issue.sectionIndex).forEach((summary) => indexes.add(summary.index));
      }
    }
    return indexes;
  }
  getItemsByHref(root) {
    const items = /* @__PURE__ */ new Map();
    Array.from(root.querySelectorAll(".gc-srvinfo h2 a[href], .gc-srvinfo h3 a[href]")).forEach((link) => {
      const href = link.getAttribute("href")?.trim();
      if (!href || items.has(href))
        return;
      const item = this.findItem(link);
      if (item)
        items.set(href, item);
    });
    return items;
  }
  findItem(link) {
    const section = link.closest(".gc-srvinfo");
    if (!section)
      return null;
    const column = link.closest(".col-lg-4, .col-md-6, .col-sm-6, .col-md-12");
    if (column)
      return column;
    let current = link.parentElement;
    while (current && current !== section) {
      if (current.tagName.toLowerCase() === "section")
        return current;
      current = current.parentElement;
    }
    return null;
  }
  findHeadingLink(item, href) {
    return Array.from(item.querySelectorAll("h2 a[href], h3 a[href]")).find((link) => link.getAttribute("href")?.trim() === href) ?? null;
  }
  extractRewriteHtml(raw) {
    const stripped = raw.trim().replace(/^```(?:html|json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    if (stripped.startsWith("<"))
      return stripped;
    try {
      const parsed = JSON.parse(stripped);
      for (const key of ["full_updated_html", "fullUpdatedHtml", "rewritten_doormat_set_html", "rewrittenDoormatSetHtml", "updated_html", "updatedHtml"]) {
        if (typeof parsed[key] === "string")
          return parsed[key];
      }
      if (Array.isArray(parsed["doormats"])) {
        const fragments = parsed["doormats"].map((item) => item && typeof item === "object" ? item["updated_html"] ?? item["updatedHtml"] : "").filter((item) => typeof item === "string");
        if (fragments.length)
          return fragments.join("\n");
      }
    } catch (e) {
      return stripped;
    }
    return stripped;
  }
  hasCurrentTemplate(html) {
    return this.parse(html).querySelector(".gc-srvinfo") !== null;
  }
  parse(html) {
    return new DOMParser().parseFromString(html, "text/html");
  }
  serializeLikeInput(originalHtml, doc) {
    if (/<html[\s>]/i.test(originalHtml)) {
      const doctype = originalHtml.trimStart().toLowerCase().startsWith("<!doctype") ? "<!doctype html>\n" : "";
      return `${doctype}${doc.documentElement.outerHTML}`;
    }
    if (/<body[\s>]/i.test(originalHtml))
      return doc.body.outerHTML;
    return doc.body.innerHTML;
  }
  cleanText(value) {
    return (value ?? "").replace(/\s+/g, " ").trim();
  }
  static \u0275fac = function DoormatRewriteOrchestratorService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DoormatRewriteOrchestratorService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DoormatRewriteOrchestratorService, factory: _DoormatRewriteOrchestratorService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoormatRewriteOrchestratorService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/components/compare/compare-ai.service.ts
var CompareAiService = class _CompareAiService {
  router = inject(Router);
  messageService = inject(MessageService);
  translate = inject(TranslateService);
  projectState = inject(ProjectStateService);
  projectCache = inject(ProjectCacheService);
  compareService = inject(CompareService);
  openRouterService = inject(OpenRouterService);
  alertService = inject(AlertService);
  alertRewriteOrchestrator = inject(AlertRewriteOrchestratorService);
  doormatAnalysis = inject(DoormatAnalysisService);
  doormatRewriteOrchestrator = inject(DoormatRewriteOrchestratorService);
  userDefinedPrompt = signal("", ...ngDevMode ? [{ debugName: "userDefinedPrompt" }] : (
    /* istanbul ignore next */
    []
  ));
  staleDoormatRequest = signal(null, ...ngDevMode ? [{ debugName: "staleDoormatRequest" }] : (
    /* istanbul ignore next */
    []
  ));
  staleDoormatWarning = this.staleDoormatRequest.asReadonly();
  dismissStaleDoormatWarning() {
    this.staleDoormatRequest.set(null);
  }
  continueDoormatRewrite(choice) {
    return __async(this, null, function* () {
      const request = this.staleDoormatWarning();
      this.dismissStaleDoormatWarning();
      if (!request || request.path !== this.compareService.selectedPage() || this.compareService.selectedPrompt() !== "Doormats" || this.compareService.hasChanges() || choice === "selected" && !request.canUseSelections)
        return;
      const sameDrafts = request.drafts.every(({ path, html }) => (path === request.path ? this.compareService.modifiedHtml()?.html : this.projectCache.getPageEdit(path)?.modifiedHtml.html) === html);
      yield this.sendToAI(sameDrafts ? choice : void 0);
    });
  }
  sendToAI(staleChoice) {
    return __async(this, null, function* () {
      const initialBefore = this.compareService.originalHtml();
      const initialAfter = this.compareService.modifiedHtml();
      if (!initialBefore || !initialAfter)
        return;
      const pagePath = this.compareService.selectedPage();
      const previousStatus = this.projectCache.getAiJobStatus(pagePath);
      if (!pagePath || previousStatus === "pending" || this.staleDoormatWarning())
        return;
      const promptKey = this.compareService.selectedPrompt();
      if (promptKey === "Doormats" && this.projectCache.getPageEdit(pagePath)?.doormatReviewSourceHash) {
        this.messageService.add({ severity: "warn", summary: this.translate.instant("doormatRewrite.finishReview") });
        return;
      }
      this.projectCache.setAiJobStatus(pagePath, "pending");
      const selectedTense = this.compareService.selectedTense();
      const basePrompt = PagePrompts[PagePromptKey[promptKey]];
      const prompt = promptKey === "Tense" ? __spreadProps(__spreadValues({}, basePrompt), {
        task: getPromptTaskText(basePrompt.task).replace("{{TARGET_TENSE}}", selectedTense)
      }) : promptKey === "User" ? __spreadProps(__spreadValues({}, basePrompt), {
        task: this.userDefinedPrompt()
      }) : basePrompt;
      try {
        let response;
        let fallbackCount = 0;
        let frozenDoormatIndexes = [];
        let unchangedDoormatIndexes = [];
        let filledPairedPlaceholders = false;
        let doormatReviewSourceHash = null;
        if (promptKey === "AlertRewrite") {
          ({ response, fallbackCount } = yield this.generateAlertPromptResponse(pagePath, initialAfter));
        } else if (promptKey === "Doormats") {
          const paired = yield this.generatePairedDoormatResponse(pagePath, initialAfter, staleChoice);
          if (paired === void 0) {
            this.restoreJobStatus(pagePath, previousStatus);
            return;
          }
          if (paired) {
            response = paired.response;
            filledPairedPlaceholders = paired.placeholdersFilled;
            doormatReviewSourceHash = paired.reviewSourceHash;
          } else {
            const single = yield this.generateDoormatPromptResponse(pagePath, initialAfter, staleChoice);
            if (!single) {
              this.restoreJobStatus(pagePath, previousStatus);
              return;
            }
            ({ response, frozenDoormatIndexes, unchangedDoormatIndexes } = single);
            if (response !== initialAfter.html)
              doormatReviewSourceHash = hashString(initialAfter.html);
          }
        } else {
          response = yield this.openRouterService.getTextFromAI(prompt, JSON.stringify(initialAfter.html), this.compareService.selectedModel());
        }
        const cached = this.projectCache.getPageEdit(pagePath);
        const latestBefore = cached?.originalHtml ?? initialBefore;
        const latestAfter = cached?.modifiedHtml ?? initialAfter;
        const newAfter = __spreadProps(__spreadValues({}, latestAfter), { html: response, edited: true });
        this.projectCache.updatePageEdit(pagePath, latestBefore, latestAfter, latestBefore, newAfter, doormatReviewSourceHash);
        const isEditActive = isActive(AidaLinks.ProjectEdit, this.router);
        if (this.compareService.selectedPage() === pagePath && isEditActive()) {
          const updated = this.projectCache.getPageEdit(pagePath);
          if (updated) {
            this.compareService.originalHtml.set(updated.originalHtml);
            this.compareService.modifiedHtml.set(updated.modifiedHtml);
          }
        }
        this.projectCache.setAiJobStatus(pagePath, "done");
        this.messageService.add({
          severity: "success",
          summary: this.translate.instant("aiJob.done.summary"),
          detail: filledPairedPlaceholders ? this.translate.instant("doormatRewrite.pairedPlaceholdersFilled") : this.translate.instant("aiJob.done.detail", { page: this.getPageLabel(pagePath) }),
          life: 5e3
        });
        this.setAdditionalMessages(fallbackCount, frozenDoormatIndexes, unchangedDoormatIndexes);
      } catch (error) {
        console.warn(`AI call failed`, error);
        this.projectCache.setAiJobStatus(pagePath, "error");
        this.messageService.add({
          severity: "error",
          summary: this.translate.instant("aiJob.error.summary"),
          detail: this.translate.instant("aiJob.error.detail", { page: this.getPageLabel(pagePath) }),
          sticky: true
        });
        return;
      }
    });
  }
  restoreJobStatus(path, status) {
    if (status)
      this.projectCache.setAiJobStatus(path, status);
    else
      this.projectCache.clearAiJobStatus(path);
  }
  retainedDoormatSelections(activePath, drafts, choice) {
    const reports = drafts.map((draft) => __spreadProps(__spreadValues({}, draft), { report: this.doormatAnalysis.getRetainedAnalysis(draft.html, draft.path) }));
    if (choice === "refresh" || reports.some(({ report }) => !report))
      return void 0;
    const current = reports.every(({ html, report }, index) => {
      if (reports.length === 1)
        return report?.isCurrent;
      return report?.analyzedHtmlHash === hashString(html) && report.analyzedCounterpartHtmlHash === hashString(reports[1 - index].html);
    });
    if (current)
      return new Map(reports.map(({ path, report }) => [path, report.issues]));
    const selections = reports.map(({ path, html, url, report }) => [path, this.doormatAnalysis.getIssuesForSavedRewrite(html, report, url)]);
    const canUseSelections = selections.every(([, issues]) => issues !== null);
    if (choice === "selected" && canUseSelections)
      return new Map(selections.map(([path, issues]) => [path, issues]));
    this.staleDoormatRequest.set({ path: activePath, canUseSelections, drafts: drafts.map(({ path, html }) => ({ path, html })) });
    return null;
  }
  /** Get page label for toast messages */
  getPageLabel(path) {
    const lang = this.projectCache.uiLang();
    const tree = this.projectState.getProjectTree();
    const node = this.projectState.findNodeByPath(tree, path, lang);
    return node?.data?.prototype?.[lang]?.h1 || path;
  }
  /** Adjust alert rewrites using results of alert recommendations prompt */
  generateAlertPromptResponse(pagePath, initialAfter) {
    return __async(this, null, function* () {
      const selectedPageLanguage = this.projectCache.selectedLang();
      if (this.alertService.getRetainedAnalysis(initialAfter.html, pagePath) === null) {
        yield this.alertService.analyze(initialAfter.html, pagePath, this.compareService.selectedModel());
      }
      const selectedAlertIssues = this.alertService.getSelectedIssues(initialAfter.html, pagePath);
      const rewriteResult = yield this.alertRewriteOrchestrator.generateRecommendations({
        html: initialAfter.html,
        issues: selectedAlertIssues,
        preferredModel: this.compareService.selectedModel(),
        includeExamples: true,
        useCompactAlertsPageContext: true,
        forceLocalRepairForTesting: false,
        contentLanguage: selectedPageLanguage === "en" || selectedPageLanguage === "fr" ? selectedPageLanguage : void 0
      });
      return { response: rewriteResult.formattedHtml, fallbackCount: rewriteResult.fallbackNotices.length };
    });
  }
  /** Adjust doormat rewrites using results of doormats recommendations prompt */
  generatePairedDoormatResponse(pagePath, active, staleChoice) {
    return __async(this, null, function* () {
      const paths = this.projectState.getBothPaths(pagePath);
      if (!paths?.en || !paths.fr || paths.en === paths.fr)
        return null;
      const english = paths.en === pagePath;
      if (!english && paths.fr !== pagePath)
        return null;
      const otherPath = english ? paths.fr : paths.en;
      const other = this.projectCache.getPageEdit(otherPath);
      if (other?.doormatReviewSourceHash) {
        this.messageService.add({ severity: "warn", summary: this.translate.instant("doormatRewrite.finishPairedReview") });
        return void 0;
      }
      const enPlan = this.projectState.getTopicPagePlan(paths.en);
      const frPlan = this.projectState.getTopicPagePlan(paths.fr);
      if (!other?.modifiedHtml.html)
        return null;
      if (this.projectCache.getAiJobStatus(otherPath) === "pending")
        throw new Error("The paired draft already has an AI job in progress.");
      const model2 = this.compareService.selectedModel();
      const sources = { en: english ? active : other.modifiedHtml, fr: english ? other.modifiedHtml : active };
      const plans = {
        en: enPlan ?? { rootUrl: generateUrl(paths.en, "live"), sections: [] },
        fr: frPlan ?? { rootUrl: generateUrl(paths.fr, "live"), sections: [] }
      };
      const previousOtherStatus = this.projectCache.getAiJobStatus(otherPath);
      this.projectCache.setAiJobStatus(otherPath, "pending");
      try {
        const placeholders = yield this.doormatRewriteOrchestrator.generatePairedPlaceholders({ html: sources.en.html, plan: plans.en }, { html: sources.fr.html, plan: plans.fr }, model2);
        const snapshot = (language, html) => ({
          path: paths[language],
          html,
          url: sources[language].url ?? plans[language].rootUrl,
          version: sources[language].version
        });
        let result = placeholders;
        if (!placeholders) {
          const drafts = { en: snapshot("en", sources.en.html), fr: snapshot("fr", sources.fr.html) };
          const retained = this.retainedDoormatSelections(pagePath, [drafts.en, drafts.fr], staleChoice);
          if (retained === null)
            return void 0;
          const issues = retained ? { en: retained.get(paths.en), fr: retained.get(paths.fr) } : yield this.doormatAnalysis.analyzePairedDrafts(drafts, model2, staleChoice === "refresh");
          result = yield this.doormatRewriteOrchestrator.generatePairedRepairs({
            en: { html: sources.en.html, plan: plans.en, issues: issues.en },
            fr: { html: sources.fr.html, plan: plans.fr, issues: issues.fr }
          }, model2);
        }
        if (!result)
          return null;
        const latestOther = this.projectCache.getPageEdit(otherPath);
        const latestActive = this.projectCache.getPageEdit(pagePath);
        if (!latestOther || latestOther.modifiedHtml.html !== other.modifiedHtml.html || latestActive && latestActive.modifiedHtml.html !== active.html) {
          throw new Error("A paired draft changed during bilingual doormat processing.");
        }
        const otherHtml = english ? result.fr : result.en;
        if (otherHtml !== other.modifiedHtml.html) {
          this.projectCache.updatePageEdit(otherPath, other.originalHtml, other.modifiedHtml, other.originalHtml, __spreadProps(__spreadValues({}, other.modifiedHtml), { html: otherHtml, edited: true }), placeholders ? null : hashString(other.modifiedHtml.html));
        }
        if (result.unresolved) {
          this.messageService.add({
            severity: "warn",
            summary: this.translate.instant("doormatRewrite.pairedUnresolvedSummary"),
            detail: this.translate.instant(placeholders ? "doormatRewrite.pairedUnresolved" : "doormatRewrite.pairedRepairUnresolved", { count: result.unresolved })
          });
        }
        const response = english ? result.en : result.fr;
        return {
          response,
          placeholdersFilled: !!placeholders && !placeholders.unresolved,
          reviewSourceHash: !placeholders && response !== active.html ? hashString(active.html) : null
        };
      } finally {
        this.restoreJobStatus(otherPath, previousOtherStatus);
      }
    });
  }
  generateDoormatPromptResponse(pagePath, initialAfter, staleChoice) {
    return __async(this, null, function* () {
      const retained = this.retainedDoormatSelections(pagePath, [{ path: pagePath, html: initialAfter.html, url: initialAfter.url }], staleChoice);
      if (retained === null)
        return null;
      const issues = retained?.get(pagePath) ?? (yield this.doormatAnalysis.analyze(initialAfter.html, pagePath, initialAfter.url, this.compareService.selectedModel(), true, initialAfter.version));
      const rewriteResult = yield this.doormatRewriteOrchestrator.generateRecommendations({
        html: initialAfter.html,
        issues,
        preferredModel: this.compareService.selectedModel(),
        pageUrl: initialAfter.url,
        sourceVersion: initialAfter.version,
        includeExamples: true
      });
      return { response: rewriteResult.formattedHtml, frozenDoormatIndexes: rewriteResult.frozenBrokenLinkIndexes, unchangedDoormatIndexes: rewriteResult.unchangedRequiredIndexes };
    });
  }
  /** Set any additional toast messages other that basic success & failure messages */
  setAdditionalMessages(fallbackCount, frozenDoormatIndexes, unchangedDoormatIndexes) {
    if (fallbackCount) {
      this.messageService.add({
        severity: "warn",
        summary: this.translate.instant("alertRewrite.fallback.summary"),
        detail: this.translate.instant("alertRewrite.fallback.detail", { count: fallbackCount }),
        life: 8e3
      });
    }
    if (frozenDoormatIndexes?.length) {
      this.messageService.add({
        severity: "warn",
        summary: this.translate.instant("doormatRewrite.frozen.summary"),
        detail: this.translate.instant("doormatRewrite.frozen.detail", { indexes: frozenDoormatIndexes.join(", ") }),
        life: 8e3
      });
    }
    if (unchangedDoormatIndexes?.length) {
      this.messageService.add({
        severity: "warn",
        summary: this.translate.instant("doormatRewrite.unchanged.summary"),
        detail: this.translate.instant("doormatRewrite.unchanged.detail", { indexes: unchangedDoormatIndexes.join(", ") }),
        life: 8e3
      });
    }
  }
  static \u0275fac = function CompareAiService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CompareAiService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CompareAiService, factory: _CompareAiService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CompareAiService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/components/compare/compare-ai-options/compare-ai-options.component.ts
var _c07 = () => ["1"];
var _c15 = () => ({ width: "50vw" });
var _c25 = () => ({ "1199px": "75vw", "575": "90vw" });
var _c34 = () => ({ $implicit: "before" });
var _c42 = () => ({ $implicit: "after" });
var _forTrack04 = ($index, $item) => $item["value"];
var _forTrack13 = ($index, $item) => $item.value;
function CompareAiOptionsComponent_Conditional_12_For_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "p-radiobutton", 16);
    \u0275\u0275listener("ngModelChange", function CompareAiOptionsComponent_Conditional_12_For_12_Template_p_radiobutton_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.compareService.selectedTask.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 17);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const task_r5 = ctx.$implicit;
    const \u0275$index_37_r6 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("inputId", "task" + \u0275$index_37_r6)("ngModel", ctx_r2.compareService.selectedTask())("value", task_r5["value"]);
    \u0275\u0275advance();
    \u0275\u0275property("for", "task" + \u0275$index_37_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(task_r5.label);
  }
}
function CompareAiOptionsComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-accordion-panel", 5)(1, "p-accordion-header");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p-accordion-content")(5, "div", 12)(6, "p", 13);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p-button", 14);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275listener("click", function CompareAiOptionsComponent_Conditional_12_Template_p_button_click_9_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.showTaskHelp = true);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(11, CompareAiOptionsComponent_Conditional_12_For_12_Template, 4, 5, "div", 15, _forTrack04);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "compare.aiOptions.comparison.header"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 5, "compare.aiOptions.comparison.description"));
    \u0275\u0275advance(2);
    \u0275\u0275property("pTooltip", \u0275\u0275pipeBind1(10, 7, "common.help"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.tasks);
  }
}
function CompareAiOptionsComponent_Conditional_18_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function CompareAiOptionsComponent_Conditional_18_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function CompareAiOptionsComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 18);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p-fieldset", 19);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275template(5, CompareAiOptionsComponent_Conditional_18_ng_container_5_Template, 1, 0, "ng-container", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p-fieldset", 19);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275template(8, CompareAiOptionsComponent_Conditional_18_ng_container_8_Template, 1, 0, "ng-container", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const prompt_r7 = \u0275\u0275reference(32);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 7, "compare.aiOptions.prompts.description"));
    \u0275\u0275advance(2);
    \u0275\u0275property("legend", \u0275\u0275pipeBind1(4, 9, "common.before"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", prompt_r7)("ngTemplateOutletContext", \u0275\u0275pureFunction0(13, _c34));
    \u0275\u0275advance();
    \u0275\u0275property("legend", \u0275\u0275pipeBind1(7, 11, "common.after"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", prompt_r7)("ngTemplateOutletContext", \u0275\u0275pureFunction0(14, _c42));
  }
}
function CompareAiOptionsComponent_Conditional_19_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function CompareAiOptionsComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 18);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, CompareAiOptionsComponent_Conditional_19_ng_container_3_Template, 1, 0, "ng-container", 20);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const prompt_r7 = \u0275\u0275reference(32);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 3, "compare.aiOptions.prompt.description"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", prompt_r7)("ngTemplateOutletContext", \u0275\u0275pureFunction0(5, _c42));
  }
}
function CompareAiOptionsComponent_Conditional_20_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "p-radiobutton", 16);
    \u0275\u0275listener("ngModelChange", function CompareAiOptionsComponent_Conditional_20_For_5_Template_p_radiobutton_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.compareService.selectedTense.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 17);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tense_r9 = ctx.$implicit;
    const \u0275$index_88_r10 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("inputId", "tense" + \u0275$index_88_r10)("ngModel", ctx_r2.compareService.selectedTense())("value", tense_r9["value"]);
    \u0275\u0275advance();
    \u0275\u0275property("for", "tense" + \u0275$index_88_r10);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(tense_r9.label);
  }
}
function CompareAiOptionsComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "p", 18);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(4, CompareAiOptionsComponent_Conditional_20_For_5_Template, 4, 5, "div", 15, _forTrack04);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "compare.aiOptions.prompt.tense"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.tenses);
  }
}
function CompareAiOptionsComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "p-iftalabel")(2, "textarea", 21);
    \u0275\u0275listener("ngModelChange", function CompareAiOptionsComponent_Conditional_21_Template_textarea_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.compareAiService.userDefinedPrompt.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "label", 22);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.compareAiService.userDefinedPrompt());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, "compare.aiOptions.prompt.user"));
  }
}
function CompareAiOptionsComponent_Conditional_27_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function CompareAiOptionsComponent_Conditional_27_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function CompareAiOptionsComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 18);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p-fieldset", 19);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275template(5, CompareAiOptionsComponent_Conditional_27_ng_container_5_Template, 1, 0, "ng-container", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p-fieldset", 19);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275template(8, CompareAiOptionsComponent_Conditional_27_ng_container_8_Template, 1, 0, "ng-container", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const model_r12 = \u0275\u0275reference(34);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 7, "compare.aiOptions.models.description"));
    \u0275\u0275advance(2);
    \u0275\u0275property("legend", \u0275\u0275pipeBind1(4, 9, "common.before"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", model_r12)("ngTemplateOutletContext", \u0275\u0275pureFunction0(13, _c34));
    \u0275\u0275advance();
    \u0275\u0275property("legend", \u0275\u0275pipeBind1(7, 11, "common.after"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", model_r12)("ngTemplateOutletContext", \u0275\u0275pureFunction0(14, _c42));
  }
}
function CompareAiOptionsComponent_Conditional_28_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function CompareAiOptionsComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 18);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, CompareAiOptionsComponent_Conditional_28_ng_container_3_Template, 1, 0, "ng-container", 20);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const model_r12 = \u0275\u0275reference(34);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 3, "compare.aiOptions.model.description"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", model_r12)("ngTemplateOutletContext", \u0275\u0275pureFunction0(5, _c42));
  }
}
function CompareAiOptionsComponent_ng_template_31_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "p-radiobutton", 16);
    \u0275\u0275listener("ngModelChange", function CompareAiOptionsComponent_ng_template_31_For_1_Template_p_radiobutton_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.compareService.selectedPrompt.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 17);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const prompt_r14 = ctx.$implicit;
    const \u0275$index_148_r15 = ctx.$index;
    const version_r16 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("inputId", "prompt" + version_r16 + \u0275$index_148_r15)("ngModel", ctx_r2.compareService.selectedPrompt())("value", prompt_r14["value"]);
    \u0275\u0275advance();
    \u0275\u0275classMap(prompt_r14.styleClass);
    \u0275\u0275property("for", "prompt" + version_r16 + \u0275$index_148_r15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(prompt_r14.label);
  }
}
function CompareAiOptionsComponent_ng_template_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, CompareAiOptionsComponent_ng_template_31_For_1_Template, 4, 7, "div", 15, _forTrack04);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r2.prompts);
  }
}
function CompareAiOptionsComponent_ng_template_33_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24)(1, "p-radiobutton", 16);
    \u0275\u0275listener("ngModelChange", function CompareAiOptionsComponent_ng_template_33_For_4_Template_p_radiobutton_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.compareService.selectedModel.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 17);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const model_r18 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("inputId", "model-" + model_r18)("ngModel", ctx_r2.compareService.selectedModel())("value", model_r18);
    \u0275\u0275advance();
    \u0275\u0275property("for", "model-" + model_r18);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(model_r18);
  }
}
function CompareAiOptionsComponent_ng_template_33_Conditional_5_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "p-radiobutton", 25);
    \u0275\u0275listener("ngModelChange", function CompareAiOptionsComponent_ng_template_33_Conditional_5_For_4_Template_p_radiobutton_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.compareService.selectedModel.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 17);
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "span", 26);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 27);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const model_r20 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("inputId", "model-" + model_r20.value)("ngModel", ctx_r2.compareService.selectedModel())("value", model_r20.value);
    \u0275\u0275advance();
    \u0275\u0275property("for", "model-" + model_r20.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", model_r20.value, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", model_r20.price, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 7, "common.paid"));
  }
}
function CompareAiOptionsComponent_ng_template_33_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, CompareAiOptionsComponent_ng_template_33_Conditional_5_For_4_Template, 9, 9, "div", 15, _forTrack13);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "compare.aiOptions.models.paid"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.paidModels);
  }
}
function CompareAiOptionsComponent_ng_template_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, CompareAiOptionsComponent_ng_template_33_For_4_Template, 4, 5, "div", 24, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275conditionalCreate(5, CompareAiOptionsComponent_ng_template_33_Conditional_5_Template, 5, 3);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, "compare.aiOptions.models.free"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.freeModels);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.admin ? 5 : -1);
  }
}
function CompareAiOptionsComponent_For_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const paragraph_r21 = ctx.$implicit;
    const \u0275$index_193_r22 = ctx.$index;
    \u0275\u0275classProp("mt-0", \u0275$index_193_r22 === 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(paragraph_r21);
  }
}
var CompareAiOptionsComponent = class _CompareAiOptionsComponent {
  compareService = inject(CompareService);
  compareAiService = inject(CompareAiService);
  translate = inject(TranslateService);
  openrouterService = inject(OpenRouterService);
  admin = localStorage.getItem("myOrg")?.toUpperCase() === "ADMIN" ? true : false;
  prod = environment.production;
  /** AI model radio buttons */
  freeModels = AI_FREE_MODELS;
  paidModels = AI_PAID_MODELS;
  /** Task radio buttons */
  get tasks() {
    return [
      { label: this.translate.instant("compare.aiOptions.comparison.option.default"), value: "default" },
      { label: this.translate.instant("compare.aiOptions.comparison.option.prompts"), value: "prompts" },
      { label: this.translate.instant("compare.aiOptions.comparison.option.models"), value: "models" }
    ];
  }
  showTaskHelp = false;
  /** Prompt radio buttons */
  get prompts() {
    return Object.keys(PagePromptKey).map((enumKey) => ({ enumKey, value: PagePromptKey[enumKey] })).filter(({ value }) => !this.prod || PagePrompts[value].available).map(({ enumKey, value }) => ({
      label: this.translate.instant(value),
      value: enumKey,
      styleClass: !PagePrompts[value].available ? "text-red" : ""
    }));
  }
  /** Tense radio buttons */
  get tenses() {
    return [
      { label: this.translate.instant("compare.aiOptions.prompt.tense.past"), value: "past" },
      { label: this.translate.instant("compare.aiOptions.prompt.tense.present"), value: "present" },
      { label: this.translate.instant("compare.aiOptions.prompt.tense.future"), value: "future" }
    ];
  }
  /** User defined prompt input */
  toggleAiDrawer() {
    this.compareService.aiDrawerVisible.update((v) => !v);
  }
  markForTranslation() {
    marker("compare.aiOptions.comparison.help");
  }
  static \u0275fac = function CompareAiOptionsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CompareAiOptionsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CompareAiOptionsComponent, selectors: [["aida-compare-ai-options"]], decls: 40, vars: 40, consts: [["prompt", ""], ["model", ""], [1, "flex", "flex-column", "justify-content-between", "gap-2", "h-full"], [1, "mt-0"], [1, "flex", "flex-column", "gap-3", 3, "multiple", "value"], ["value", "0", 1, "border-1", "border-round", "border-surface"], ["value", "1", 1, "border-1", "border-round", "border-surface"], [1, "ml-5", "mt-2"], ["value", "2", 1, "border-1", "border-round", "border-surface"], ["icon", "pi pi pi-sparkles", "severity", "primary", "styleClass", "w-full min-w-max", 3, "onClick", "label", "loading"], [3, "visibleChange", "visible", "appendTo", "breakpoints", "modal", "header"], [1, "text-color-secondary", 3, "mt-0"], [1, "flex", "flex-row", "align-items-center"], [1, "m-0", "text-color-secondary", "z-2"], ["icon", "pi pi-question-circle", "rounded", "", "severity", "secondary", "styleClass", "p-0 -ml-2 hover:text-primary", "text", "", "tooltipPosition", "top", 3, "click", "pTooltip"], [1, "flex", "flex-row", "align-items-center", "gap-2", "mt-2"], ["size", "large", 3, "ngModelChange", "inputId", "ngModel", "value"], [1, "cursor-pointer", "font-semibold", 3, "for"], [1, "m-0", "text-color-secondary"], [3, "legend"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], ["id", "userPrompt", "autoResize", "true", "fluid", "", "pTextarea", "", "rows", "3", "variant", "outlined", 1, "secondary-outline", "min-h-6rem", 3, "ngModelChange", "ngModel"], ["for", "userPrompt"], [1, "text-color-secondary", "text-sm", "mb-0"], [1, "flex", "flex-row", "align-items-center", "gap-2", "my-2"], [3, "ngModelChange", "inputId", "ngModel", "value"], [1, "text-color-secondary"], [1, "bg-red-50", "text-orange-500", "border-orange-500", "border-1", "border-round-2xl", "px-2", "ml-1"]], template: function CompareAiOptionsComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 2)(1, "div")(2, "p", 3);
      \u0275\u0275text(3);
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p")(6, "strong");
      \u0275\u0275text(7);
      \u0275\u0275pipe(8, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(9);
      \u0275\u0275pipe(10, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "p-accordion", 4);
      \u0275\u0275conditionalCreate(12, CompareAiOptionsComponent_Conditional_12_Template, 13, 9, "p-accordion-panel", 5);
      \u0275\u0275elementStart(13, "p-accordion-panel", 6)(14, "p-accordion-header");
      \u0275\u0275text(15);
      \u0275\u0275pipe(16, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "p-accordion-content");
      \u0275\u0275conditionalCreate(18, CompareAiOptionsComponent_Conditional_18_Template, 9, 15)(19, CompareAiOptionsComponent_Conditional_19_Template, 4, 6);
      \u0275\u0275conditionalCreate(20, CompareAiOptionsComponent_Conditional_20_Template, 6, 3, "div", 7)(21, CompareAiOptionsComponent_Conditional_21_Template, 6, 4, "div", 7);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "p-accordion-panel", 8)(23, "p-accordion-header");
      \u0275\u0275text(24);
      \u0275\u0275pipe(25, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "p-accordion-content");
      \u0275\u0275conditionalCreate(27, CompareAiOptionsComponent_Conditional_27_Template, 9, 15)(28, CompareAiOptionsComponent_Conditional_28_Template, 4, 6);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(29, "p-button", 9);
      \u0275\u0275pipe(30, "translate");
      \u0275\u0275listener("onClick", function CompareAiOptionsComponent_Template_p_button_onClick_29_listener() {
        \u0275\u0275restoreView(_r1);
        ctx.compareAiService.sendToAI();
        return \u0275\u0275resetView(ctx.toggleAiDrawer());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(31, CompareAiOptionsComponent_ng_template_31_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(33, CompareAiOptionsComponent_ng_template_33_Template, 6, 4, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementStart(35, "p-dialog", 10);
      \u0275\u0275pipe(36, "translate");
      \u0275\u0275twoWayListener("visibleChange", function CompareAiOptionsComponent_Template_p_dialog_visibleChange_35_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.showTaskHelp, $event) || (ctx.showTaskHelp = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275repeaterCreate(37, CompareAiOptionsComponent_For_38_Template, 2, 3, "p", 11, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275pipe(39, "translate");
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 21, "compare.aiOptions.description"));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 23, "compare.aiOptions.aiSource"));
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 25, "common.source." + ctx.compareService.selectedBefore()), " ");
      \u0275\u0275advance(2);
      \u0275\u0275property("multiple", true)("value", \u0275\u0275pureFunction0(37, _c07));
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.prod ? 12 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 27, "compare.aiOptions.prompt.header"));
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.compareService.selectedTask() === "prompts" ? 18 : 19);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.compareService.selectedPrompt() === "Tense" ? 20 : ctx.compareService.selectedPrompt() === "User" ? 21 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(25, 29, "compare.aiOptions.model.header"));
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.compareService.selectedTask() === "models" ? 27 : 28);
      \u0275\u0275advance(2);
      \u0275\u0275property("label", \u0275\u0275pipeBind1(30, 31, "compare.aiOptions.send"))("loading", ctx.openrouterService.state().loading);
      \u0275\u0275advance(6);
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(38, _c15));
      \u0275\u0275property("header", \u0275\u0275interpolate(\u0275\u0275pipeBind1(36, 33, "compare.aiOptions.comparison.header")));
      \u0275\u0275twoWayProperty("visible", ctx.showTaskHelp);
      \u0275\u0275property("appendTo", "body")("breakpoints", \u0275\u0275pureFunction0(39, _c25))("modal", true);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(\u0275\u0275pipeBind1(39, 35, "compare.aiOptions.comparison.help").split("|"));
    }
  }, dependencies: [CommonModule, NgTemplateOutlet, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, AccordionModule, Accordion, AccordionPanel, AccordionHeader, AccordionContent, ButtonModule, Button, DialogModule, Dialog, FieldsetModule, Fieldset, IftaLabelModule, IftaLabel, RadioButtonModule, RadioButton, TextareaModule, Textarea, TooltipModule, Tooltip, TranslatePipe], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CompareAiOptionsComponent, [{
    type: Component,
    args: [{ selector: "aida-compare-ai-options", imports: [CommonModule, FormsModule, TranslatePipe, AccordionModule, ButtonModule, DialogModule, FieldsetModule, IftaLabelModule, RadioButtonModule, TextareaModule, TooltipModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="flex flex-column justify-content-between gap-2 h-full">
  <div>
    <p class="mt-0">{{ 'compare.aiOptions.description' | translate }}</p>
    <p>
      <strong>{{ 'compare.aiOptions.aiSource' | translate }}</strong> {{ 'common.source.' + compareService.selectedBefore() | translate }}
    </p>
    <p-accordion [multiple]="true" [value]="['1']" class="flex flex-column gap-3">
      <!--TASK OPTIONS-->
      @if (!prod) {
        <p-accordion-panel value="0" class="border-1 border-round border-surface">
          <p-accordion-header>{{ 'compare.aiOptions.comparison.header' | translate }}</p-accordion-header>
          <p-accordion-content>
            <div class="flex flex-row align-items-center">
              <p class="m-0 text-color-secondary z-2">{{ 'compare.aiOptions.comparison.description' | translate }}</p>
              <p-button
                [pTooltip]="'common.help' | translate"
                (click)="showTaskHelp = true"
                icon="pi pi-question-circle"
                rounded
                severity="secondary"
                styleClass="p-0 -ml-2 hover:text-primary"
                text
                tooltipPosition="top"
              />
            </div>
            @for (task of tasks; track task['value']; let i = $index) {
              <div class="flex flex-row align-items-center gap-2 mt-2">
                <p-radiobutton [inputId]="'task' + i" [ngModel]="compareService.selectedTask()" [value]="task['value']" (ngModelChange)="compareService.selectedTask.set($event)" size="large" />
                <label [for]="'task' + i" class="cursor-pointer font-semibold">{{ task.label }}</label>
              </div>
            }
          </p-accordion-content>
        </p-accordion-panel>
      }
      <!--PROMPT OPTIONS-->
      <p-accordion-panel value="1" class="border-1 border-round border-surface">
        <p-accordion-header>{{ 'compare.aiOptions.prompt.header' | translate }}</p-accordion-header>
        <p-accordion-content>
          @if (compareService.selectedTask() === 'prompts') {
            <p class="m-0 text-color-secondary">{{ 'compare.aiOptions.prompts.description' | translate }}</p>
            <p-fieldset [legend]="'common.before' | translate">
              <ng-container *ngTemplateOutlet="prompt; context: { $implicit: 'before' }" />
            </p-fieldset>
            <p-fieldset [legend]="'common.after' | translate">
              <ng-container *ngTemplateOutlet="prompt; context: { $implicit: 'after' }" />
            </p-fieldset>
          } @else {
            <p class="m-0 text-color-secondary">{{ 'compare.aiOptions.prompt.description' | translate }}</p>
            <ng-container *ngTemplateOutlet="prompt; context: { $implicit: 'after' }" />
          }
          @if (compareService.selectedPrompt() === 'Tense') {
            <div class="ml-5 mt-2">
              <p class="m-0 text-color-secondary">{{ 'compare.aiOptions.prompt.tense' | translate }}</p>
              @for (tense of tenses; track tense['value']; let i = $index) {
                <div class="flex flex-row align-items-center gap-2 mt-2">
                  <p-radiobutton [inputId]="'tense' + i" [ngModel]="compareService.selectedTense()" [value]="tense['value']" (ngModelChange)="compareService.selectedTense.set($event)" size="large" />
                  <label [for]="'tense' + i" class="cursor-pointer font-semibold">{{ tense.label }}</label>
                </div>
              }
            </div>
          } @else if (compareService.selectedPrompt() === 'User') {
            <div class="ml-5 mt-2">
              <p-iftalabel>
                <textarea
                  id="userPrompt"
                  [ngModel]="compareAiService.userDefinedPrompt()"
                  (ngModelChange)="compareAiService.userDefinedPrompt.set($event)"
                  class="secondary-outline min-h-6rem"
                  autoResize="true"
                  fluid
                  pTextarea
                  rows="3"
                  variant="outlined"
                ></textarea>
                <label for="userPrompt">{{ 'compare.aiOptions.prompt.user' | translate }}</label>
              </p-iftalabel>
            </div>
          }
        </p-accordion-content>
      </p-accordion-panel>
      <!--AI OPTIONS-->
      <p-accordion-panel value="2" class="border-1 border-round border-surface">
        <p-accordion-header>{{ 'compare.aiOptions.model.header' | translate }}</p-accordion-header>
        <p-accordion-content>
          @if (compareService.selectedTask() === 'models') {
            <p class="m-0 text-color-secondary">{{ 'compare.aiOptions.models.description' | translate }}</p>
            <p-fieldset [legend]="'common.before' | translate">
              <ng-container *ngTemplateOutlet="model; context: { $implicit: 'before' }" />
            </p-fieldset>
            <p-fieldset [legend]="'common.after' | translate">
              <ng-container *ngTemplateOutlet="model; context: { $implicit: 'after' }" />
            </p-fieldset>
          } @else {
            <p class="m-0 text-color-secondary">{{ 'compare.aiOptions.model.description' | translate }}</p>
            <ng-container *ngTemplateOutlet="model; context: { $implicit: 'after' }" />
          }
        </p-accordion-content>
      </p-accordion-panel>
    </p-accordion>
  </div>
  <p-button
    [label]="'compare.aiOptions.send' | translate"
    [loading]="openrouterService.state().loading"
    (onClick)="compareAiService.sendToAI(); toggleAiDrawer()"
    icon="pi pi pi-sparkles"
    severity="primary"
    styleClass="w-full min-w-max"
  />
</div>

<!--AI PROMPT TEMPLATE-->
<ng-template #prompt let-version>
  @for (prompt of prompts; track prompt['value']; let i = $index) {
    <div class="flex flex-row align-items-center gap-2 mt-2">
      <p-radiobutton
        [inputId]="'prompt' + version + i"
        [ngModel]="compareService.selectedPrompt()"
        [value]="prompt['value']"
        (ngModelChange)="compareService.selectedPrompt.set($event)"
        size="large"
      />
      <label [class]="prompt.styleClass" [for]="'prompt' + version + i" class="cursor-pointer font-semibold">{{ prompt.label }}</label>
    </div>
  }
</ng-template>

<!--AI MODEL TEMPLATE-->
<ng-template #model let-version>
  <p class="text-color-secondary text-sm mb-0">{{ 'compare.aiOptions.models.free' | translate }}</p>
  @for (model of freeModels; track model) {
    <div class="flex flex-row align-items-center gap-2 my-2">
      <p-radiobutton [inputId]="'model-' + model" [ngModel]="compareService.selectedModel()" [value]="model" (ngModelChange)="compareService.selectedModel.set($event)" size="large" />
      <label [for]="'model-' + model" class="cursor-pointer font-semibold">{{ model }}</label>
    </div>
  }
  @if (admin) {
    <p class="text-color-secondary text-sm mb-0">{{ 'compare.aiOptions.models.paid' | translate }}</p>
    @for (model of paidModels; track model.value) {
      <div class="flex flex-row align-items-center gap-2 mt-2">
        <p-radiobutton [inputId]="'model-' + model.value" [ngModel]="compareService.selectedModel()" [value]="model.value" (ngModelChange)="compareService.selectedModel.set($event)" />
        <label [for]="'model-' + model.value" class="cursor-pointer font-semibold">
          {{ model.value }}
          <span class="text-color-secondary">({{ model.price }})</span>
          <span class="bg-red-50 text-orange-500 border-orange-500 border-1 border-round-2xl px-2 ml-1">{{ 'common.paid' | translate }}</span></label
        >
      </div>
    }
  }
</ng-template>

<p-dialog
  [(visible)]="showTaskHelp"
  [appendTo]="'body'"
  [breakpoints]="{ '1199px': '75vw', '575': '90vw' }"
  [modal]="true"
  [style]="{ width: '50vw' }"
  header="{{ 'compare.aiOptions.comparison.header' | translate }}"
>
  @for (paragraph of ('compare.aiOptions.comparison.help' | translate).split('|'); track $index; let first = $first) {
    <p [class.mt-0]="$first" class="text-color-secondary">{{ paragraph }}</p>
  }
</p-dialog>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CompareAiOptionsComponent, { className: "CompareAiOptionsComponent", filePath: "src/app/components/compare/compare-ai-options/compare-ai-options.component.ts", lineNumber: 40 });
})();

// src/app/components/compare/compare-tools/compare-tools.component.ts
var _c08 = ["staleCancelButton"];
var _c16 = () => ({ width: "min(42rem, 95vw)" });
var _c26 = () => ({ width: "30rem" });
function CompareToolsComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-message", 4);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "compare.tools.hasChanges"));
  }
}
function CompareToolsComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-message", 5);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "compare.waitingForAI"));
  }
}
function CompareToolsComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "number");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, ctx_r0.readabilityAfter(), "1.1-2"), " ");
  }
}
function CompareToolsComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 14);
  }
}
function CompareToolsComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " (");
    \u0275\u0275elementStart(1, "span", 13);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "number");
    \u0275\u0275element(4, "i", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, ") ");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.readabilityChange() > 0 ? "text-red" : "text-green");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", ctx_r0.readabilityChange() > 0 ? "+" : "", "", \u0275\u0275pipeBind2(3, 4, ctx_r0.readabilityChange(), "1.1-1"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.readabilityChange() > 0 ? "pi pi-arrow-up text-lg" : "pi pi-arrow-down text-lg");
  }
}
function CompareToolsComponent_Conditional_26_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-message", 17);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("text", \u0275\u0275pipeBind1(1, 1, "doormatRewrite.stale.unmatched"));
  }
}
function CompareToolsComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, CompareToolsComponent_Conditional_26_Conditional_3_Template, 2, 3, "p-message", 17);
    \u0275\u0275elementStart(4, "p", 18);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 3, "doormatRewrite.stale.description"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx.canUseSelections ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 5, "doormatRewrite.stale.reviewHint"));
  }
}
function CompareToolsComponent_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "p-button", 20);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("onClick", function CompareToolsComponent_ng_template_27_Template_p_button_onClick_1_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.compareAiService.continueDoormatRewrite("selected"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p-button", 21);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275listener("onClick", function CompareToolsComponent_ng_template_27_Template_p_button_onClick_3_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.compareAiService.continueDoormatRewrite("refresh"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 22, 1);
    \u0275\u0275listener("click", function CompareToolsComponent_ng_template_27_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.compareAiService.dismissStaleDoormatWarning());
    });
    \u0275\u0275elementStart(7, "span", 23);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !((tmp_3_0 = ctx_r0.compareAiService.staleDoormatWarning()) == null ? null : tmp_3_0.canUseSelections))("label", \u0275\u0275pipeBind1(2, 4, "doormatRewrite.stale.useSelected"));
    \u0275\u0275advance(2);
    \u0275\u0275property("label", \u0275\u0275pipeBind1(4, 6, "doormatRewrite.stale.refresh"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 8, "common.cancel"));
  }
}
var CompareToolsComponent = class _CompareToolsComponent {
  messageService = inject(MessageService);
  compareService = inject(CompareService);
  compareAiService = inject(CompareAiService);
  openrouterService = inject(OpenRouterService);
  readabilityBefore = signal(0, ...ngDevMode ? [{ debugName: "readabilityBefore" }] : (
    /* istanbul ignore next */
    []
  ));
  readabilityAfter = signal(0, ...ngDevMode ? [{ debugName: "readabilityAfter" }] : (
    /* istanbul ignore next */
    []
  ));
  readabilityChange = signal(0, ...ngDevMode ? [{ debugName: "readabilityChange" }] : (
    /* istanbul ignore next */
    []
  ));
  jobPending = input(false, ...ngDevMode ? [{ debugName: "jobPending" }] : (
    /* istanbul ignore next */
    []
  ));
  staleCancelButton = viewChild("staleCancelButton", ...ngDevMode ? [{ debugName: "staleCancelButton" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    inject(DestroyRef).onDestroy(() => this.compareAiService.dismissStaleDoormatWarning());
    effect(() => {
      const originalHTML = this.compareService.originalHtml()?.html ?? "";
      const modifiedHTML = this.compareService.modifiedHtml()?.html ?? "";
      const originalRead = getHTMLReadability(stringToDoc(originalHTML));
      const modifiedRead = getHTMLReadability(stringToDoc(modifiedHTML));
      const before = Math.max(0, Math.min(originalRead.fleschKincaid, originalRead.gunningFog));
      const after = Math.max(0, Math.min(modifiedRead.fleschKincaid, modifiedRead.gunningFog));
      this.readabilityBefore.set(before);
      this.readabilityAfter.set(after);
      this.readabilityChange.set(after - before);
    });
  }
  focusStaleCancel() {
    this.staleCancelButton()?.nativeElement.focus();
  }
  toggleAiDrawer() {
    this.compareService.aiDrawerVisible.update((v) => !v);
  }
  static \u0275fac = function CompareToolsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CompareToolsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CompareToolsComponent, selectors: [["aida-compare-tools"]], viewQuery: function CompareToolsComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.staleCancelButton, _c08, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, inputs: { jobPending: [1, "jobPending"] }, decls: 32, vars: 42, consts: [["footer", ""], ["staleCancelButton", ""], [1, "text-2xl", "my-1"], [1, "my-1"], ["icon", "pi pi-info-circle font-bold", "severity", "info"], ["icon", "pi pi-spinner pi-spin", "severity", "info"], [1, "flex", "flex-wrap", "align-items-center", "gap-2"], ["icon", "pi pi pi-sparkles", "severity", "primary", "styleClass", "w-full min-w-max", 1, "flex-1", 3, "onClick", "disabled", "label", "loading"], ["icon", "pi pi pi-bars", "severity", "info", "styleClass", "w-full min-w-max", 1, "flex-1", 3, "onClick", "disabled", "label", "loading"], [1, "flex", "flex-row", "align-items-center", "gap-2"], [1, "pi", "pi-book", "text-primary", "text-5xl"], [1, "text-sm", "text-600", "my-1"], [1, "text-xl", "font-bold", "my-0"], [3, "ngClass"], [1, "pi", "pi-minus", "text-lg"], [3, "onShow", "visibleChange", "closable", "focusOnShow", "header", "modal", "visible"], ["position", "right", 3, "visibleChange", "header", "visible"], ["severity", "warn", 3, "text"], [1, "text-color-secondary"], [1, "flex", "flex-wrap", "justify-content-end", "gap-2"], ["severity", "secondary", 3, "onClick", "disabled", "label"], [3, "onClick", "label"], ["outlined", "", "pButton", "", "severity", "secondary", "type", "button", 3, "click"], ["pButtonLabel", ""]], template: function CompareToolsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h2", 2);
      \u0275\u0275text(1);
      \u0275\u0275pipe(2, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "p", 3);
      \u0275\u0275text(4);
      \u0275\u0275pipe(5, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(6, CompareToolsComponent_Conditional_6_Template, 3, 3, "p-message", 4);
      \u0275\u0275conditionalCreate(7, CompareToolsComponent_Conditional_7_Template, 3, 3, "p-message", 5);
      \u0275\u0275elementStart(8, "div", 6)(9, "p-button", 7);
      \u0275\u0275pipe(10, "translate");
      \u0275\u0275listener("onClick", function CompareToolsComponent_Template_p_button_onClick_9_listener() {
        return ctx.compareAiService.sendToAI();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "p-button", 8);
      \u0275\u0275pipe(12, "translate");
      \u0275\u0275listener("onClick", function CompareToolsComponent_Template_p_button_onClick_11_listener() {
        return ctx.toggleAiDrawer();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 9);
      \u0275\u0275element(14, "i", 10);
      \u0275\u0275elementStart(15, "div")(16, "p", 11);
      \u0275\u0275text(17);
      \u0275\u0275pipe(18, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "p", 12)(20, "span", 13);
      \u0275\u0275conditionalCreate(21, CompareToolsComponent_Conditional_21_Template, 2, 4)(22, CompareToolsComponent_Conditional_22_Template, 1, 0, "i", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(23, CompareToolsComponent_Conditional_23_Template, 6, 7);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(24, "p-dialog", 15);
      \u0275\u0275pipe(25, "translate");
      \u0275\u0275listener("onShow", function CompareToolsComponent_Template_p_dialog_onShow_24_listener() {
        return ctx.focusStaleCancel();
      })("visibleChange", function CompareToolsComponent_Template_p_dialog_visibleChange_24_listener($event) {
        return !$event && ctx.compareAiService.dismissStaleDoormatWarning();
      });
      \u0275\u0275conditionalCreate(26, CompareToolsComponent_Conditional_26_Template, 7, 7);
      \u0275\u0275template(27, CompareToolsComponent_ng_template_27_Template, 10, 10, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "p-drawer", 16);
      \u0275\u0275pipe(30, "translate");
      \u0275\u0275listener("visibleChange", function CompareToolsComponent_Template_p_drawer_visibleChange_29_listener($event) {
        return ctx.compareService.aiDrawerVisible.set($event);
      });
      \u0275\u0275element(31, "aida-compare-ai-options");
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_21_0;
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 26, "compare.tools._title"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 28, "compare.tools.description"));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.compareService.hasChanges() ? 6 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.jobPending() ? 7 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.compareService.hasChanges())("label", \u0275\u0275pipeBind1(10, 30, "compare.aiOptions.send"))("loading", ctx.jobPending());
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.compareService.hasChanges())("label", \u0275\u0275pipeBind1(12, 32, "compare.aiOptions._title"))("loading", ctx.jobPending());
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 34, "common.readability.gradeLevel"));
      \u0275\u0275advance(3);
      \u0275\u0275property("ngClass", ctx.readabilityAfter() < 8 ? "text-green" : ctx.readabilityAfter() < 9 ? "text-color" : ctx.readabilityAfter() < 10 ? "text-orange-500" : "text-red");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.readabilityAfter() > 0 ? 21 : 22);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.readabilityChange() > 0.1 || ctx.readabilityChange() < -0.1 ? 23 : -1);
      \u0275\u0275advance();
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(40, _c16));
      \u0275\u0275property("closable", false)("focusOnShow", false)("header", \u0275\u0275pipeBind1(25, 36, "doormatRewrite.stale.title"))("modal", true)("visible", !!ctx.compareAiService.staleDoormatWarning());
      \u0275\u0275advance(2);
      \u0275\u0275conditional((tmp_21_0 = ctx.compareAiService.staleDoormatWarning()) ? 26 : -1, tmp_21_0);
      \u0275\u0275advance(3);
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(41, _c26));
      \u0275\u0275property("header", \u0275\u0275pipeBind1(30, 38, "compare.aiOptions._title"))("visible", ctx.compareService.aiDrawerVisible());
    }
  }, dependencies: [CommonModule, NgClass, ButtonModule, ButtonDirective, Button, ButtonLabel, DialogModule, Dialog, DrawerModule, Drawer, MessageModule, Message, CompareAiOptionsComponent, DecimalPipe, TranslatePipe], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CompareToolsComponent, [{
    type: Component,
    args: [{ selector: "aida-compare-tools", imports: [CommonModule, TranslatePipe, ButtonModule, DialogModule, DrawerModule, MessageModule, CompareAiOptionsComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<h2 class="text-2xl my-1">{{ 'compare.tools._title' | translate }}</h2>
<p class="my-1">{{ 'compare.tools.description' | translate }}</p>

@if (compareService.hasChanges()) {
  <p-message icon="pi pi-info-circle font-bold" severity="info">{{ 'compare.tools.hasChanges' | translate }}</p-message>
}
@if (jobPending()) {
  <p-message icon="pi pi-spinner pi-spin" severity="info">{{ 'compare.waitingForAI' | translate }}</p-message>
}

<div class="flex flex-wrap align-items-center gap-2">
  <p-button
    [disabled]="compareService.hasChanges()"
    [label]="'compare.aiOptions.send' | translate"
    [loading]="jobPending()"
    (onClick)="compareAiService.sendToAI()"
    class="flex-1"
    icon="pi pi pi-sparkles"
    severity="primary"
    styleClass="w-full min-w-max"
  />
  <p-button
    [disabled]="compareService.hasChanges()"
    [label]="'compare.aiOptions._title' | translate"
    [loading]="jobPending()"
    (onClick)="toggleAiDrawer()"
    class="flex-1"
    icon="pi pi pi-bars"
    severity="info"
    styleClass="w-full min-w-max"
  />
  <!--GRADE LEVEL-->
  <div class="flex flex-row align-items-center gap-2">
    <i class="pi pi-book text-primary text-5xl"></i>
    <div>
      <p class="text-sm text-600 my-1">{{ 'common.readability.gradeLevel' | translate }}</p>
      <p class="text-xl font-bold my-0">
        <span [ngClass]="readabilityAfter() < 8 ? 'text-green' : readabilityAfter() < 9 ? 'text-color' : readabilityAfter() < 10 ? 'text-orange-500' : 'text-red'">
          @if (readabilityAfter() > 0) {
            {{ readabilityAfter() | number: '1.1-2' }}
          } @else {
            <i class="pi pi-minus text-lg"></i>
          }
        </span>
        @if (readabilityChange() > 0.1 || readabilityChange() < -0.1) {
          (<span [ngClass]="readabilityChange() > 0 ? 'text-red' : 'text-green'"
            >{{ readabilityChange() > 0 ? '+' : '' }}{{ readabilityChange() | number: '1.1-1'
            }}<i [ngClass]="readabilityChange() > 0 ? 'pi pi-arrow-up text-lg' : 'pi pi-arrow-down text-lg'"></i></span
          >)
        }
      </p>
    </div>
  </div>
</div>

<p-dialog
  [closable]="false"
  [focusOnShow]="false"
  [header]="'doormatRewrite.stale.title' | translate"
  [modal]="true"
  [style]="{ width: 'min(42rem, 95vw)' }"
  [visible]="!!compareAiService.staleDoormatWarning()"
  (onShow)="focusStaleCancel()"
  (visibleChange)="!$event && compareAiService.dismissStaleDoormatWarning()"
>
  @if (compareAiService.staleDoormatWarning(); as warning) {
    <p>{{ 'doormatRewrite.stale.description' | translate }}</p>
    @if (!warning.canUseSelections) {
      <p-message [text]="'doormatRewrite.stale.unmatched' | translate" severity="warn" />
    }
    <p class="text-color-secondary">{{ 'doormatRewrite.stale.reviewHint' | translate }}</p>
  }
  <ng-template #footer>
    <div class="flex flex-wrap justify-content-end gap-2">
      <p-button
        [disabled]="!compareAiService.staleDoormatWarning()?.canUseSelections"
        [label]="'doormatRewrite.stale.useSelected' | translate"
        (onClick)="compareAiService.continueDoormatRewrite('selected')"
        severity="secondary"
      />
      <p-button [label]="'doormatRewrite.stale.refresh' | translate" (onClick)="compareAiService.continueDoormatRewrite('refresh')" />
      <button (click)="compareAiService.dismissStaleDoormatWarning()" #staleCancelButton outlined pButton severity="secondary" type="button">
        <span pButtonLabel>{{ 'common.cancel' | translate }}</span>
      </button>
    </div>
  </ng-template>
</p-dialog>

<!--DRAWER-->
<p-drawer
  [header]="'compare.aiOptions._title' | translate"
  [style]="{ width: '30rem' }"
  [visible]="compareService.aiDrawerVisible()"
  (visibleChange)="compareService.aiDrawerVisible.set($event)"
  position="right"
>
  <aida-compare-ai-options />
</p-drawer>
` }]
  }], () => [], { jobPending: [{ type: Input, args: [{ isSignal: true, alias: "jobPending", required: false }] }], staleCancelButton: [{ type: ViewChild, args: ["staleCancelButton", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CompareToolsComponent, { className: "CompareToolsComponent", filePath: "src/app/components/compare/compare-tools/compare-tools.component.ts", lineNumber: 28 });
})();

// src/app/views/tasks/compare-versions/compare-versions.component.ts
function CompareComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h1", 15);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 3, "compare._title"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(5, 5, "compare.description"), "", \u0275\u0275pipeBind1(6, 7, "compare.description2"));
  }
}
function CompareComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h1", 15);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 3, "editPages._title"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(5, 5, "editPages.description"), "", \u0275\u0275pipeBind1(6, 7, "editPages.description2"));
  }
}
function CompareComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275element(1, "aida-compare-tools", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r0.styleCardService.cardStyles());
    \u0275\u0275advance();
    \u0275\u0275property("jobPending", ctx_r0.aiJobPending);
  }
}
function CompareComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-tab", 18);
    \u0275\u0275element(1, "i", 19);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p-tab", 20);
    \u0275\u0275element(5, "i", 21);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "compare.tab.problems"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 4, "editPages.templates._title"));
  }
}
function CompareComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-tabpanel", 14)(1, "aida-edit-node", 22);
    \u0275\u0275listener("dialogClose", function CompareComponent_Conditional_28_Template_aida_edit_node_dialogClose_1_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.editNode = false);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("isOpen", ctx_r0.editNode)("node", ctx_r0.selectedNode());
  }
}
function CompareComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-tabpanel", 18);
    \u0275\u0275element(1, "aida-compare-problems", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p-tabpanel", 20)(3, "aida-compare-templates", 24);
    \u0275\u0275listener("generatedHtml", function CompareComponent_Conditional_29_Template_aida_compare_templates_generatedHtml_3_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onGeneratedTopicHtml($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("afterContent", ctx_r0.compareService.modifiedHtml())("beforeContent", ctx_r0.compareService.originalHtml());
    \u0275\u0275advance(2);
    \u0275\u0275property("applyingDraft", ctx_r0.applyingTopicDraft())("pagePath", ctx_r0.compareService.selectedPage())("sourceHtml", ((tmp_5_0 = ctx_r0.compareService.modifiedHtml() ?? ctx_r0.compareService.originalHtml()) == null ? null : tmp_5_0.html) ?? "");
  }
}
var CompareComponent = class _CompareComponent {
  styleCardService = inject(StyleCardService);
  projectState = inject(ProjectStateService);
  projectCache = inject(ProjectCacheService);
  htmlNormalization = inject(HtmlNormalizationService);
  topicPageGenerator = inject(TopicPageGeneratorService);
  applyingTopicDraft = signal(false, ...ngDevMode ? [{ debugName: "applyingTopicDraft" }] : (
    /* istanbul ignore next */
    []
  ));
  messageService = inject(MessageService);
  confirmation = inject(ConfirmationService);
  discardingEdits = signal(false, ...ngDevMode ? [{ debugName: "discardingEdits" }] : (
    /* istanbul ignore next */
    []
  ));
  translate = inject(TranslateService);
  compareService = inject(CompareService);
  production = environment.production;
  mode = input.required(...ngDevMode ? [{ debugName: "mode" }] : (
    /* istanbul ignore next */
    []
  ));
  showAiTools = computed(() => this.mode() === "ai", ...ngDevMode ? [{ debugName: "showAiTools" }] : (
    /* istanbul ignore next */
    []
  ));
  showAfterVersion = computed(() => this.mode() === "compare", ...ngDevMode ? [{ debugName: "showAfterVersion" }] : (
    /* istanbul ignore next */
    []
  ));
  selectedNode = signal(void 0, ...ngDevMode ? [{ debugName: "selectedNode" }] : (
    /* istanbul ignore next */
    []
  ));
  editNode = false;
  // Tracks if currently making dialog edits
  constructor() {
    effect(() => {
      this.editNode = false;
      const tree = this.projectState.getProjectTree();
      const page = this.compareService.selectedPage();
      const node = this.projectState.findNodeByPath(tree, page, this.projectState.detectPrimaryLanguage());
      if (node) {
        this.selectedNode.set(node);
        this.editNode = true;
      }
    });
  }
  markForTranslation() {
    marker("compare.view.linebyline");
    marker("compare.view.sidebyside");
  }
  // Handle accept/reject changes
  onContentChanged(event) {
    const path = this.compareService.selectedPage();
    const previousBefore = this.compareService.originalHtml();
    const previousAfter = this.compareService.modifiedHtml();
    if (previousBefore && previousAfter) {
      this.projectCache.updatePageEdit(path, previousBefore, previousAfter, event.beforeContent, event.afterContent);
    }
    this.compareService.originalHtml.set(event.beforeContent);
    this.compareService.modifiedHtml.set(event.afterContent);
  }
  onGeneratedTopicHtml(_0) {
    return __async(this, arguments, function* ({ path, html, counterpart }) {
      const before = this.compareService.originalHtml();
      const currentAfter = this.compareService.modifiedHtml() ?? before;
      if (this.applyingTopicDraft() || path !== this.compareService.selectedPage() || !before || !currentAfter)
        return;
      this.applyingTopicDraft.set(true);
      try {
        const [generatedAfter, paired] = yield Promise.all([this.normalizeTopicDraft(html, currentAfter), counterpart ? this.preparePairedTopicDraft(counterpart) : Promise.resolve(null)]);
        if (path !== this.compareService.selectedPage() || before !== this.compareService.originalHtml() || currentAfter !== (this.compareService.modifiedHtml() ?? before))
          return;
        if (paired && counterpart) {
          this.projectCache.updatePageEdit(counterpart.path, paired.before, paired.current, paired.before, paired.generated, null);
        }
        this.projectCache.updatePageEdit(path, before, currentAfter, before, generatedAfter, null);
        this.compareService.modifiedHtml.set(generatedAfter);
        this.compareService.selectedView.set("diff");
        this.messageService.add({
          severity: "success",
          summary: this.translate.instant("editPages.templates.topicIa.generatedSummary"),
          detail: this.translate.instant(paired ? "editPages.templates.topicIa.generatedPairedDetail" : "editPages.templates.topicIa.generatedDetail"),
          life: 5e3
        });
      } catch (e) {
        this.messageService.add({ severity: "error", summary: this.translate.instant("editPages.templates.topicIa.pairedDraftFailed") });
      } finally {
        this.applyingTopicDraft.set(false);
      }
    });
  }
  preparePairedTopicDraft(_0) {
    return __async(this, arguments, function* ({ path, plan, introduction }) {
      const cached = this.projectCache.getPageEdit(path);
      const source = cached?.originalHtml ?? (yield this.htmlNormalization.normalizeHTML(plan.rootUrl, "url"));
      if (!source?.html)
        throw new Error("Missing counterpart page source");
      const before = cached?.originalHtml ?? __spreadProps(__spreadValues({}, source), { version: "live" });
      const current = cached?.modifiedHtml ?? before;
      const html = this.topicPageGenerator.generate(current.html, plan, introduction);
      return { before, current, generated: yield this.normalizeTopicDraft(html, current) };
    });
  }
  normalizeTopicDraft(html, currentAfter) {
    return __async(this, null, function* () {
      const normalized = yield this.htmlNormalization.normalizeHTML(html, "string");
      return __spreadProps(__spreadValues(__spreadValues({}, currentAfter), normalized), {
        html: normalized?.html ?? (yield this.htmlNormalization.formatHtml(html)),
        url: currentAfter.url,
        version: currentAfter.version,
        edited: true
      });
    });
  }
  onHasChanges(event) {
    this.compareService.hasChanges.set(event);
  }
  onRenderedReviewCompleted({ beforeHtml, afterHtml }) {
    if (this.mode() !== "ai" || this.compareService.originalHtml()?.html !== beforeHtml || this.compareService.modifiedHtml()?.html !== afterHtml)
      return;
    this.projectCache.completeDoormatReview(this.compareService.selectedPage(), beforeHtml, afterHtml);
  }
  get canDiscardEdits() {
    const path = this.compareService.selectedPage();
    return this.showAiTools() && !!path && !!this.projectCache.getPageEdit(path);
  }
  get discardEditsBusy() {
    return this.discardingEdits() || this.aiJobPending || this.applyingTopicDraft() || this.compareService.loading() || this.compareService.loadingSource();
  }
  confirmDiscardEdits() {
    if (!this.canDiscardEdits || this.discardEditsBusy)
      return;
    const path = this.compareService.selectedPage();
    const language = getUrlLang(path);
    const locale = this.translate.currentLang() || "en";
    const languageName = language ? new Intl.DisplayNames([locale], { type: "language" }).of(language) : "";
    this.confirmation.confirm({
      header: this.translate.instant("compare.button.discardEdits"),
      message: this.translate.instant("compare.discardEdits.confirm", { path, language: languageName }),
      acceptLabel: this.translate.instant("compare.button.discardEdits"),
      rejectLabel: this.translate.instant("common.cancel"),
      defaultFocus: "reject",
      accept: () => void this.discardEdits(path)
    });
  }
  discardEdits(path) {
    return __async(this, null, function* () {
      if (path !== this.compareService.selectedPage() || !this.canDiscardEdits || this.discardEditsBusy)
        return;
      const before = this.compareService.originalHtml();
      const after = this.compareService.modifiedHtml();
      const version = before?.version ?? this.compareService.selectedSource();
      const { owner, repo } = this.projectState.getProject().github;
      const url = generateUrl(path, version, owner, repo);
      this.discardingEdits.set(true);
      try {
        const source = this.projectCache.getCachedHtml(url) ?? (yield this.htmlNormalization.normalizeHTML(url, version === "preview" || version.endsWith("UT") ? "proxy" : "url"));
        if (!source?.html)
          throw new Error("Missing unedited page source");
        if (path !== this.compareService.selectedPage() || before !== this.compareService.originalHtml() || after !== this.compareService.modifiedHtml() || this.aiJobPending || this.applyingTopicDraft())
          return;
        this.projectCache.discardPageEdit(path);
        const original = __spreadProps(__spreadValues({}, source), { version, edited: false });
        this.compareService.selectedSource.set(version);
        this.compareService.originalHtml.set(original);
        this.compareService.modifiedHtml.set(original);
      } catch (e) {
        this.messageService.add({ severity: "error", summary: this.translate.instant("compare.discardEdits.error") });
      } finally {
        this.discardingEdits.set(false);
      }
    });
  }
  onUndo() {
    const restored = this.projectCache.undoPageEdit(this.compareService.selectedPage());
    if (!restored)
      return;
    this.compareService.originalHtml.set(restored.originalHtml);
    this.compareService.modifiedHtml.set(restored.modifiedHtml);
  }
  get canUndo() {
    return this.projectCache.getPageUndoStack(this.compareService.selectedPage())?.canUndo() ?? false;
  }
  get aiJobPending() {
    return this.projectCache.getAiJobStatus(this.compareService.selectedPage()) === "pending";
  }
  static \u0275fac = function CompareComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CompareComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CompareComponent, selectors: [["aida-compare-versions"]], inputs: { mode: [1, "mode"] }, decls: 30, vars: 34, consts: [[1, "flex", "flex-column", "gap-3"], [1, "flex", "flex-column", "xl:flex-row", "gap-3", "min-w-min"], [3, "showLang", "versionsToShow"], [1, "xl:w-6", 3, "class"], ["value", "0", 1, "mt-3"], ["value", "0"], [1, "pi", "pi-eye", "mr-1"], ["value", "1"], [1, "pi", "pi-code", "mr-1"], ["value", "2", 3, "click", "keydown.enter"], [1, "pi", "pi-pen-to-square", "mr-1"], [1, "shadow-1"], [3, "contentChanged", "discardEdits", "hasChanges", "reviewCompleted", "undoChanges", "afterContent", "beforeContent", "canDiscardEdits", "canUndo", "discardEditsBusy", "jobPending"], [3, "contentChanged", "discardEdits", "hasChanges", "undoChanges", "afterContent", "beforeContent", "canDiscardEdits", "canUndo", "discardEditsBusy", "jobPending"], ["value", "2"], ["id", "wb-cont"], [1, "xl:w-6"], [3, "jobPending"], ["value", "3"], [1, "pi", "pi-exclamation-triangle", "mr-1"], ["value", "4"], [1, "pi", "pi-clone", "mr-1"], [3, "dialogClose", "isOpen", "node"], [3, "afterContent", "beforeContent"], [3, "generatedHtml", "applyingDraft", "pagePath", "sourceHtml"]], template: function CompareComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, CompareComponent_Conditional_0_Template, 7, 9)(1, CompareComponent_Conditional_1_Template, 7, 9);
      \u0275\u0275elementStart(2, "div", 0)(3, "div", 1)(4, "div");
      \u0275\u0275element(5, "aida-compare-select", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(6, CompareComponent_Conditional_6_Template, 2, 3, "div", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div")(8, "p-tabs", 4)(9, "p-tablist")(10, "p-tab", 5);
      \u0275\u0275element(11, "i", 6);
      \u0275\u0275text(12);
      \u0275\u0275pipe(13, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "p-tab", 7);
      \u0275\u0275element(15, "i", 8);
      \u0275\u0275text(16);
      \u0275\u0275pipe(17, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "p-tab", 9);
      \u0275\u0275listener("click", function CompareComponent_Template_p_tab_click_18_listener() {
        return ctx.editNode = true;
      })("keydown.enter", function CompareComponent_Template_p_tab_keydown_enter_18_listener() {
        return ctx.editNode = true;
      });
      \u0275\u0275element(19, "i", 10);
      \u0275\u0275text(20);
      \u0275\u0275pipe(21, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(22, CompareComponent_Conditional_22_Template, 8, 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "p-tabpanels", 11)(24, "p-tabpanel", 5)(25, "aida-compare-rendered", 12);
      \u0275\u0275listener("contentChanged", function CompareComponent_Template_aida_compare_rendered_contentChanged_25_listener($event) {
        return ctx.onContentChanged($event);
      })("discardEdits", function CompareComponent_Template_aida_compare_rendered_discardEdits_25_listener() {
        return ctx.confirmDiscardEdits();
      })("hasChanges", function CompareComponent_Template_aida_compare_rendered_hasChanges_25_listener($event) {
        return ctx.onHasChanges($event);
      })("reviewCompleted", function CompareComponent_Template_aida_compare_rendered_reviewCompleted_25_listener($event) {
        return ctx.onRenderedReviewCompleted($event);
      })("undoChanges", function CompareComponent_Template_aida_compare_rendered_undoChanges_25_listener() {
        return ctx.onUndo();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(26, "p-tabpanel", 7)(27, "aida-compare-source", 13);
      \u0275\u0275listener("contentChanged", function CompareComponent_Template_aida_compare_source_contentChanged_27_listener($event) {
        return ctx.onContentChanged($event);
      })("discardEdits", function CompareComponent_Template_aida_compare_source_discardEdits_27_listener() {
        return ctx.confirmDiscardEdits();
      })("hasChanges", function CompareComponent_Template_aida_compare_source_hasChanges_27_listener($event) {
        return ctx.onHasChanges($event);
      })("undoChanges", function CompareComponent_Template_aida_compare_source_undoChanges_27_listener() {
        return ctx.onUndo();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(28, CompareComponent_Conditional_28_Template, 2, 2, "p-tabpanel", 14);
      \u0275\u0275conditionalCreate(29, CompareComponent_Conditional_29_Template, 4, 5);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.mode() === "compare" ? 0 : 1);
      \u0275\u0275advance(4);
      \u0275\u0275classMap(ctx.styleCardService.cardStyles());
      \u0275\u0275classProp("xl:w-6", ctx.showAiTools());
      \u0275\u0275advance();
      \u0275\u0275property("showLang", true)("versionsToShow", ctx.mode() === "compare" ? 2 : 1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showAiTools() ? 6 : -1);
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.styleCardService.cardStyles());
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 28, "compare.tab.rendered"));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 30, "compare.tab.source"));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(21, 32, "compare.tab.editNode"));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.showAiTools() ? 22 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275property("afterContent", ctx.compareService.modifiedHtml())("beforeContent", ctx.compareService.originalHtml())("canDiscardEdits", ctx.canDiscardEdits)("canUndo", ctx.canUndo)("discardEditsBusy", ctx.discardEditsBusy)("jobPending", ctx.aiJobPending);
      \u0275\u0275advance(2);
      \u0275\u0275property("afterContent", ctx.compareService.modifiedHtml())("beforeContent", ctx.compareService.originalHtml())("canDiscardEdits", ctx.canDiscardEdits)("canUndo", ctx.canUndo)("discardEditsBusy", ctx.discardEditsBusy)("jobPending", ctx.aiJobPending);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.selectedNode() ? 28 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showAiTools() ? 29 : -1);
    }
  }, dependencies: [
    FormsModule,
    TabsModule,
    Tabs,
    TabPanels,
    TabPanel,
    TabList,
    Tab,
    CompareProblemsComponent,
    CompareRenderedComponent,
    CompareSelectComponent,
    CompareSourceComponent,
    CompareTemplatesComponent,
    CompareToolsComponent,
    EditNodeComponent,
    TranslatePipe
  ], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CompareComponent, [{
    type: Component,
    args: [{ selector: "aida-compare-versions", imports: [
      FormsModule,
      TranslatePipe,
      TabsModule,
      CompareProblemsComponent,
      CompareRenderedComponent,
      CompareSelectComponent,
      CompareSourceComponent,
      CompareTemplatesComponent,
      CompareToolsComponent,
      EditNodeComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `@if (mode() === 'compare') {
  <h1 id="wb-cont">{{ 'compare._title' | translate }}</h1>
  <p>{{ 'compare.description' | translate }}{{ 'compare.description2' | translate }}</p>
} @else {
  <h1 id="wb-cont">{{ 'editPages._title' | translate }}</h1>
  <p>{{ 'editPages.description' | translate }}{{ 'editPages.description2' | translate }}</p>
}

<div class="flex flex-column gap-3">
  <div class="flex flex-column xl:flex-row gap-3 min-w-min">
    <div [class.xl:w-6]="showAiTools()" [class]="styleCardService.cardStyles()">
      <aida-compare-select [showLang]="true" [versionsToShow]="mode() === 'compare' ? 2 : 1" />
    </div>
    @if (showAiTools()) {
      <div [class]="styleCardService.cardStyles()" class="xl:w-6">
        <aida-compare-tools [jobPending]="aiJobPending" />
      </div>
    }
  </div>
  <div [class]="styleCardService.cardStyles()">
    <p-tabs value="0" class="mt-3">
      <p-tablist>
        <p-tab value="0"><i class="pi pi-eye mr-1"></i>{{ 'compare.tab.rendered' | translate }}</p-tab>
        <p-tab value="1"><i class="pi pi-code mr-1"></i>{{ 'compare.tab.source' | translate }}</p-tab>
        <p-tab value="2" (click)="editNode = true" (keydown.enter)="editNode = true"><i class="pi pi-pen-to-square mr-1"></i>{{ 'compare.tab.editNode' | translate }}</p-tab>
        @if (showAiTools()) {
          <p-tab value="3"><i class="pi pi-exclamation-triangle mr-1"></i>{{ 'compare.tab.problems' | translate }}</p-tab>
          <p-tab value="4"><i class="pi pi-clone mr-1"></i>{{ 'editPages.templates._title' | translate }}</p-tab>
        }
      </p-tablist>
      <p-tabpanels class="shadow-1">
        <!-- Rendered page -->
        <p-tabpanel value="0">
          <aida-compare-rendered
            [afterContent]="compareService.modifiedHtml()"
            [beforeContent]="compareService.originalHtml()"
            [canDiscardEdits]="canDiscardEdits"
            [canUndo]="canUndo"
            [discardEditsBusy]="discardEditsBusy"
            [jobPending]="aiJobPending"
            (contentChanged)="onContentChanged($event)"
            (discardEdits)="confirmDiscardEdits()"
            (hasChanges)="onHasChanges($event)"
            (reviewCompleted)="onRenderedReviewCompleted($event)"
            (undoChanges)="onUndo()"
          />
        </p-tabpanel>
        <!-- Source code -->
        <p-tabpanel value="1">
          <aida-compare-source
            [afterContent]="compareService.modifiedHtml()"
            [beforeContent]="compareService.originalHtml()"
            [canDiscardEdits]="canDiscardEdits"
            [canUndo]="canUndo"
            [discardEditsBusy]="discardEditsBusy"
            [jobPending]="aiJobPending"
            (contentChanged)="onContentChanged($event)"
            (discardEdits)="confirmDiscardEdits()"
            (hasChanges)="onHasChanges($event)"
            (undoChanges)="onUndo()"
          />
        </p-tabpanel>
        <!-- Edit data -->
        @if (selectedNode()) {
          <p-tabpanel value="2">
            <aida-edit-node [isOpen]="editNode" [node]="selectedNode()!" (dialogClose)="editNode = false" />
          </p-tabpanel>
        }
        @if (showAiTools()) {
          <!-- Problems -->
          <p-tabpanel value="3">
            <aida-compare-problems [afterContent]="compareService.modifiedHtml()" [beforeContent]="compareService.originalHtml()" />
          </p-tabpanel>
          <!-- Apply a template -->
          <p-tabpanel value="4">
            <aida-compare-templates
              [applyingDraft]="applyingTopicDraft()"
              [pagePath]="compareService.selectedPage()"
              [sourceHtml]="(compareService.modifiedHtml() ?? compareService.originalHtml())?.html ?? ''"
              (generatedHtml)="onGeneratedTopicHtml($event)"
            />
          </p-tabpanel>
        }
      </p-tabpanels>
    </p-tabs>
  </div>
</div>
` }]
  }], () => [], { mode: [{ type: Input, args: [{ isSignal: true, alias: "mode", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CompareComponent, { className: "CompareComponent", filePath: "src/app/views/tasks/compare-versions/compare-versions.component.ts", lineNumber: 47 });
})();
export {
  CompareComponent
};
//# sourceMappingURL=chunk-WIUDD2FM.js.map
