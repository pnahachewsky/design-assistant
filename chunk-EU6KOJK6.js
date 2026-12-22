import {
  CompareSelectComponent
} from "./chunk-422Y4334.js";
import {
  MenuPageActionsComponent
} from "./chunk-QOPE5QRA.js";
import {
  TableMetadataService
} from "./chunk-M4IA5RF5.js";
import {
  CompareService
} from "./chunk-R2KX3TLL.js";
import "./chunk-GGFDKVG4.js";
import {
  ColumnVisibility,
  TableService,
  buildFilterFields,
  createRowSelection,
  groupSpans,
  persisted,
  rowsPerPageOptions,
  trackStuck
} from "./chunk-R2W5NXWJ.js";
import "./chunk-5LK2X26A.js";
import {
  Drawer,
  DrawerModule
} from "./chunk-ZNMVBIV2.js";
import {
  TooltipDirective
} from "./chunk-JD7LS3RO.js";
import "./chunk-FY7QJGH5.js";
import {
  EditMetadataComponent
} from "./chunk-YKCGCIGU.js";
import {
  Fieldset,
  FieldsetModule
} from "./chunk-F3MQ27AH.js";
import {
  Textarea,
  TextareaModule
} from "./chunk-YDYVGMUA.js";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupAddonModule,
  InputGroupModule
} from "./chunk-MVIWYJIL.js";
import "./chunk-F3WODG6H.js";
import "./chunk-J5TTWW34.js";
import "./chunk-2WR53VU3.js";
import {
  ProgressBar,
  ProgressBarModule
} from "./chunk-GI5L4GXC.js";
import {
  SelectableRow,
  Table,
  TableCheckbox,
  TableHeaderCheckbox,
  TableModule
} from "./chunk-R3K7FNON.js";
import "./chunk-TUZPKI7O.js";
import "./chunk-O7ZB6MOE.js";
import "./chunk-FQFI3AVP.js";
import "./chunk-WPFFAGKO.js";
import {
  StyleCardService
} from "./chunk-QMQFXJD2.js";
import {
  marker
} from "./chunk-NJX644NS.js";
import {
  SettingsProjectComponent
} from "./chunk-Y2MQVXAI.js";
import "./chunk-3WNK7VPK.js";
import "./chunk-CPYQQCEQ.js";
import {
  IftaLabel,
  IftaLabelModule
} from "./chunk-KDF37PHW.js";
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
import {
  generatePath
} from "./chunk-BYRBR5IJ.js";
import "./chunk-ALB6PAAF.js";
import "./chunk-5Q3TKZLC.js";
import "./chunk-QRQ5OLUX.js";
import {
  Checkbox,
  CheckboxModule
} from "./chunk-5STAPUKO.js";
import "./chunk-PYECXSJN.js";
import "./chunk-S3URLUSW.js";
import {
  IconField,
  IconFieldModule,
  InputIcon,
  InputIconModule
} from "./chunk-KBSFYQVQ.js";
import "./chunk-X4JIJ356.js";
import {
  InputText,
  InputTextModule,
  Tooltip,
  TooltipModule,
  UserSettingsService
} from "./chunk-J45NQLTQ.js";
import {
  Button,
  ButtonModule,
  CommonModule,
  DecimalPipe,
  DefaultValueAccessor,
  FormsModule,
  NgClass,
  NgControlStatus,
  NgModel,
  NgTemplateOutlet,
  PrimeTemplate
} from "./chunk-P7XVOF4I.js";
import {
  ChangeDetectionStrategy,
  Component,
  Injector,
  Input,
  Output,
  TranslatePipe,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  output,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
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
  __spreadProps,
  __spreadValues
} from "./chunk-YCXP4XZS.js";

// src/app/components/edit-node/ai-metadata/ai-metadata.component.ts
function AiMetadataComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-button", 6);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("onClick", function AiMetadataComponent_Conditional_12_Template_p_button_onClick_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onAccept("description"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p-button", 7);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("onClick", function AiMetadataComponent_Conditional_12_Template_p_button_onClick_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onReject("description"));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", !ctx_r1.isActive(ctx_r1.meta().description.status))("pTooltip", \u0275\u0275pipeBind1(1, 4, "common.accept"));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.isActive(ctx_r1.meta().description.status))("pTooltip", \u0275\u0275pipeBind1(3, 6, "common.reject"));
  }
}
function AiMetadataComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-button", 8);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("onClick", function AiMetadataComponent_Conditional_13_Template_p_button_onClick_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onReset("description"));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("pTooltip", \u0275\u0275pipeBind1(1, 1, "common.reset"));
  }
}
function AiMetadataComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-button", 6);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("onClick", function AiMetadataComponent_Conditional_27_Template_p_button_onClick_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onAccept("keywords"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p-button", 7);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275listener("onClick", function AiMetadataComponent_Conditional_27_Template_p_button_onClick_2_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onReject("keywords"));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", !ctx_r1.isActive(ctx_r1.meta().keywords.status))("pTooltip", \u0275\u0275pipeBind1(1, 4, "common.accept"));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.isActive(ctx_r1.meta().keywords.status))("pTooltip", \u0275\u0275pipeBind1(3, 6, "common.reject"));
  }
}
function AiMetadataComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-button", 8);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("onClick", function AiMetadataComponent_Conditional_28_Template_p_button_onClick_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onReset("keywords"));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("pTooltip", \u0275\u0275pipeBind1(1, 1, "common.reset"));
  }
}
var AiMetadataComponent = class _AiMetadataComponent {
  projectCache = inject(ProjectCacheService);
  meta = input.required(...ngDevMode ? [{ debugName: "meta" }] : (
    /* istanbul ignore next */
    []
  ));
  proto = input.required(...ngDevMode ? [{ debugName: "proto" }] : (
    /* istanbul ignore next */
    []
  ));
  base = input.required(...ngDevMode ? [{ debugName: "base" }] : (
    /* istanbul ignore next */
    []
  ));
  lang = input("en", ...ngDevMode ? [{ debugName: "lang" }] : (
    /* istanbul ignore next */
    []
  ));
  disabled = input(false, ...ngDevMode ? [{ debugName: "disabled" }] : (
    /* istanbul ignore next */
    []
  ));
  changed = output();
  accepted = output();
  description() {
    return this.isActive(this.meta().description.status) ? this.meta().description.edited || this.meta().description.ai : "";
  }
  keywords() {
    const keywords = this.meta().keywords.edited || this.meta().keywords.ai;
    return this.isActive(this.meta().keywords.status) ? Array.isArray(keywords) ? keywords.join(", ") : keywords ?? "" : "";
  }
  isActive(status) {
    return status === "pending" || status === "edited";
  }
  descriptionLength() {
    return this.description().length;
  }
  keywordsLength() {
    return this.keywords().length;
  }
  onEdit(field, value) {
    this.meta()[field].edited = value;
    if (this.meta()[field].edited === this.base()[field]) {
      this.meta()[field].status = "noChange";
    } else if (this.meta()[field].edited === this.meta()[field].ai || this.meta()[field].edited === "") {
      this.meta()[field].edited = void 0;
      this.meta()[field].status = "pending";
    } else {
      this.meta()[field].status = "edited";
    }
    this.changed.emit();
  }
  onAccept(field) {
    const rawValue = this.meta()[field].edited ?? this.meta()[field].ai;
    const value = Array.isArray(rawValue) ? rawValue.join(", ") : rawValue ?? "";
    this.meta()[field].status = this.meta()[field].status === "edited" ? "approvedEdits" : "approvedAI";
    this.accepted.emit({ field, value });
  }
  onReject(field) {
    this.meta()[field].edited = void 0;
    this.meta()[field].status = "rejected";
    this.changed.emit();
  }
  onReset(field) {
    this.meta()[field].edited = void 0;
    this.meta()[field].status = "pending";
    this.changed.emit();
  }
  addonClasses(tooLong) {
    const colour = tooLong ? "text-red" : "text-green";
    const width = this.projectCache.selectedLangs() === "both" ? "w-2" : "w-1";
    return `secondary-outline text-center min-w-min ${colour} ${width}`;
  }
  statusClasses(status) {
    const colour = status.startsWith("approve") ? "bg-green text-green" : status === "rejected" ? "bg-red text-red" : "";
    const width = this.projectCache.selectedLangs() === "both" ? "w-3" : "w-2";
    return `secondary-outline text-center min-w-min ${colour} ${width}`;
  }
  markForTranslation() {
    marker("editNode.status.pending");
    marker("editNode.status.edited");
    marker("editNode.status.noChange");
    marker("editNode.status.rejected");
    marker("editNode.status.approvedEdits");
    marker("editNode.status.approvedAI");
  }
  static \u0275fac = function AiMetadataComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AiMetadataComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AiMetadataComponent, selectors: [["aida-ai-metadata"]], inputs: { meta: [1, "meta"], proto: [1, "proto"], base: [1, "base"], lang: [1, "lang"], disabled: [1, "disabled"] }, outputs: { changed: "changed", accepted: "accepted" }, decls: 31, vars: 28, consts: [[1, "flex", "flex-column", "gap-1"], ["autoResize", "true", "fluid", "", "pTextarea", "", "rows", "1", "variant", "outlined", 1, "secondary-outline", "block", 3, "ngModelChange", "disabled", "id", "ngModel"], [3, "for"], [3, "styleClass"], [1, "flex", "flex-column", "h-full"], ["icon", "pi pi-undo", "severity", "secondary", "styleClass", "py-1", 1, "h-full", 3, "pTooltip"], ["icon", "pi pi-check", "severity", "success", "styleClass", "py-1", 1, "h-full", 3, "onClick", "disabled", "pTooltip"], ["icon", "pi pi-times", "severity", "danger", "styleClass", "py-1", 1, "h-full", 3, "onClick", "disabled", "pTooltip"], ["icon", "pi pi-undo", "severity", "secondary", "styleClass", "py-1", 1, "h-full", 3, "onClick", "pTooltip"]], template: function AiMetadataComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "p-inputgroup")(2, "p-iftalabel")(3, "textarea", 1);
      \u0275\u0275listener("ngModelChange", function AiMetadataComponent_Template_textarea_ngModelChange_3_listener($event) {
        return ctx.onEdit("description", $event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "label", 2);
      \u0275\u0275text(5);
      \u0275\u0275pipe(6, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "p-inputgroup-addon", 3);
      \u0275\u0275text(8);
      \u0275\u0275pipe(9, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "p-inputgroup-addon")(11, "div", 4);
      \u0275\u0275conditionalCreate(12, AiMetadataComponent_Conditional_12_Template, 4, 8)(13, AiMetadataComponent_Conditional_13_Template, 2, 3, "p-button", 5);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "p-inputgroup-addon", 3);
      \u0275\u0275text(15);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "p-inputgroup")(17, "p-iftalabel")(18, "textarea", 1);
      \u0275\u0275listener("ngModelChange", function AiMetadataComponent_Template_textarea_ngModelChange_18_listener($event) {
        return ctx.onEdit("keywords", $event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "label", 2);
      \u0275\u0275text(20);
      \u0275\u0275pipe(21, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "p-inputgroup-addon", 3);
      \u0275\u0275text(23);
      \u0275\u0275pipe(24, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "p-inputgroup-addon")(26, "div", 4);
      \u0275\u0275conditionalCreate(27, AiMetadataComponent_Conditional_27_Template, 4, 8)(28, AiMetadataComponent_Conditional_28_Template, 2, 3, "p-button", 5);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "p-inputgroup-addon", 3);
      \u0275\u0275text(30);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("disabled", ctx.disabled())("id", "description-" + ctx.lang())("ngModel", ctx.description());
      \u0275\u0275advance();
      \u0275\u0275property("for", "description-" + ctx.lang());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 20, "editNode.description.ai"));
      \u0275\u0275advance(2);
      \u0275\u0275property("styleClass", ctx.statusClasses(ctx.meta().description.status));
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 22, "editNode.status." + ctx.meta().description.status), " ");
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.isActive(ctx.meta().description.status) ? 12 : 13);
      \u0275\u0275advance(2);
      \u0275\u0275property("styleClass", ctx.addonClasses(ctx.descriptionLength() > 160));
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1("", ctx.descriptionLength(), "/160");
      \u0275\u0275advance(3);
      \u0275\u0275property("disabled", ctx.disabled())("id", "keywords-" + ctx.lang())("ngModel", ctx.keywords());
      \u0275\u0275advance();
      \u0275\u0275property("for", "keywords-" + ctx.lang());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(21, 24, "editNode.keywords.ai"));
      \u0275\u0275advance(2);
      \u0275\u0275property("styleClass", ctx.statusClasses(ctx.meta().keywords.status));
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 26, "editNode.status." + ctx.meta().keywords.status), " ");
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.isActive(ctx.meta().keywords.status) ? 27 : 28);
      \u0275\u0275advance(2);
      \u0275\u0275property("styleClass", ctx.addonClasses(ctx.keywordsLength() > 160));
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1("", ctx.keywordsLength(), "/160");
    }
  }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, ButtonModule, Button, IftaLabelModule, IftaLabel, InputGroupAddonModule, InputGroupAddon, InputGroupModule, InputGroup, TextareaModule, Textarea, TooltipModule, Tooltip, TranslatePipe], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AiMetadataComponent, [{
    type: Component,
    args: [{ selector: "aida-ai-metadata", imports: [FormsModule, TranslatePipe, ButtonModule, IftaLabelModule, InputGroupAddonModule, InputGroupModule, TextareaModule, TooltipModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="flex flex-column gap-1">
  <p-inputgroup>
    <p-iftalabel>
      <textarea
        [disabled]="disabled()"
        [id]="'description-' + lang()"
        [ngModel]="description()"
        (ngModelChange)="onEdit('description', $event)"
        class="secondary-outline block"
        autoResize="true"
        fluid
        pTextarea
        rows="1"
        variant="outlined"
      ></textarea>
      <label [for]="'description-' + lang()">{{ 'editNode.description.ai' | translate }}</label>
    </p-iftalabel>
    <p-inputgroup-addon [styleClass]="statusClasses(this.meta().description.status)">
      {{ 'editNode.status.' + this.meta().description.status | translate }}
    </p-inputgroup-addon>
    <p-inputgroup-addon>
      <div class="flex flex-column h-full">
        @if (isActive(meta().description.status)) {
          <p-button
            [disabled]="!isActive(meta().description.status)"
            [pTooltip]="'common.accept' | translate"
            (onClick)="onAccept('description')"
            class="h-full"
            icon="pi pi-check"
            severity="success"
            styleClass="py-1"
          />
          <p-button
            [disabled]="!isActive(meta().description.status)"
            [pTooltip]="'common.reject' | translate"
            (onClick)="onReject('description')"
            class="h-full"
            icon="pi pi-times"
            severity="danger"
            styleClass="py-1"
          />
        } @else {
          <p-button [pTooltip]="'common.reset' | translate" (onClick)="onReset('description')" class="h-full" icon="pi pi-undo" severity="secondary" styleClass="py-1" />
        }
      </div>
    </p-inputgroup-addon>
    <p-inputgroup-addon [styleClass]="addonClasses(descriptionLength() > 160)">{{ descriptionLength() }}/160</p-inputgroup-addon>
  </p-inputgroup>
  <p-inputgroup>
    <p-iftalabel>
      <textarea
        [disabled]="disabled()"
        [id]="'keywords-' + lang()"
        [ngModel]="keywords()"
        (ngModelChange)="onEdit('keywords', $event)"
        class="secondary-outline block"
        autoResize="true"
        fluid
        pTextarea
        rows="1"
        variant="outlined"
      ></textarea>
      <label [for]="'keywords-' + lang()">{{ 'editNode.keywords.ai' | translate }}</label>
    </p-iftalabel>
    <p-inputgroup-addon [styleClass]="statusClasses(this.meta().keywords.status)">
      {{ 'editNode.status.' + this.meta().keywords.status | translate }}
    </p-inputgroup-addon>
    <p-inputgroup-addon>
      <div class="flex flex-column h-full">
        @if (isActive(meta().keywords.status)) {
          <p-button
            [disabled]="!isActive(meta().keywords.status)"
            [pTooltip]="'common.accept' | translate"
            (onClick)="onAccept('keywords')"
            class="h-full"
            icon="pi pi-check"
            severity="success"
            styleClass="py-1"
          />
          <p-button
            [disabled]="!isActive(meta().keywords.status)"
            [pTooltip]="'common.reject' | translate"
            (onClick)="onReject('keywords')"
            class="h-full"
            icon="pi pi-times"
            severity="danger"
            styleClass="py-1"
          />
        } @else {
          <p-button [pTooltip]="'common.reset' | translate" (onClick)="onReset('keywords')" class="h-full" icon="pi pi-undo" severity="secondary" styleClass="py-1" />
        }
      </div>
    </p-inputgroup-addon>
    <p-inputgroup-addon [styleClass]="addonClasses(keywordsLength() > 160)">{{ keywordsLength() }}/160</p-inputgroup-addon>
  </p-inputgroup>
</div>
` }]
  }], null, { meta: [{ type: Input, args: [{ isSignal: true, alias: "meta", required: true }] }], proto: [{ type: Input, args: [{ isSignal: true, alias: "proto", required: true }] }], base: [{ type: Input, args: [{ isSignal: true, alias: "base", required: true }] }], lang: [{ type: Input, args: [{ isSignal: true, alias: "lang", required: false }] }], disabled: [{ type: Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], changed: [{ type: Output, args: ["changed"] }], accepted: [{ type: Output, args: ["accepted"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AiMetadataComponent, { className: "AiMetadataComponent", filePath: "src/app/components/edit-node/ai-metadata/ai-metadata.component.ts", lineNumber: 24 });
})();

// src/app/views/tasks/table-metadata/table-metadata.component.ts
var _c0 = (a0) => ({ count: a0 });
var _c1 = (a0) => [a0];
var _c2 = (a0, a1) => ({ row: a0, column: a1 });
var _c3 = (a0, a1) => ({ shown: a0, total: a1 });
var _forTrack0 = ($index, $item) => $item.group;
var _forTrack1 = ($index, $item) => $item.text;
var _forTrack2 = ($index, $item) => $item.name;
var _forTrack3 = ($index, $item) => $item.key;
function TableMetadataComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "aida-menu-page-actions", 15);
  }
  if (rf & 2) {
    \u0275\u0275property("selectedNodes", \u0275\u0275pureFunction1(1, _c1, ctx));
  }
}
function TableMetadataComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275listener("click", function TableMetadataComponent_Conditional_18_Template_div_click_0_listener($event) {
      const row_r3 = \u0275\u0275restoreView(_r2);
      const ctx_r3 = \u0275\u0275nextContext();
      $event.stopPropagation();
      ctx_r3.noPreviewPath.set(row_r3.label[ctx_r3.projectCache.uiLang()].path);
      return \u0275\u0275resetView(ctx_r3.updateApproval(!row_r3.approved, row_r3.label[ctx_r3.projectCache.uiLang()].path));
    })("keydown.enter", function TableMetadataComponent_Conditional_18_Template_div_keydown_enter_0_listener($event) {
      const row_r3 = \u0275\u0275restoreView(_r2);
      const ctx_r3 = \u0275\u0275nextContext();
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r3.updateApproval(!row_r3.approved, row_r3.label[ctx_r3.projectCache.uiLang()].path));
    })("mouseleave", function TableMetadataComponent_Conditional_18_Template_div_mouseleave_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.noPreviewPath.set(null));
    });
    \u0275\u0275element(1, "i", 29)(2, "i", 30);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classMap(row_r3.approved ? "hover:bg-green hover:border-green" : "hover:bg-red hover:border-red");
    \u0275\u0275classProp("no-preview", ctx_r3.noPreviewPath() === row_r3.label[ctx_r3.projectCache.uiLang()].path);
    \u0275\u0275advance();
    \u0275\u0275classMap(row_r3.approved ? "pi-check-circle text-green" : "pi-circle text-red");
    \u0275\u0275advance();
    \u0275\u0275classMap(row_r3.approved ? "pi-circle text-green" : "pi-check-circle text-red");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 9, "metadata.status." + ctx_r3.approvalStatus(row_r3)), " ");
  }
}
function TableMetadataComponent_Conditional_19_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275element(2, "i", 32);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = \u0275\u0275nextContext();
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("aidaTooltip", \u0275\u0275pipeBind1(1, 1, "metadata.status." + ctx_r3.approvalStatus(row_r5)));
  }
}
function TableMetadataComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, TableMetadataComponent_Conditional_19_Conditional_0_Template, 3, 3, "div", 31);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.approved ? 0 : -1);
  }
}
function TableMetadataComponent_Conditional_20_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function TableMetadataComponent_Conditional_20_Conditional_6_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h3", 18);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 18);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "aida-ai-metadata", 38);
    \u0275\u0275listener("accepted", function TableMetadataComponent_Conditional_20_Conditional_6_Conditional_0_Conditional_2_Template_aida_ai_metadata_accepted_6_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.onMetaAccepted("en", $event));
    })("changed", function TableMetadataComponent_Conditional_20_Conditional_6_Conditional_0_Conditional_2_Template_aida_ai_metadata_changed_6_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.onMetaChanged());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const protoMeta_r8 = \u0275\u0275nextContext();
    const nodeData_r9 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 5, "metadata.reviewAI.header"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 7, "metadata.reviewAI.description"));
    \u0275\u0275advance(2);
    \u0275\u0275property("base", nodeData_r9.baseline.en)("meta", ctx)("proto", protoMeta_r8);
  }
}
function TableMetadataComponent_Conditional_20_Conditional_6_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-fieldset", 36);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275conditionalCreate(2, TableMetadataComponent_Conditional_20_Conditional_6_Conditional_0_Conditional_2_Template, 7, 9);
    \u0275\u0275elementStart(3, "h3", 17);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 18);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "aida-edit-metadata", 37);
    \u0275\u0275listener("changed", function TableMetadataComponent_Conditional_20_Conditional_6_Conditional_0_Template_aida_edit_metadata_changed_9_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onMetaChanged());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_13_0;
    const nodeData_r9 = \u0275\u0275nextContext(2);
    \u0275\u0275property("legend", \u0275\u0275pipeBind1(1, 6, "common.language.english"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_13_0 = nodeData_r9.metadataReview == null ? null : nodeData_r9.metadataReview.en) ? 2 : -1, tmp_13_0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 8, "metadata.editProto.header"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 10, "metadata.editProto.description"));
    \u0275\u0275advance(2);
    \u0275\u0275property("isProto", true)("meta", ctx);
  }
}
function TableMetadataComponent_Conditional_20_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, TableMetadataComponent_Conditional_20_Conditional_6_Conditional_0_Template, 10, 12, "p-fieldset", 36);
  }
  if (rf & 2) {
    let tmp_10_0;
    const nodeData_r9 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_10_0 = nodeData_r9.prototype == null ? null : nodeData_r9.prototype.en) ? 0 : -1, tmp_10_0);
  }
}
function TableMetadataComponent_Conditional_20_Conditional_7_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h3", 18);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 18);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "aida-ai-metadata", 38);
    \u0275\u0275listener("accepted", function TableMetadataComponent_Conditional_20_Conditional_7_Conditional_0_Conditional_2_Template_aida_ai_metadata_accepted_6_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.onMetaAccepted("fr", $event));
    })("changed", function TableMetadataComponent_Conditional_20_Conditional_7_Conditional_0_Conditional_2_Template_aida_ai_metadata_changed_6_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.onMetaChanged());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const protoMeta_r12 = \u0275\u0275nextContext();
    const nodeData_r9 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 5, "metadata.reviewAI.header"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 7, "metadata.reviewAI.description"));
    \u0275\u0275advance(2);
    \u0275\u0275property("base", nodeData_r9.baseline.fr)("meta", ctx)("proto", protoMeta_r12);
  }
}
function TableMetadataComponent_Conditional_20_Conditional_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-fieldset", 36);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275conditionalCreate(2, TableMetadataComponent_Conditional_20_Conditional_7_Conditional_0_Conditional_2_Template, 7, 9);
    \u0275\u0275elementStart(3, "h3", 17);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 18);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "aida-edit-metadata", 37);
    \u0275\u0275listener("changed", function TableMetadataComponent_Conditional_20_Conditional_7_Conditional_0_Template_aida_edit_metadata_changed_9_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onMetaChanged());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_13_0;
    const nodeData_r9 = \u0275\u0275nextContext(2);
    \u0275\u0275property("legend", \u0275\u0275pipeBind1(1, 6, "common.language.french"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_13_0 = nodeData_r9.metadataReview == null ? null : nodeData_r9.metadataReview.fr) ? 2 : -1, tmp_13_0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 8, "metadata.editProto.header"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 10, "metadata.editProto.description"));
    \u0275\u0275advance(2);
    \u0275\u0275property("isProto", true)("meta", ctx);
  }
}
function TableMetadataComponent_Conditional_20_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, TableMetadataComponent_Conditional_20_Conditional_7_Conditional_0_Template, 10, 12, "p-fieldset", 36);
  }
  if (rf & 2) {
    let tmp_10_0;
    const nodeData_r9 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_10_0 = nodeData_r9.prototype == null ? null : nodeData_r9.prototype.fr) ? 0 : -1, tmp_10_0);
  }
}
function TableMetadataComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "div");
    \u0275\u0275conditionalCreate(2, TableMetadataComponent_Conditional_20_Conditional_2_Template, 2, 1, "p", 17);
    \u0275\u0275elementStart(3, "h2", 34);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(5, "div", 35);
    \u0275\u0275conditionalCreate(6, TableMetadataComponent_Conditional_20_Conditional_6_Template, 1, 1);
    \u0275\u0275conditionalCreate(7, TableMetadataComponent_Conditional_20_Conditional_7_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_9_0;
    let tmp_10_0;
    const nodeData_r9 = ctx;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_9_0 = nodeData_r9.prototype == null ? null : (tmp_9_0 = nodeData_r9.prototype[ctx_r3.projectCache.uiLang()]) == null ? null : tmp_9_0.doubleH1) ? 2 : -1, tmp_9_0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(nodeData_r9.prototype == null ? null : (tmp_10_0 = nodeData_r9.prototype[ctx_r3.projectCache.uiLang()]) == null ? null : tmp_10_0.h1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.projectCache.selectedLangs() !== "fr" ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.projectCache.selectedLangs() !== "en" ? 7 : -1);
  }
}
function TableMetadataComponent_ng_template_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39)(1, "span", 40);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 40);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 4, "metadata.progress.pagesChanged"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3("", ctx_r3.liveChangesRows(), "/", ctx_r3.changedRows(), " ", \u0275\u0275pipeBind1(6, 6, "common.pages").toLowerCase());
  }
}
function TableMetadataComponent_ng_template_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39)(1, "span", 40);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 40);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 4, "metadata.progress.pagesReviewed"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3("", ctx_r3.approvedRows(), "/", ctx_r3.rows().length, " ", \u0275\u0275pipeBind1(6, 6, "common.pages").toLowerCase());
  }
}
function TableMetadataComponent_ng_template_55_For_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 50);
  }
  if (rf & 2) {
    const colour_r13 = ctx.$implicit;
    \u0275\u0275property("ngClass", colour_r13);
  }
}
function TableMetadataComponent_ng_template_55_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46);
    \u0275\u0275repeaterCreate(1, TableMetadataComponent_ng_template_55_For_10_For_2_Template, 1, 1, "div", 50, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(3, "span", 51);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r14 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(item_r14.context);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, item_r14.text));
  }
}
function TableMetadataComponent_ng_template_55_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r15 = ctx.$implicit;
    \u0275\u0275attribute("colspan", group_r15.span);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(group_r15.name);
  }
}
function TableMetadataComponent_ng_template_55_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 52);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r16 = ctx.$implicit;
    \u0275\u0275classProp("border-left-1", !column_r16.isGroupStart)("border-left-3", column_r16.isGroupStart);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(column_r16.version);
  }
}
function TableMetadataComponent_ng_template_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th", 41)(2, "div", 42);
    \u0275\u0275element(3, "p-tableHeaderCheckbox");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "th", 43)(5, "div", 44);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementStart(8, "div", 45);
    \u0275\u0275repeaterCreate(9, TableMetadataComponent_ng_template_55_For_10_Template, 6, 3, "div", 46, _forTrack1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "th", 47);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(14, TableMetadataComponent_ng_template_55_For_15_Template, 2, 2, "th", 48, _forTrack2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "tr");
    \u0275\u0275repeaterCreate(17, TableMetadataComponent_ng_template_55_For_18_Template, 2, 5, "th", 49, _forTrack3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 2, "pageOptions.page"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r3.tableService.legendItems());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 4, "common.reviewed"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.groups());
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r3.visibleColumns());
  }
}
function TableMetadataComponent_ng_template_56_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "aida-menu-page-actions", 57);
  }
  if (rf & 2) {
    \u0275\u0275property("iconOnly", true)("selectedNodes", ctx);
  }
}
function TableMetadataComponent_ng_template_56_Conditional_13_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const status_r18 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, status_r18));
  }
}
function TableMetadataComponent_ng_template_56_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementStart(3, "ul", 67);
    \u0275\u0275repeaterCreate(4, TableMetadataComponent_ng_template_56_Conditional_13_For_5_Template, 3, 3, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "common.notes"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(row_r19.status);
  }
}
function TableMetadataComponent_ng_template_56_For_21_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 69);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275element(3, "i", 70);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r20 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("aidaTooltip", column_r20.type === "aiMetadata" ? \u0275\u0275pipeBind1(1, 1, "metadata.loading.generatingMeta") : \u0275\u0275pipeBind1(2, 3, "metadata.loading.refreshingMeta"));
  }
}
function TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 72);
    \u0275\u0275element(1, "aida-menu-page-actions", 74);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("metadataOnly", true)("selectedNodes", ctx);
  }
}
function TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_0_Conditional_4_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_0_Conditional_4_ng_container_0_Template, 1, 0, "ng-container", 75);
  }
  if (rf & 2) {
    const column_r20 = \u0275\u0275nextContext(3).$implicit;
    const row_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275nextContext();
    const protoButtons_r21 = \u0275\u0275reference(67);
    \u0275\u0275property("ngTemplateOutlet", protoButtons_r21)("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c2, row_r19, column_r20));
  }
}
function TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275element(2, "i", 76);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("aidaTooltip", \u0275\u0275pipeBind1(1, 1, "common.noChange"));
  }
}
function TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_0_Conditional_3_Template, 2, 2, "div", 72)(4, TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_0_Conditional_4_Template, 1, 5, "ng-container")(5, TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_0_Conditional_5_Template, 3, 3, "div", 73);
  }
  if (rf & 2) {
    let tmp_23_0;
    const column_r20 = \u0275\u0275nextContext(2).$implicit;
    const row_r19 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "common.noChange"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_23_0 = column_r20.type === "aiMetadata" && ctx_r3.tableService.getNode(row_r19.label)) ? 3 : column_r20.type === "prototype" ? 4 : 5, tmp_23_0);
  }
}
function TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 78);
    \u0275\u0275text(1, "sync_problem");
    \u0275\u0275elementEnd();
  }
}
function TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_1_Conditional_7_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_1_Conditional_7_ng_container_0_Template, 1, 0, "ng-container", 75);
  }
  if (rf & 2) {
    const column_r20 = \u0275\u0275nextContext(3).$implicit;
    const row_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275nextContext();
    const protoButtons_r21 = \u0275\u0275reference(67);
    \u0275\u0275property("ngTemplateOutlet", protoButtons_r21)("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c2, row_r19, column_r20));
  }
}
function TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 77);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275conditionalCreate(2, TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_1_Conditional_2_Template, 2, 0, "span", 78);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 79);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_1_Conditional_7_Template, 1, 5, "ng-container");
  }
  if (rf & 2) {
    const column_r20 = \u0275\u0275nextContext(2).$implicit;
    const row_r19 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r3.colorClasses(row_r19[column_r20.key].content, row_r19.label, column_r20.key));
    \u0275\u0275property("aidaTooltip", \u0275\u0275pipeBind1(1, 9, ctx_r3.tooltip(row_r19[column_r20.key].content, row_r19.label, column_r20.key)));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r3.isMatchForH1(row_r19[column_r20.key].content, row_r19.label, column_r20.key) ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" ", row_r19[column_r20.key].content.length, "/", column_r20.key.startsWith("title") ? "60" : "160", " ", \u0275\u0275pipeBind1(4, 11, "common.characters"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", row_r19[column_r20.key].content, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(column_r20.type === "prototype" ? 7 : -1);
  }
}
function TableMetadataComponent_ng_template_56_For_21_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_0_Template, 6, 4)(1, TableMetadataComponent_ng_template_56_For_21_Conditional_2_Conditional_1_Template, 8, 13);
  }
  if (rf & 2) {
    const column_r20 = \u0275\u0275nextContext().$implicit;
    const row_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275conditional(row_r19[column_r20.key].content === "noChange" ? 0 : 1);
  }
}
function TableMetadataComponent_ng_template_56_For_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 68);
    \u0275\u0275conditionalCreate(1, TableMetadataComponent_ng_template_56_For_21_Conditional_1_Template, 4, 5, "div", 69)(2, TableMetadataComponent_ng_template_56_For_21_Conditional_2_Template, 2, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r20 = ctx.$implicit;
    const row_r19 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("border-left-1", !column_r20.isGroupStart)("border-left-3", column_r20.isGroupStart);
    \u0275\u0275advance();
    \u0275\u0275conditional(column_r20.type && ctx_r3.projectState.isLoading(row_r19.label.en.path, column_r20.type) ? 1 : 2);
  }
}
function TableMetadataComponent_ng_template_56_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 53)(1, "td", 54)(2, "div", 55);
    \u0275\u0275element(3, "p-tableCheckbox", 56);
    \u0275\u0275conditionalCreate(4, TableMetadataComponent_ng_template_56_Conditional_4_Template, 1, 2, "aida-menu-page-actions", 57);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "th", 58)(6, "div", 59)(7, "span", 60);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 61);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 62);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(13, TableMetadataComponent_ng_template_56_Conditional_13_Template, 6, 3, "div", 63);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td", 64)(15, "div", 65);
    \u0275\u0275listener("click", function TableMetadataComponent_ng_template_56_Template_div_click_15_listener($event) {
      const row_r19 = \u0275\u0275restoreView(_r17).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      $event.stopPropagation();
      ctx_r3.noPreviewPath.set(row_r19.label[ctx_r3.projectCache.uiLang()].path);
      return \u0275\u0275resetView(ctx_r3.updateApproval(!row_r19.approved, row_r19.label[ctx_r3.projectCache.uiLang()].path));
    })("keydown.enter", function TableMetadataComponent_ng_template_56_Template_div_keydown_enter_15_listener($event) {
      const row_r19 = \u0275\u0275restoreView(_r17).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r3.updateApproval(!row_r19.approved, row_r19.label[ctx_r3.projectCache.uiLang()].path));
    })("mouseleave", function TableMetadataComponent_ng_template_56_Template_div_mouseleave_15_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.noPreviewPath.set(null));
    });
    \u0275\u0275element(16, "i", 29)(17, "i", 30);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(20, TableMetadataComponent_ng_template_56_For_21_Template, 3, 5, "td", 66, _forTrack3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_14_0;
    const row_r19 = ctx.$implicit;
    const rowIndex_r22 = ctx.rowIndex;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classMap(row_r19.style);
    \u0275\u0275property("pSelectableRow", row_r19)("pSelectableRowIndex", rowIndex_r22);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", row_r19);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_14_0 = ctx_r3.tableService.getNode(row_r19.label)) ? 4 : -1, tmp_14_0);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(row_r19.label[ctx_r3.projectCache.uiLang()].doubleH1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r19.label[ctx_r3.projectCache.uiLang()].h1);
    \u0275\u0275advance();
    \u0275\u0275property("aidaTooltip", row_r19.label[ctx_r3.projectCache.uiLang()].path);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate("/" + row_r19.label[ctx_r3.projectCache.uiLang()].path.split("/").pop());
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r19.status.length > 0 ? 13 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(row_r19.approved ? "hover:bg-green hover:border-green" : "hover:bg-red hover:border-red");
    \u0275\u0275classProp("no-preview", ctx_r3.noPreviewPath() === row_r19.label[ctx_r3.projectCache.uiLang()].path);
    \u0275\u0275advance();
    \u0275\u0275classMap(row_r19.approved ? "pi-check-circle text-green" : "pi-circle text-red");
    \u0275\u0275advance();
    \u0275\u0275classMap(row_r19.approved ? "pi-circle text-green" : "pi-check-circle text-red");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 20, "metadata.status." + ctx_r3.approvalStatus(row_r19)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.visibleColumns());
  }
}
function TableMetadataComponent_ng_template_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 80);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r3.visibleColumns().length + 3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "inventory.emptyMessage"), " ");
  }
}
function TableMetadataComponent_ng_template_60_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const dt_r24 = \u0275\u0275reference(54);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "common.showingRows", \u0275\u0275pureFunction2(4, _c3, dt_r24.filteredValue.length, dt_r24.value.length)), " ");
  }
}
function TableMetadataComponent_ng_template_60_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "common.showingColumns", \u0275\u0275pureFunction2(4, _c3, ctx_r3.visibleColumns().length, ctx_r3.columns().length)), " ");
  }
}
function TableMetadataComponent_ng_template_60_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 81)(2, "h2", 34);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, TableMetadataComponent_ng_template_60_Conditional_5_Template, 3, 7, "span");
    \u0275\u0275elementStart(6, "p-button", 82);
    \u0275\u0275listener("onClick", function TableMetadataComponent_ng_template_60_Template_p_button_onClick_6_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.showDrawer = false);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 83)(8, "aida-settings-project", 84)(9, "p-iconfield")(10, "input", 85);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275twoWayListener("ngModelChange", function TableMetadataComponent_ng_template_60_Template_input_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r23);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.searchTerm, $event) || (ctx_r3.searchTerm = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function TableMetadataComponent_ng_template_60_Template_input_input_10_listener($event) {
      \u0275\u0275restoreView(_r23);
      const ctx_r3 = \u0275\u0275nextContext();
      const dt_r24 = \u0275\u0275reference(54);
      return \u0275\u0275resetView(dt_r24.filterGlobal(ctx_r3.generatePath($event.target.value), "contains"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "p-inputicon", 86);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 87)(14, "h2", 17);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(17, TableMetadataComponent_ng_template_60_Conditional_17_Template, 3, 7, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "aida-settings-project", 14)(19, "aida-settings-project", 88);
    \u0275\u0275elementStart(20, "p", 17);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    const dt_r24 = \u0275\u0275reference(54);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 16, "common.rowFilters"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(dt_r24.filteredValue ? 5 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("allowLive", true)("allowPreview", true)("showFilter", true);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.searchTerm);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(11, 18, "common.search"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 20, "common.columnFilters"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.visibleColumns().length !== ctx_r3.columns().length ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("allowLive", true)("allowPreview", true)("showLangs", true);
    \u0275\u0275advance();
    \u0275\u0275property("allowLive", true)("allowPreview", true)("showMeta", true);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 22, "common.chooseColumns"));
  }
}
function TableMetadataComponent_For_63_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 93)(1, "div", 94)(2, "p-checkbox", 95);
    \u0275\u0275listener("ngModelChange", function TableMetadataComponent_For_63_For_8_Template_p_checkbox_ngModelChange_2_listener($event) {
      const col_r28 = \u0275\u0275restoreView(_r27).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.visible.setColumn(col_r28.key, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "label", 91);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const col_r28 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("binary", true)("inputId", col_r28.key)("ngModel", ctx_r3.visible.isVisible(col_r28.key));
    \u0275\u0275advance();
    \u0275\u0275property("for", col_r28.key);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(col_r28.column);
  }
}
function TableMetadataComponent_For_63_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ul", 27)(1, "li")(2, "div", 89)(3, "p-checkbox", 90);
    \u0275\u0275listener("ngModelChange", function TableMetadataComponent_For_63_Template_p_checkbox_ngModelChange_3_listener($event) {
      const group_r26 = \u0275\u0275restoreView(_r25).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.visible.setGroup(group_r26.cols, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "label", 91);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "ul", 92);
    \u0275\u0275repeaterCreate(7, TableMetadataComponent_For_63_For_8_Template, 5, 5, "li", 93, _forTrack3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const group_r26 = ctx.$implicit;
    const state_r29 = \u0275\u0275nextContext().visible.groupState(group_r26.cols);
    \u0275\u0275advance(3);
    \u0275\u0275property("binary", true)("indeterminate", state_r29 === "some")("inputId", "g-" + group_r26.group)("ngModel", state_r29 === "all");
    \u0275\u0275advance();
    \u0275\u0275property("for", "g-" + group_r26.group);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(group_r26.group);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(group_r26.cols);
  }
}
function TableMetadataComponent_ng_template_64_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 96)(1, "p-button", 97);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("onClick", function TableMetadataComponent_ng_template_64_Template_p_button_onClick_1_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.visible.restore());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p-button", 98);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275listener("onClick", function TableMetadataComponent_ng_template_64_Template_p_button_onClick_3_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r3 = \u0275\u0275nextContext();
      ctx_r3.visible.save();
      return \u0275\u0275resetView(ctx_r3.showDrawer = false);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("label", \u0275\u0275pipeBind1(2, 2, "common.restoreDefault"));
    \u0275\u0275advance(2);
    \u0275\u0275property("label", \u0275\u0275pipeBind1(4, 4, "common.saveDefault"));
  }
}
function TableMetadataComponent_ng_template_66_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-button", 101);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("onClick", function TableMetadataComponent_ng_template_66_Conditional_2_Template_p_button_onClick_0_listener() {
      \u0275\u0275restoreView(_r33);
      const row_r32 = \u0275\u0275nextContext().row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.generateTitleFromH1(row_r32.label[ctx_r3.projectCache.uiLang()]));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("aidaTooltip", \u0275\u0275pipeBind1(1, 2, "metadata.tooltip.generateTitle"))("label", \u0275\u0275pipeBind1(2, 4, "metadata.syncTitle"));
  }
}
function TableMetadataComponent_ng_template_66_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-button", 99);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("onClick", function TableMetadataComponent_ng_template_66_Template_p_button_onClick_0_listener() {
      const row_r32 = \u0275\u0275restoreView(_r31).row;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.editMeta(row_r32.label[ctx_r3.projectCache.uiLang()].path));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, TableMetadataComponent_ng_template_66_Conditional_2_Template, 3, 6, "p-button", 100);
  }
  if (rf & 2) {
    const column_r34 = ctx.column;
    const row_r32 = ctx.row;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("label", \u0275\u0275pipeBind1(1, 2, "metadata.editButton"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.showSync(row_r32, column_r34.key) ? 2 : -1);
  }
}
var TableMetadataComponent = class _TableMetadataComponent {
  injector = inject(Injector);
  projectState = inject(ProjectStateService);
  projectCache = inject(ProjectCacheService);
  tableMetadata = inject(TableMetadataService);
  tableService = inject(TableService);
  styleCardService = inject(StyleCardService);
  compareService = inject(CompareService);
  settingsService = inject(UserSettingsService);
  generatePath = generatePath;
  /* Search term for filtering table rows */
  searchTerm = signal("", ...ngDevMode ? [{ debugName: "searchTerm" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Tracks if sticky content is currently stuck to X or Y axis*/
  stuck = trackStuck();
  /** Unique instance of visibility class */
  visible = new ColumnVisibility("metaHidden", [
    persisted("metaFilter", this.projectCache.selectedFilter, ["all", "changes"]),
    persisted("metaLang", this.projectCache.selectedLangs, ["en", "fr", "both"]),
    persisted("metaMeta", this.projectCache.selectedMeta, ["title", "description", "keywords"])
  ]);
  /** Count of how many filters are applied */
  filterCount = computed(() => {
    const filterFilter = this.projectCache.selectedFilter() !== "all" ? 1 : 0;
    const langFilter = this.projectCache.selectedLangs() !== "both" ? 1 : 0;
    const metaFilter = this.projectCache.selectedMeta() ? 1 : 0;
    const colFilter = this.visibleColumns().length !== this.columns().length ? 1 : 0;
    const searchFilter = this.searchTerm() ? 1 : 0;
    return (filterFilter + langFilter + metaFilter + colFilter + searchFilter).toString();
  }, ...ngDevMode ? [{ debugName: "filterCount" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Controls visibility of row and column filter drawer */
  showDrawer = false;
  ngOnInit() {
    this.visible.restore();
  }
  /** All table rows */
  rows = computed(() => {
    return this.tableMetadata.flattenMetadata(this.projectState.getProject().projectData);
  }, ...ngDevMode ? [{ debugName: "rows" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Selected table rows */
  selection = createRowSelection(this.rows);
  /** Visible table rows */
  visibleRows = computed(() => {
    const rows = this.rows();
    if (this.projectCache.selectedFilter() === "all")
      return rows;
    const keys = this.columns().map((col) => col.key).filter((key) => key.endsWith("Live") || key.endsWith("Proto"));
    return rows.filter((row) => {
      const r = row;
      return keys.some((key) => r[key].content !== "noChange");
    });
  }, ...ngDevMode ? [{ debugName: "visibleRows" }] : (
    /* istanbul ignore next */
    []
  ));
  /** All table columns (keys, groups, version, & an indicator for first column in group) */
  columns = computed(() => {
    const first = this.rows()[0];
    if (!first)
      return [];
    const selectedMeta = this.projectCache.selectedMeta();
    const selectedLang = this.projectCache.selectedLangs();
    const metas = selectedMeta?.length ? [selectedMeta] : ["title", "description", "keywords"];
    const langs = selectedLang === "both" ? ["En", "Fr"] : [selectedLang === "en" ? "En" : "Fr"];
    const prefixes = metas.flatMap((meta) => langs.map((lang) => `${meta}${lang}`));
    const columns = Object.entries(first).filter(([key]) => prefixes.some((p) => key.startsWith(p)));
    const versionType = (key) => key.endsWith("Base") ? "baseline" : key.endsWith("Proto") ? "prototype" : key.endsWith("Live") ? "live" : key.endsWith("Ai") ? "aiMetadata" : null;
    return columns.map(([key, cell], i) => ({
      key,
      group: cell.group,
      version: cell.version,
      type: versionType(key),
      isGroupStart: i === 0 || columns[i - 1][1].group !== cell.group
    }));
  }, ...ngDevMode ? [{ debugName: "columns" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Visible table columns */
  visibleColumns = computed(() => {
    const cols = this.columns().filter((c) => this.visible.isVisible(c.key));
    return cols.map((col, index) => __spreadProps(__spreadValues({}, col), { isGroupStart: index === 0 || cols[index - 1].group !== col.group }));
  }, ...ngDevMode ? [{ debugName: "visibleColumns" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Visible table groups (Group names & calculated span for table) */
  groups = computed(() => groupSpans(this.visibleColumns()), ...ngDevMode ? [{ debugName: "groups" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Set max rows per page to the total pages in project */
  get rowsPerPageOptions() {
    return rowsPerPageOptions(this.rows().length);
  }
  /** Filters on currently visible columns plus h1, double h1, and path */
  filterFields = computed(() => buildFilterFields(this.projectCache.uiLang(), this.visibleColumns()), ...ngDevMode ? [{ debugName: "filterFields" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Map columns to groups for drawer checkboxes */
  columnGroups = computed(() => {
    const map = /* @__PURE__ */ new Map();
    for (const col of this.columns()) {
      if (!map.has(col.group))
        map.set(col.group, []);
      map.get(col.group).push({ key: col.key, column: col.version });
    }
    return [...map].map(([group, cols]) => ({ group, cols }));
  }, ...ngDevMode ? [{ debugName: "columnGroups" }] : (
    /* istanbul ignore next */
    []
  ));
  markForTranslation() {
    marker("metadata.status.changePendingReview");
    marker("metadata.status.changeApproved");
    marker("metadata.status.changeLive");
    marker("metadata.status.noChangesPendingReview");
    marker("metadata.status.noChangesApproved");
  }
  /***** END OF TABLE FUNCTIONS *****/
  /***** START OF PROGRESS BAR FUNCTIONS *****/
  /** Approved rows count */
  approvedRows = computed(() => this.rows().filter((row) => row.approved === true).length, ...ngDevMode ? [{ debugName: "approvedRows" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Pending updates rows count */
  liveChangesRows = computed(() => this.rows().filter((row) => this.approvalStatus(row) === "changeLive").length, ...ngDevMode ? [{ debugName: "liveChangesRows" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Total updated rows count */
  changedRows = computed(() => this.rows().filter((row) => this.approvalStatus(row).startsWith("change")).length, ...ngDevMode ? [{ debugName: "changedRows" }] : (
    /* istanbul ignore next */
    []
  ));
  /***** END OF PROGRESS BAR FUNCTIONS *****/
  /***** START OF EDITOR FUNCTIONS *****/
  /* TreeNode selected in page dropdown */
  selectedNode = signal(null, ...ngDevMode ? [{ debugName: "selectedNode" }] : (
    /* istanbul ignore next */
    []
  ));
  /* Row associated with selected TreeNode */
  selectedRow = signal(null, ...ngDevMode ? [{ debugName: "selectedRow" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    effect(() => {
      const path = this.compareService.selectedPage();
      this.selectedNode.set(this.projectState.findNodeByPath(this.projectState.getProject().projectData, path, "en"));
      const row = this.rows().find((row2) => row2.label[this.projectCache.uiLang()].path === path);
      if (row) {
        this.selectedRow.set(row);
      }
    });
  }
  /** Set project modified date when metadata is edited (AI or prototype) */
  onMetaChanged() {
    this.projectState.setModifiedDate();
  }
  /** Update corresponding prototype data when AI metadata is accepted */
  onMetaAccepted(lang, emitted) {
    const nodeData = this.selectedNode()?.data;
    const proto = nodeData?.prototype;
    if (!proto)
      return;
    nodeData.prototype = __spreadProps(__spreadValues({}, proto), {
      [lang]: __spreadProps(__spreadValues({}, proto[lang]), { [emitted.field]: emitted.value })
    });
    this.projectState.setModifiedDate();
  }
  /** Sets page signal and scrolls to metadata editor */
  editMeta(path) {
    this.compareService.selectedPage.set(path);
    afterNextRender(() => {
      const el = document.getElementById("edit-metadata");
      if (!el)
        return;
      window.scrollTo({ left: 0, top: el.getBoundingClientRect().top + window.scrollY, behavior: "smooth" });
    }, { injector: this.injector });
  }
  /** Syncs H1 and double H1 to title */
  generateTitleFromH1(label) {
    const h1 = label.h1;
    const doubleH1 = label.doubleH1 ? ` - ${label.doubleH1}` : "";
    const title = h1 + doubleH1;
    const nodeData = this.projectState.findNodeByPath(this.projectState.getProject().projectData, label.path, this.projectCache.uiLang())?.data;
    if (!nodeData)
      return;
    nodeData.prototype[this.projectCache.uiLang()].title = title;
    this.projectState.setModifiedDate();
  }
  /***** END OF EDITOR FUNCTIONS *****/
  /***** START OF APPROVAL FUNCTIONS *****/
  /** Toggle metadata approval for a path when user clicks approval div */
  updateApproval(value, path) {
    const nodeData = this.projectState.findNodeByPath(this.projectState.getProject().projectData, path, this.projectCache.uiLang())?.data;
    if (!nodeData)
      return;
    if (value) {
      nodeData.approved = __spreadProps(__spreadValues({}, nodeData.approved), { metadata: this.tableMetadata.hashMetadata(nodeData) });
      this.projectState.setModifiedDate();
    } else if (nodeData.approved) {
      nodeData.approved.metadata = void 0;
      this.projectState.setModifiedDate();
    }
  }
  /** Tracks which path was last clicked so we don't show hover effect until after pointer leaves */
  noPreviewPath = signal(null, ...ngDevMode ? [{ debugName: "noPreviewPath" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Cell style functions */
  approvalStatus(row) {
    const cells = row;
    const changed = (suffix) => ["title", "description", "keywords"].some((meta) => ["En", "Fr"].some((lang) => cells[`${meta}${lang}${suffix}`]?.content !== "noChange"));
    const approved = row.approved;
    if (changed("Proto") && !approved)
      return "changePendingReview";
    if (changed("Proto") && approved)
      return "changeApproved";
    if (changed("Live"))
      return "changeLive";
    if (!approved)
      return "noChangesPendingReview";
    return "noChangesApproved";
  }
  /***** END OF APPROVAL FUNCTIONS *****/
  /***** START OF TABLE STYLE FUNCTIONS *****/
  tooltip(content, label, key) {
    if (key.startsWith("title")) {
      return !this.isMatchForH1(content, label, key) ? marker("metadata.tooltip.notH1Match") : this.isTooLong(content, key) ? marker("metadata.tooltip.tooLongTitle") : void 0;
    } else {
      return this.isTooLong(content, key) ? marker("metadata.tooltip.tooLong") : void 0;
    }
  }
  /** Checks if title matches H1 - Double H1 */
  isMatchForH1(content, label, key) {
    if (!key.startsWith("title"))
      return true;
    const h1 = key.startsWith("titleEn") ? label.en.h1 : label.fr.h1;
    const doubleH1 = key.startsWith("titleEn") ? label.en.doubleH1 : label.fr.doubleH1;
    const expectedTitle = doubleH1 ? [" - ", " \u2013 ", " \u2014 ", ": ", " : "].map((sep) => h1.trim() + sep + doubleH1.trim()) : [h1.trim()];
    return expectedTitle.includes(content.trim());
  }
  /** Checks if metadata is within accepted character length */
  isTooLong(content, key) {
    const max = key.startsWith("title") ? 60 : 160;
    if (content !== "noChange") {
      return content.length > max;
    } else
      return false;
  }
  /** Checks if metadata is within accepted character length and returns green/red colour classes */
  colorClasses(content, label, key) {
    const tooLong = this.isTooLong(content, key);
    const notMatch = !this.isMatchForH1(content, label, key);
    return tooLong || notMatch ? "bg-red text-red" : "bg-green text-green";
  }
  /** Logic to determine if sync title button should be visible in a cell */
  showSync(row, key) {
    if (!key.endsWith("Proto"))
      return false;
    if (key.startsWith("titleEn")) {
      const content = row.titleEnProto.content === "noChange" ? row.titleEnBase.content : row.titleEnProto.content;
      return !this.isMatchForH1(content, row.label, key);
    } else if (key.startsWith("titleFr")) {
      const content = row.titleFrProto.content === "noChange" ? row.titleFrBase.content : row.titleFrProto.content;
      return !this.isMatchForH1(content, row.label, key);
    } else
      return false;
  }
  static \u0275fac = function TableMetadataComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TableMetadataComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TableMetadataComponent, selectors: [["aida-metadata"]], decls: 68, vars: 70, consts: [["content", ""], ["dt", ""], ["body", ""], ["header", ""], ["footer", ""], ["protoButtons", ""], [1, "min-w-min"], [1, "sticky-content"], [1, "sticky-container"], ["id", "wb-cont"], [1, "flex", "flex-column", "gap-2"], [1, "flex", "justify-content-between", "align-items-start"], [1, "flex", "gap-3", "align-items-end"], [3, "description", "versionsToShow"], [3, "allowLive", "allowPreview", "showLangs"], [3, "selectedNodes"], ["tabindex", "0", 1, "flex", "align-items-center", "gap-2", "p-1", "border-round", "border-1", "border-transparent", "cursor-pointer", "icon-toggle", 3, "no-preview", "class"], [1, "mb-0"], [1, "my-0"], [1, "h-2rem", "centered-label", "transition-duration-100", 3, "value"], [1, "flex", "flex-column", "gap-2", "mt-2"], [1, "flex", "gap-2", "align-items-center"], ["badgeSeverity", "primary", "icon", "pi pi-sliders-h", "outlined", "", "size", "large", "styleClass", "secondary-outline", 3, "click", "badge", "label"], ["dataKey", "label.en.path", "selectionMode", "multiple", "stripedRows", "", 3, "selectionChange", "selection", "globalFilterFields", "paginator", "rows", "rowsPerPageOptions", "scrollable", "value"], ["pTemplate", "header"], ["pTemplate", "emptymessage"], ["position", "right", "styleClass", "min-w-max", 3, "visibleChange", "visible", "closable"], [1, "list-none", "pl-0", "mt-0"], ["tabindex", "0", 1, "flex", "align-items-center", "gap-2", "p-1", "border-round", "border-1", "border-transparent", "cursor-pointer", "icon-toggle", 3, "click", "keydown.enter", "mouseleave"], [1, "icon-current", "pi", "text-5xl", "mt-1"], [1, "icon-preview", "pi", "text-5xl", "mt-1"], [3, "aidaTooltip"], [1, "pi", "pi-check-circle", "text-green", "text-8xl", "mt-1"], ["id", "edit-metadata", 1, "flex", "align-items-center", "gap-3"], [1, "m-0"], [1, "flex", "gap-2", "h-full"], ["styleClass", "flex-1", 1, "flex-1", "flex", "flex-column", 3, "legend"], [3, "changed", "isProto", "meta"], [3, "accepted", "changed", "base", "meta", "proto"], [1, "flex", "flex-row", "gap-6"], [1, "text-white", "text-outline", "text-lg"], ["rowspan", "2", 1, "sticky-table", "sticky-table-group-header", "sticky-table-checkbox"], [1, "w-3rem"], ["rowspan", "2", 1, "text-xl", "sticky-table", "sticky-table-group-header", "sticky-table-column", "px-3"], [1, "flex", "justify-content-between", "gap-4", "w-23rem"], [1, "flex", "gap-3", "min-w-min", "font-normal"], [1, "flex", "align-items-center", "gap-1"], ["rowspan", "2", 1, "text-xl", "sticky-table", "sticky-table-group-header", "border-left-3"], [1, "text-lg", "border-left-3", "sticky-table", "sticky-table-group-header"], [1, "sticky-table", "sticky-table-header", 3, "border-left-1", "border-left-3"], [1, "legend-box", "border-2", "surface-border", "border-round", "shadow-2", 3, "ngClass"], [1, "text-base"], [1, "sticky-table", "sticky-table-header"], [3, "pSelectableRow", "pSelectableRowIndex"], [1, "sticky-table", "sticky-table-checkbox", "border-bottom-1", "border-300"], [1, "flex", "align-items-center", "w-3rem"], [3, "value"], [3, "iconOnly", "selectedNodes"], [1, "sticky-table", "sticky-table-column", "border-bottom-1", "border-300", "py-2", "px-3"], [1, "flex", "flex-column", "text-left", "w-23rem"], [1, "text-lg", "font-medium", "text-color-secondary"], [1, "text-xl"], [1, "text-sm", "font-medium", "text-color-secondary", 3, "aidaTooltip"], [1, "mt-3", "mb-0"], [1, "border-left-3"], ["tabindex", "0", 1, "flex", "align-items-center", "gap-3", "p-1", "border-round", "border-1", "border-transparent", "icon-toggle", 3, "click", "keydown.enter", "mouseleave"], [1, "p-0", "min-w-min", 3, "border-left-1", "border-left-3"], [1, "mt-0"], [1, "p-0", "min-w-min"], [1, "flex", "justify-content-center", "py-5", "px-3", 3, "aidaTooltip"], [1, "pi", "pi-spinner", "pi-spin", "text-xl", "text-primary"], [1, "px-3", "py-1", "h-2rem", "border-bottom-1", "border-300", "white-space-nowrap", "min-w-max", "text-center"], [1, "flex", "justify-content-center", "p-5"], [1, "flex", "justify-content-center", "p-3", 3, "aidaTooltip"], [3, "metadataOnly", "selectedNodes"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "pi", "pi-minus", "text-xl", "text-color-secondary"], [1, "px-3", "py-1", "h-2rem", "border-bottom-1", "border-300", "white-space-nowrap", "min-w-max", "flex", "justify-content-center", "align-items-center", "gap-1", 3, "aidaTooltip"], [1, "material-icons-outlined"], [1, "px-3", "py-1"], [1, "text-center", "p-4"], [1, "flex", "justify-content-between", "align-items-end", "gap-2"], ["icon", "pi pi-times", "rounded", "", "severity", "secondary", "text", "", 1, "-mr-3", 3, "onClick"], [1, "flex", "gap-2"], [3, "allowLive", "allowPreview", "showFilter"], ["id", "search", "pInputText", "", "type", "text", 1, "min-w-min", "md:min-w-max", "w-full", 3, "ngModelChange", "input", "ngModel", "placeholder"], [1, "pi", "pi-search"], [1, "flex", "align-items-end", "gap-4"], [3, "allowLive", "allowPreview", "showMeta"], [1, "flex", "align-items-center", "gap-2", "font-bold", "text-lg"], ["size", "large", 3, "ngModelChange", "binary", "indeterminate", "inputId", "ngModel"], [3, "for"], [1, "list-none", "pl-2"], [1, "mt-1"], [1, "flex", "align-items-center", "gap-2", "pl-4"], ["size", "large", 3, "ngModelChange", "binary", "inputId", "ngModel"], [1, "flex", "justify-content-end", "gap-2"], ["icon", "pi pi-undo", "outlined", "", "styleClass", "secondary-outline", 3, "onClick", "label"], ["icon", "pi pi-save", 3, "onClick", "label"], ["fluid", "", "icon", "pi pi-pen-to-square", "outlined", "", "styleClass", "secondary-outline", 1, "flex", "justify-content-center", "px-5", "py-2", 3, "onClick", "label"], ["fluid", "", "icon", "pi pi-sync", "outlined", "", "styleClass", "secondary-outline", 1, "flex", "justify-content-center", "px-5", "py-2", 3, "aidaTooltip", "label"], ["fluid", "", "icon", "pi pi-sync", "outlined", "", "styleClass", "secondary-outline", 1, "flex", "justify-content-center", "px-5", "py-2", 3, "onClick", "aidaTooltip", "label"]], template: function TableMetadataComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "div", 8)(3, "h1", 9);
      \u0275\u0275text(4);
      \u0275\u0275pipe(5, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p");
      \u0275\u0275text(7);
      \u0275\u0275pipe(8, "translate");
      \u0275\u0275pipe(9, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "div", 10)(11, "div", 10)(12, "div", 11)(13, "div", 12);
      \u0275\u0275element(14, "aida-compare-select", 13);
      \u0275\u0275pipe(15, "translate");
      \u0275\u0275element(16, "aida-settings-project", 14);
      \u0275\u0275conditionalCreate(17, TableMetadataComponent_Conditional_17_Template, 1, 3, "aida-menu-page-actions", 15);
      \u0275\u0275conditionalCreate(18, TableMetadataComponent_Conditional_18_Template, 5, 11, "div", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(19, TableMetadataComponent_Conditional_19_Template, 1, 1);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(20, TableMetadataComponent_Conditional_20_Template, 8, 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "div", 10)(22, "h2", 17);
      \u0275\u0275text(23);
      \u0275\u0275pipe(24, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "p", 18);
      \u0275\u0275text(26);
      \u0275\u0275pipe(27, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "p-progressbar", 19);
      \u0275\u0275pipe(29, "number");
      \u0275\u0275template(30, TableMetadataComponent_ng_template_30_Template, 7, 8, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "p-progressbar", 19);
      \u0275\u0275pipe(33, "number");
      \u0275\u0275template(34, TableMetadataComponent_ng_template_34_Template, 7, 8, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(36, "div", 20)(37, "div", 7)(38, "h2", 17);
      \u0275\u0275text(39);
      \u0275\u0275pipe(40, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "p", 18);
      \u0275\u0275text(42);
      \u0275\u0275pipe(43, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "div", 10)(45, "div", 21)(46, "p-button", 22);
      \u0275\u0275pipe(47, "translate");
      \u0275\u0275listener("click", function TableMetadataComponent_Template_p_button_click_46_listener() {
        return ctx.showDrawer = true;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275element(48, "aida-menu-page-actions", 15);
      \u0275\u0275elementStart(49, "span");
      \u0275\u0275text(50);
      \u0275\u0275pipe(51, "translate");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(52, "div")(53, "p-table", 23, 1);
      \u0275\u0275twoWayListener("selectionChange", function TableMetadataComponent_Template_p_table_selectionChange_53_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.selection.selectedRows, $event) || (ctx.selection.selectedRows = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275template(55, TableMetadataComponent_ng_template_55_Template, 19, 6, "ng-template", 24)(56, TableMetadataComponent_ng_template_56_Template, 22, 22, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(58, TableMetadataComponent_ng_template_58_Template, 4, 4, "ng-template", 25);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(59, "p-drawer", 26);
      \u0275\u0275twoWayListener("visibleChange", function TableMetadataComponent_Template_p_drawer_visibleChange_59_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.showDrawer, $event) || (ctx.showDrawer = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275template(60, TableMetadataComponent_ng_template_60_Template, 23, 24, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      \u0275\u0275repeaterCreate(62, TableMetadataComponent_For_63_Template, 9, 6, "ul", 27, _forTrack0);
      \u0275\u0275template(64, TableMetadataComponent_ng_template_64_Template, 5, 6, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(66, TableMetadataComponent_ng_template_66_Template, 3, 4, "ng-template", null, 5, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      let tmp_9_0;
      let tmp_15_0;
      let tmp_16_0;
      let tmp_17_0;
      let tmp_18_0;
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 41, "metadata._title"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(8, 43, "metadata.description"), "", \u0275\u0275pipeBind1(9, 45, "metadata.description2"));
      \u0275\u0275advance(4);
      \u0275\u0275classMap(ctx.styleCardService.cardStyles(void 0, void 0, void 0, void 0, ((tmp_9_0 = ctx.selectedRow()) == null ? null : tmp_9_0.approved) ? "border-green" : void 0));
      \u0275\u0275advance(3);
      \u0275\u0275property("description", \u0275\u0275pipeBind1(15, 47, "metadata.pageOptions.description"))("versionsToShow", 0);
      \u0275\u0275advance(2);
      \u0275\u0275property("allowLive", true)("allowPreview", true)("showLangs", true);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_15_0 = ctx.selectedNode()) ? 17 : -1, tmp_15_0);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_16_0 = ctx.selectedRow()) ? 18 : -1, tmp_16_0);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_17_0 = ctx.selectedRow()) ? 19 : -1, tmp_17_0);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_18_0 = (tmp_18_0 = ctx.selectedNode()) == null ? null : tmp_18_0.data) ? 20 : -1, tmp_18_0);
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.styleCardService.cardStyles());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 49, "metadata.progress.header"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(27, 51, "metadata.progress.description"));
      \u0275\u0275advance(2);
      \u0275\u0275property("value", \u0275\u0275pipeBind2(29, 53, ctx.liveChangesRows() / ctx.changedRows() * 100, "1.0-0"));
      \u0275\u0275advance(4);
      \u0275\u0275property("value", \u0275\u0275pipeBind2(33, 56, ctx.approvedRows() / ctx.rows().length * 100, "1.0-0"));
      \u0275\u0275advance(4);
      \u0275\u0275classMap(ctx.styleCardService.cardStyles());
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(40, 59, "metadata.allPages.header"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(43, 61, "metadata.allPages.description"));
      \u0275\u0275advance(4);
      \u0275\u0275property("badge", ctx.filterCount())("label", \u0275\u0275pipeBind1(47, 63, "common.filter"));
      \u0275\u0275advance(2);
      \u0275\u0275property("selectedNodes", ctx.selection.selectedNodes());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(51, 65, "common.pagesSelected", \u0275\u0275pureFunction1(68, _c0, ctx.selection.selectedNodes().length)));
      \u0275\u0275advance(2);
      \u0275\u0275classProp("stuck-x", ctx.stuck.stuckX())("stuck-y", ctx.stuck.stuckY());
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("selection", ctx.selection.selectedRows);
      \u0275\u0275property("globalFilterFields", ctx.filterFields())("paginator", ctx.visibleRows().length > 25)("rows", 50)("rowsPerPageOptions", ctx.rowsPerPageOptions)("scrollable", false)("value", ctx.visibleRows());
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("visible", ctx.showDrawer);
      \u0275\u0275property("closable", false);
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.columnGroups());
    }
  }, dependencies: [
    CommonModule,
    NgClass,
    NgTemplateOutlet,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    ButtonModule,
    Button,
    PrimeTemplate,
    CheckboxModule,
    Checkbox,
    DrawerModule,
    Drawer,
    FieldsetModule,
    Fieldset,
    IconFieldModule,
    IconField,
    InputIconModule,
    InputIcon,
    InputTextModule,
    InputText,
    ProgressBarModule,
    ProgressBar,
    TableModule,
    Table,
    SelectableRow,
    TableCheckbox,
    TableHeaderCheckbox,
    AiMetadataComponent,
    CompareSelectComponent,
    EditMetadataComponent,
    MenuPageActionsComponent,
    SettingsProjectComponent,
    TooltipDirective,
    DecimalPipe,
    TranslatePipe
  ], styles: ['\n[_nghost-%COMP%] {\n  --group-header-height: 3rem;\n  --checkbox-width: 5rem;\n  --padding-left: 1.5rem;\n  --margin-left: -1.5rem;\n}\ntd[_ngcontent-%COMP%], \nth[_ngcontent-%COMP%] {\n  vertical-align: top;\n}\n  .p-datatable-table-container {\n  overflow: visible !important;\n}\n[_nghost-%COMP%]     .p-datatable-thead {\n  z-index: 10;\n}\n.sticky-table[_ngcontent-%COMP%] {\n  margin-left: calc(var(--margin-left));\n  padding-left: calc(var(--padding-left));\n  position: sticky;\n}\n.sticky-table[_ngcontent-%COMP%]:not(.sticky-table-header):not(.sticky-table-group-header) {\n  background-color: inherit;\n}\n[_nghost-%COMP%]     .p-datatable-tbody > tr.p-datatable-row-selected > .sticky-table {\n  background-color: var(--p-content-background);\n  background-image: linear-gradient(var(--p-highlight-background), var(--p-highlight-background));\n}\n.sticky-table-checkbox[_ngcontent-%COMP%] {\n  left: var(--mobile-nav-width);\n  width: var(--checkbox-width);\n  z-index: 2;\n}\n.sticky-table-column[_ngcontent-%COMP%] {\n  left: calc(var(--mobile-nav-width) + var(--checkbox-width));\n  z-index: 1;\n}\n.sticky-table-group-header[_ngcontent-%COMP%] {\n  top: 0;\n  height: var(--group-header-height);\n  z-index: 2;\n}\n.sticky-table-header[_ngcontent-%COMP%] {\n  top: var(--group-header-height);\n  z-index: 1;\n}\n.sticky-table-column.sticky-table-header[_ngcontent-%COMP%], \n.sticky-table-column.sticky-table-group-header[_ngcontent-%COMP%], \n.sticky-table-checkbox.sticky-table-header[_ngcontent-%COMP%], \n.sticky-table-checkbox.sticky-table-group-header[_ngcontent-%COMP%] {\n  z-index: 3;\n}\n.icon-toggle[_ngcontent-%COMP%]   .icon-preview[_ngcontent-%COMP%] {\n  display: none;\n}\n.icon-toggle[_ngcontent-%COMP%]:not(.no-preview):hover   .icon-current[_ngcontent-%COMP%] {\n  display: none;\n}\n.icon-toggle[_ngcontent-%COMP%]:not(.no-preview):hover   .icon-preview[_ngcontent-%COMP%] {\n  display: inline-block;\n}\n.sticky-table[_ngcontent-%COMP%]::before, \n.sticky-table[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  pointer-events: none;\n  opacity: 0;\n  transition: opacity 0.15s;\n}\n.sticky-table-column[_ngcontent-%COMP%]::after {\n  top: 0;\n  bottom: 0;\n  right: 0;\n  width: 8px;\n  transform: translateX(100%);\n  background:\n    linear-gradient(\n      to right,\n      rgb(0 0 0 / 0.16),\n      transparent);\n}\n.sticky-table-header[_ngcontent-%COMP%]::before, \n.sticky-table-group-header[rowspan="2"][_ngcontent-%COMP%]::before {\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: 8px;\n  transform: translateY(100%);\n  background:\n    linear-gradient(\n      to bottom,\n      rgb(0 0 0 / 0.16),\n      transparent);\n}\n.stuck-x[_ngcontent-%COMP%]   .sticky-table-column[_ngcontent-%COMP%]::after, \n.stuck-y[_ngcontent-%COMP%]   .sticky-table-header[_ngcontent-%COMP%]::before, \n.stuck-y[_ngcontent-%COMP%]   .sticky-table-group-header[rowspan="2"][_ngcontent-%COMP%]::before {\n  opacity: 1;\n}\n.legend-box[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  border-radius: 4px;\n  flex-shrink: 0;\n}\ntd[_ngcontent-%COMP%]:has([data-tooltip]:hover), \nth[_ngcontent-%COMP%]:has([data-tooltip]:hover) {\n  z-index: 20;\n}\n.sticky-container[_ngcontent-%COMP%] {\n  width: calc(100vw - var(--mobile-nav-width) - 3rem);\n}\n.sticky-content[_ngcontent-%COMP%] {\n  position: sticky;\n  width: fit-content;\n  left: var(--mobile-nav-width);\n  margin-left: calc(var(--margin-left));\n  padding-left: calc(var(--padding-left));\n}\n@media screen and (min-width: 768px) {\n  .sticky-table-column[_ngcontent-%COMP%] {\n    left: calc(var(--desktop-nav-width) + var(--checkbox-width));\n  }\n  .sticky-table-checkbox[_ngcontent-%COMP%], \n   .sticky-content[_ngcontent-%COMP%] {\n    left: var(--desktop-nav-width);\n  }\n  .sticky-container[_ngcontent-%COMP%] {\n    width: calc(100vw - var(--desktop-nav-width) - 10rem);\n  }\n}\n/*# sourceMappingURL=sticky-Q3DK2DNG.css.map */'], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TableMetadataComponent, [{
    type: Component,
    args: [{ selector: "aida-metadata", imports: [
      CommonModule,
      FormsModule,
      TranslatePipe,
      ButtonModule,
      CheckboxModule,
      DrawerModule,
      FieldsetModule,
      IconFieldModule,
      InputIconModule,
      InputTextModule,
      ProgressBarModule,
      TableModule,
      AiMetadataComponent,
      CompareSelectComponent,
      EditMetadataComponent,
      MenuPageActionsComponent,
      SettingsProjectComponent,
      TooltipDirective
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="min-w-min">
  <div class="sticky-content">
    <div class="sticky-container">
      <h1 id="wb-cont">{{ 'metadata._title' | translate }}</h1>
      <p>{{ 'metadata.description' | translate }}{{ 'metadata.description2' | translate }}</p>

      <div class="flex flex-column gap-2">
        <div [class]="styleCardService.cardStyles(undefined, undefined, undefined, undefined, selectedRow()?.approved ? 'border-green' : undefined)" class="flex flex-column gap-2">
          <div class="flex justify-content-between align-items-start">
            <div class="flex gap-3 align-items-end">
              <aida-compare-select [description]="'metadata.pageOptions.description' | translate" [versionsToShow]="0" />
              <aida-settings-project [allowLive]="true" [allowPreview]="true" [showLangs]="true" />
              @if (selectedNode(); as node) {
                <aida-menu-page-actions [selectedNodes]="[node]" />
              }
              @if (selectedRow(); as row) {
                <div
                  [class.no-preview]="noPreviewPath() === row.label[projectCache.uiLang()].path"
                  [class]="row.approved ? 'hover:bg-green hover:border-green' : 'hover:bg-red hover:border-red'"
                  (click)="$event.stopPropagation(); noPreviewPath.set(row.label[projectCache.uiLang()].path); updateApproval(!row.approved, row.label[projectCache.uiLang()].path)"
                  (keydown.enter)="$event.stopPropagation(); updateApproval(!row.approved, row.label[projectCache.uiLang()].path)"
                  (mouseleave)="noPreviewPath.set(null)"
                  class="flex align-items-center gap-2 p-1 border-round border-1 border-transparent cursor-pointer icon-toggle"
                  tabindex="0"
                >
                  <i [class]="row.approved ? 'pi-check-circle text-green' : 'pi-circle text-red'" class="icon-current pi text-5xl mt-1"></i>
                  <i [class]="row.approved ? 'pi-circle text-green' : 'pi-check-circle text-red'" class="icon-preview pi text-5xl mt-1"></i>
                  {{ 'metadata.status.' + approvalStatus(row) | translate }}
                </div>
              }
            </div>
            @if (selectedRow(); as row) {
              @if (row.approved) {
                <div [aidaTooltip]="'metadata.status.' + approvalStatus(row) | translate">
                  <i class="pi pi-check-circle text-green text-8xl mt-1"></i>
                </div>
              }
            }
          </div>
          @if (selectedNode()?.data; as nodeData) {
            <div id="edit-metadata" class="flex align-items-center gap-3">
              <div>
                @if (nodeData.prototype?.[projectCache.uiLang()]?.doubleH1; as doubleH1) {
                  <p class="mb-0">{{ doubleH1 }}</p>
                }
                <h2 class="m-0">{{ nodeData.prototype?.[projectCache.uiLang()]?.h1 }}</h2>
              </div>
            </div>

            <div class="flex gap-2 h-full">
              @if (projectCache.selectedLangs() !== 'fr') {
                @if (nodeData.prototype?.en; as protoMeta) {
                  <p-fieldset [legend]="'common.language.english' | translate" class="flex-1 flex flex-column" styleClass="flex-1">
                    @if (nodeData.metadataReview?.en; as aiMeta) {
                      <h3 class="my-0">{{ 'metadata.reviewAI.header' | translate }}</h3>
                      <p class="my-0">{{ 'metadata.reviewAI.description' | translate }}</p>
                      <aida-ai-metadata [base]="nodeData.baseline!.en" [meta]="aiMeta" [proto]="protoMeta" (accepted)="onMetaAccepted('en', $event)" (changed)="onMetaChanged()" />
                    }
                    <h3 class="mb-0">{{ 'metadata.editProto.header' | translate }}</h3>
                    <p class="my-0">{{ 'metadata.editProto.description' | translate }}</p>
                    <aida-edit-metadata [isProto]="true" [meta]="protoMeta" (changed)="onMetaChanged()" />
                  </p-fieldset>
                }
              }
              @if (projectCache.selectedLangs() !== 'en') {
                @if (nodeData.prototype?.fr; as protoMeta) {
                  <p-fieldset [legend]="'common.language.french' | translate" class="flex-1 flex flex-column" styleClass="flex-1">
                    @if (nodeData.metadataReview?.fr; as aiMeta) {
                      <h3 class="my-0">{{ 'metadata.reviewAI.header' | translate }}</h3>
                      <p class="my-0">{{ 'metadata.reviewAI.description' | translate }}</p>
                      <aida-ai-metadata [base]="nodeData.baseline!.fr" [meta]="aiMeta" [proto]="protoMeta" (accepted)="onMetaAccepted('fr', $event)" (changed)="onMetaChanged()" />
                    }
                    <h3 class="mb-0">{{ 'metadata.editProto.header' | translate }}</h3>
                    <p class="my-0">{{ 'metadata.editProto.description' | translate }}</p>
                    <aida-edit-metadata [isProto]="true" [meta]="protoMeta" (changed)="onMetaChanged()" />
                  </p-fieldset>
                }
              }
            </div>
          }
        </div>
        <div [class]="styleCardService.cardStyles()" class="flex flex-column gap-2">
          <h2 class="mb-0">{{ 'metadata.progress.header' | translate }}</h2>
          <p class="my-0">{{ 'metadata.progress.description' | translate }}</p>
          <p-progressbar [value]="(liveChangesRows() / changedRows()) * 100 | number: '1.0-0'" class="h-2rem centered-label transition-duration-100">
            <ng-template #content>
              <div class="flex flex-row gap-6">
                <span class="text-white text-outline text-lg">{{ 'metadata.progress.pagesChanged' | translate }}</span>
                <span class="text-white text-outline text-lg">{{ liveChangesRows() }}/{{ changedRows() }} {{ ('common.pages' | translate).toLowerCase() }}</span>
              </div>
            </ng-template>
          </p-progressbar>
          <p-progressbar [value]="(approvedRows() / rows().length) * 100 | number: '1.0-0'" class="h-2rem centered-label transition-duration-100">
            <ng-template #content>
              <div class="flex flex-row gap-6">
                <span class="text-white text-outline text-lg">{{ 'metadata.progress.pagesReviewed' | translate }}</span>
                <span class="text-white text-outline text-lg">{{ approvedRows() }}/{{ rows().length }} {{ ('common.pages' | translate).toLowerCase() }}</span>
              </div>
            </ng-template>
          </p-progressbar>
        </div>
      </div>
    </div>
  </div>
  <div [class]="styleCardService.cardStyles()" class="flex flex-column gap-2 mt-2">
    <div class="sticky-content">
      <h2 class="mb-0">{{ 'metadata.allPages.header' | translate }}</h2>
      <p class="my-0">{{ 'metadata.allPages.description' | translate }}</p>
      <div class="flex flex-column gap-2">
        <div class="flex gap-2 align-items-center">
          <p-button
            [badge]="filterCount()"
            [label]="'common.filter' | translate"
            (click)="showDrawer = true"
            badgeSeverity="primary"
            icon="pi pi-sliders-h"
            outlined
            size="large"
            styleClass="secondary-outline"
          />
          <aida-menu-page-actions [selectedNodes]="selection.selectedNodes()" />
          <span>{{ 'common.pagesSelected' | translate: { count: selection.selectedNodes().length } }}</span>
        </div>
      </div>
    </div>
    <div [class.stuck-x]="stuck.stuckX()" [class.stuck-y]="stuck.stuckY()">
      <p-table
        [(selection)]="selection.selectedRows"
        [globalFilterFields]="filterFields()"
        [paginator]="visibleRows().length > 25"
        [rows]="50"
        [rowsPerPageOptions]="rowsPerPageOptions"
        [scrollable]="false"
        [value]="visibleRows()"
        #dt
        dataKey="label.en.path"
        selectionMode="multiple"
        stripedRows
      >
        <ng-template pTemplate="header">
          <tr>
            <th class="sticky-table sticky-table-group-header sticky-table-checkbox" rowspan="2">
              <div class="w-3rem">
                <p-tableHeaderCheckbox />
              </div>
            </th>
            <th class="text-xl sticky-table sticky-table-group-header sticky-table-column px-3" rowspan="2">
              <div class="flex justify-content-between gap-4 w-23rem">
                {{ 'pageOptions.page' | translate }}
                <div class="flex gap-3 min-w-min font-normal">
                  @for (item of tableService.legendItems(); track item.text) {
                    <div class="flex align-items-center gap-1">
                      @for (colour of item.context; track $index) {
                        <div [ngClass]="colour" class="legend-box border-2 surface-border border-round shadow-2"></div>
                      }
                      <span class="text-base">{{ item.text | translate }}</span>
                    </div>
                  }
                </div>
              </div>
            </th>
            <th class="text-xl sticky-table sticky-table-group-header border-left-3" rowspan="2">{{ 'common.reviewed' | translate }}</th>
            @for (group of groups(); track group.name) {
              <th [attr.colspan]="group.span" class="text-lg border-left-3 sticky-table sticky-table-group-header">{{ group.name }}</th>
            }
          </tr>
          <tr>
            @for (column of visibleColumns(); track column.key) {
              <th [class.border-left-1]="!column.isGroupStart" [class.border-left-3]="column.isGroupStart" class="sticky-table sticky-table-header">{{ column.version }}</th>
            }
          </tr>
        </ng-template>
        <ng-template #body let-row let-rowIndex="rowIndex">
          <tr [class]="row.style" [pSelectableRow]="row" [pSelectableRowIndex]="rowIndex">
            <td class="sticky-table sticky-table-checkbox border-bottom-1 border-300">
              <div class="flex align-items-center w-3rem">
                <p-tableCheckbox [value]="row" />
                @if (tableService.getNode(row.label); as node) {
                  <aida-menu-page-actions [iconOnly]="true" [selectedNodes]="node" />
                }
              </div>
            </td>
            <th class="sticky-table sticky-table-column border-bottom-1 border-300 py-2 px-3">
              <div class="flex flex-column text-left w-23rem">
                <span class="text-lg font-medium text-color-secondary">{{ row.label[projectCache.uiLang()].doubleH1 }}</span>
                <span class="text-xl">{{ row.label[projectCache.uiLang()].h1 }}</span>
                <span [aidaTooltip]="row.label[projectCache.uiLang()].path" class="text-sm font-medium text-color-secondary">{{ '/' + row.label[projectCache.uiLang()].path.split('/').pop() }}</span>
                @if (row.status.length > 0) {
                  <div class="mt-3 mb-0">
                    {{ 'common.notes' | translate }}
                    <ul class="mt-0">
                      @for (status of row.status; track status) {
                        <li>{{ status | translate }}</li>
                      }
                    </ul>
                  </div>
                }
              </div>
            </th>
            <td class="border-left-3">
              <div
                [class.no-preview]="noPreviewPath() === row.label[projectCache.uiLang()].path"
                [class]="row.approved ? 'hover:bg-green hover:border-green' : 'hover:bg-red hover:border-red'"
                (click)="$event.stopPropagation(); noPreviewPath.set(row.label[projectCache.uiLang()].path); updateApproval(!row.approved, row.label[projectCache.uiLang()].path)"
                (keydown.enter)="$event.stopPropagation(); updateApproval(!row.approved, row.label[projectCache.uiLang()].path)"
                (mouseleave)="noPreviewPath.set(null)"
                class="flex align-items-center gap-3 p-1 border-round border-1 border-transparent icon-toggle"
                tabindex="0"
              >
                <i [class]="row.approved ? 'pi-check-circle text-green' : 'pi-circle text-red'" class="icon-current pi text-5xl mt-1"></i>
                <i [class]="row.approved ? 'pi-circle text-green' : 'pi-check-circle text-red'" class="icon-preview pi text-5xl mt-1"></i>
                {{ 'metadata.status.' + approvalStatus(row) | translate }}
              </div>
            </td>
            @for (column of visibleColumns(); track column.key) {
              <td [class.border-left-1]="!column.isGroupStart" [class.border-left-3]="column.isGroupStart" class="p-0 min-w-min">
                @if (column.type && projectState.isLoading(row.label.en.path, column.type)) {
                  <div
                    [aidaTooltip]="column.type === 'aiMetadata' ? ('metadata.loading.generatingMeta' | translate) : ('metadata.loading.refreshingMeta' | translate)"
                    class="flex justify-content-center py-5 px-3"
                  >
                    <i class="pi pi-spinner pi-spin text-xl text-primary"></i>
                  </div>
                } @else {
                  @if (row[column.key].content === 'noChange') {
                    <div class="px-3 py-1 h-2rem border-bottom-1 border-300 white-space-nowrap min-w-max text-center">
                      {{ 'common.noChange' | translate }}
                    </div>

                    @if (column.type === 'aiMetadata' && tableService.getNode(row.label); as node) {
                      <div class="flex justify-content-center p-5">
                        <aida-menu-page-actions [metadataOnly]="true" [selectedNodes]="node" />
                      </div>
                    } @else if (column.type === 'prototype') {
                      <ng-container *ngTemplateOutlet="protoButtons; context: { row: row, column: column }" />
                    } @else {
                      <div [aidaTooltip]="'common.noChange' | translate" class="flex justify-content-center p-3">
                        <i class="pi pi-minus text-xl text-color-secondary"></i>
                      </div>
                    }
                  } @else {
                    <div
                      [aidaTooltip]="tooltip(row[column.key].content, row.label, column.key) | translate"
                      [class]="colorClasses(row[column.key].content, row.label, column.key)"
                      class="px-3 py-1 h-2rem border-bottom-1 border-300 white-space-nowrap min-w-max flex justify-content-center align-items-center gap-1"
                    >
                      @if (!isMatchForH1(row[column.key].content, row.label, column.key)) {
                        <span class="material-icons-outlined">sync_problem</span>
                      }
                      {{ row[column.key].content.length }}/{{ column.key.startsWith('title') ? '60' : '160' }} {{ 'common.characters' | translate }}
                    </div>
                    <div class="px-3 py-1">
                      {{ row[column.key].content }}
                    </div>
                    @if (column.type === 'prototype') {
                      <ng-container *ngTemplateOutlet="protoButtons; context: { row: row, column: column }" />
                    }
                  }
                }
              </td>
            }
          </tr>
        </ng-template>
        <ng-template pTemplate="emptymessage">
          <tr>
            <td [attr.colspan]="visibleColumns().length + 3" class="text-center p-4">
              {{ 'inventory.emptyMessage' | translate }}
            </td>
          </tr>
        </ng-template>
      </p-table>
    </div>
  </div>

  <p-drawer [(visible)]="showDrawer" [closable]="false" position="right" styleClass="min-w-max">
    <ng-template #header>
      <div class="flex flex-column gap-2">
        <div class="flex justify-content-between align-items-end gap-2">
          <h2 class="m-0">{{ 'common.rowFilters' | translate }}</h2>
          @if (dt.filteredValue) {
            <span>
              {{ 'common.showingRows' | translate: { shown: dt.filteredValue.length, total: dt.value.length } }}
            </span>
          }
          <p-button (onClick)="showDrawer = false" class="-mr-3" icon="pi pi-times" rounded severity="secondary" text />
        </div>
        <div class="flex gap-2">
          <aida-settings-project [allowLive]="true" [allowPreview]="true" [showFilter]="true">
            <p-iconfield>
              <input
                id="search"
                [(ngModel)]="searchTerm"
                [placeholder]="'common.search' | translate"
                (input)="dt.filterGlobal(generatePath($event.target.value), 'contains')"
                class="min-w-min md:min-w-max w-full"
                pInputText
                type="text"
              />
              <p-inputicon class="pi pi-search" />
            </p-iconfield>
          </aida-settings-project>
        </div>
        <div class="flex align-items-end gap-4">
          <h2 class="mb-0">{{ 'common.columnFilters' | translate }}</h2>
          @if (visibleColumns().length !== columns().length) {
            <span>
              {{ 'common.showingColumns' | translate: { shown: visibleColumns().length, total: columns().length } }}
            </span>
          }
        </div>
        <aida-settings-project [allowLive]="true" [allowPreview]="true" [showLangs]="true" />
        <aida-settings-project [allowLive]="true" [allowPreview]="true" [showMeta]="true" />
        <p class="mb-0">{{ 'common.chooseColumns' | translate }}</p>
      </div>
    </ng-template>

    @for (group of columnGroups(); track group.group) {
      @let state = visible.groupState(group.cols);
      <ul class="list-none pl-0 mt-0">
        <li>
          <div class="flex align-items-center gap-2 font-bold text-lg">
            <p-checkbox
              [binary]="true"
              [indeterminate]="state === 'some'"
              [inputId]="'g-' + group.group"
              [ngModel]="state === 'all'"
              (ngModelChange)="visible.setGroup(group.cols, $event)"
              size="large"
            />
            <label [for]="'g-' + group.group">{{ group.group }}</label>
          </div>
          <ul class="list-none pl-2">
            @for (col of group.cols; track col.key) {
              <li class="mt-1">
                <div class="flex align-items-center gap-2 pl-4">
                  <p-checkbox [binary]="true" [inputId]="col.key" [ngModel]="visible.isVisible(col.key)" (ngModelChange)="visible.setColumn(col.key, $event)" size="large" />
                  <label [for]="col.key">{{ col.column }}</label>
                </div>
              </li>
            }
          </ul>
        </li>
      </ul>
    }
    <ng-template #footer>
      <div class="flex justify-content-end gap-2">
        <p-button [label]="'common.restoreDefault' | translate" (onClick)="visible.restore()" icon="pi pi-undo" outlined styleClass="secondary-outline" />
        <p-button [label]="'common.saveDefault' | translate" (onClick)="visible.save(); showDrawer = false" icon="pi pi-save" />
      </div>
    </ng-template>
  </p-drawer>
</div>

<ng-template #protoButtons let-column="column" let-row="row">
  <p-button
    [label]="'metadata.editButton' | translate"
    (onClick)="editMeta(row.label[projectCache.uiLang()].path)"
    class="flex justify-content-center px-5 py-2"
    fluid
    icon="pi pi-pen-to-square"
    outlined
    styleClass="secondary-outline"
  />
  @if (showSync(row, column.key)) {
    <p-button
      [aidaTooltip]="'metadata.tooltip.generateTitle' | translate"
      [label]="'metadata.syncTitle' | translate"
      (onClick)="generateTitleFromH1(row.label[projectCache.uiLang()])"
      class="flex justify-content-center px-5 py-2"
      fluid
      icon="pi pi-sync"
      outlined
      styleClass="secondary-outline"
    />
  }
</ng-template>
`, styles: ['/* src/sticky.css */\n:host {\n  --group-header-height: 3rem;\n  --checkbox-width: 5rem;\n  --padding-left: 1.5rem;\n  --margin-left: -1.5rem;\n}\ntd,\nth {\n  vertical-align: top;\n}\n::ng-deep .p-datatable-table-container {\n  overflow: visible !important;\n}\n:host ::ng-deep .p-datatable-thead {\n  z-index: 10;\n}\n.sticky-table {\n  margin-left: calc(var(--margin-left));\n  padding-left: calc(var(--padding-left));\n  position: sticky;\n}\n.sticky-table:not(.sticky-table-header):not(.sticky-table-group-header) {\n  background-color: inherit;\n}\n:host ::ng-deep .p-datatable-tbody > tr.p-datatable-row-selected > .sticky-table {\n  background-color: var(--p-content-background);\n  background-image: linear-gradient(var(--p-highlight-background), var(--p-highlight-background));\n}\n.sticky-table-checkbox {\n  left: var(--mobile-nav-width);\n  width: var(--checkbox-width);\n  z-index: 2;\n}\n.sticky-table-column {\n  left: calc(var(--mobile-nav-width) + var(--checkbox-width));\n  z-index: 1;\n}\n.sticky-table-group-header {\n  top: 0;\n  height: var(--group-header-height);\n  z-index: 2;\n}\n.sticky-table-header {\n  top: var(--group-header-height);\n  z-index: 1;\n}\n.sticky-table-column.sticky-table-header,\n.sticky-table-column.sticky-table-group-header,\n.sticky-table-checkbox.sticky-table-header,\n.sticky-table-checkbox.sticky-table-group-header {\n  z-index: 3;\n}\n.icon-toggle .icon-preview {\n  display: none;\n}\n.icon-toggle:not(.no-preview):hover .icon-current {\n  display: none;\n}\n.icon-toggle:not(.no-preview):hover .icon-preview {\n  display: inline-block;\n}\n.sticky-table::before,\n.sticky-table::after {\n  content: "";\n  position: absolute;\n  pointer-events: none;\n  opacity: 0;\n  transition: opacity 0.15s;\n}\n.sticky-table-column::after {\n  top: 0;\n  bottom: 0;\n  right: 0;\n  width: 8px;\n  transform: translateX(100%);\n  background:\n    linear-gradient(\n      to right,\n      rgb(0 0 0 / 0.16),\n      transparent);\n}\n.sticky-table-header::before,\n.sticky-table-group-header[rowspan="2"]::before {\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: 8px;\n  transform: translateY(100%);\n  background:\n    linear-gradient(\n      to bottom,\n      rgb(0 0 0 / 0.16),\n      transparent);\n}\n.stuck-x .sticky-table-column::after,\n.stuck-y .sticky-table-header::before,\n.stuck-y .sticky-table-group-header[rowspan="2"]::before {\n  opacity: 1;\n}\n.legend-box {\n  width: 20px;\n  height: 20px;\n  border-radius: 4px;\n  flex-shrink: 0;\n}\ntd:has([data-tooltip]:hover),\nth:has([data-tooltip]:hover) {\n  z-index: 20;\n}\n.sticky-container {\n  width: calc(100vw - var(--mobile-nav-width) - 3rem);\n}\n.sticky-content {\n  position: sticky;\n  width: fit-content;\n  left: var(--mobile-nav-width);\n  margin-left: calc(var(--margin-left));\n  padding-left: calc(var(--padding-left));\n}\n@media screen and (min-width: 768px) {\n  .sticky-table-column {\n    left: calc(var(--desktop-nav-width) + var(--checkbox-width));\n  }\n  .sticky-table-checkbox,\n  .sticky-content {\n    left: var(--desktop-nav-width);\n  }\n  .sticky-container {\n    width: calc(100vw - var(--desktop-nav-width) - 10rem);\n  }\n}\n/*# sourceMappingURL=sticky-Q3DK2DNG.css.map */\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TableMetadataComponent, { className: "TableMetadataComponent", filePath: "src/app/views/tasks/table-metadata/table-metadata.component.ts", lineNumber: 76 });
})();
export {
  TableMetadataComponent
};
//# sourceMappingURL=chunk-EU6KOJK6.js.map
