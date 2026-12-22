import {
  require_types
} from "./chunk-YIFK26D6.js";
import {
  PagePrompts,
  ProblemPrompts
} from "./chunk-3CBLTY7M.js";
import {
  AiPromptService,
  OpenRouterService,
  OutputFragment,
  OutputKey,
  PagePromptKey,
  ProblemPromptKey,
  RoleFragment,
  RoleKey,
  RubricFragment,
  RubricKey,
  SkillPromptKey,
  SkillPrompts,
  ToolsPromptKey,
  ToolsPrompts
} from "./chunk-GGFDKVG4.js";
import {
  MultiSelect,
  MultiSelectModule
} from "./chunk-FJXFECDZ.js";
import {
  ProgressSpinner,
  ProgressSpinnerModule
} from "./chunk-YLQNP567.js";
import {
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  TabsModule
} from "./chunk-MKAFARNR.js";
import {
  Fieldset,
  FieldsetModule
} from "./chunk-F3MQ27AH.js";
import {
  Textarea,
  TextareaModule
} from "./chunk-YDYVGMUA.js";
import "./chunk-HXQG4WAT.js";
import {
  RadioButton,
  RadioButtonModule
} from "./chunk-O7ZB6MOE.js";
import "./chunk-WPFFAGKO.js";
import {
  StyleCardService
} from "./chunk-QMQFXJD2.js";
import {
  marker
} from "./chunk-NJX644NS.js";
import {
  Message,
  MessageModule
} from "./chunk-CPYQQCEQ.js";
import {
  IftaLabel,
  IftaLabelModule
} from "./chunk-KDF37PHW.js";
import {
  ExportGitHubService
} from "./chunk-HJ362DOP.js";
import "./chunk-SQ4QXD42.js";
import "./chunk-JFBTM4UU.js";
import {
  SignInService
} from "./chunk-GGKV2WXM.js";
import "./chunk-BYRBR5IJ.js";
import "./chunk-ALB6PAAF.js";
import "./chunk-5Q3TKZLC.js";
import {
  Checkbox,
  CheckboxModule
} from "./chunk-5STAPUKO.js";
import "./chunk-PYECXSJN.js";
import {
  Select,
  SelectModule
} from "./chunk-KBSFYQVQ.js";
import "./chunk-X4JIJ356.js";
import {
  UserSettingsService
} from "./chunk-J45NQLTQ.js";
import {
  Button,
  ButtonModule,
  CommonModule,
  DefaultValueAccessor,
  FormsModule,
  JsonPipe,
  NgControlStatus,
  NgModel,
  PrimeTemplate
} from "./chunk-P7XVOF4I.js";
import {
  ChangeDetectionStrategy,
  Component,
  TranslatePipe,
  TranslateService,
  ViewChild,
  computed,
  effect,
  inject,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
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
  __toESM
} from "./chunk-YCXP4XZS.js";

// src/app/views/toolbox/dev-tools/prompt-editor-backup/prompt-editor.component.ts
var import_types = __toESM(require_types());
var _c0 = ["diffContainer"];
var _c1 = ["filePreview"];
var _forTrack0 = ($index, $item) => $item.value;
var _forTrack1 = ($index, $item) => $item.key;
var _forTrack2 = ($index, $item) => $item.enumKey;
function PromptEditorBackupComponent_For_10_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1, "edit");
    \u0275\u0275elementEnd();
  }
}
function PromptEditorBackupComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-tab", 26);
    \u0275\u0275listener("click", function PromptEditorBackupComponent_For_10_Template_p_tab_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updateDiff());
    });
    \u0275\u0275elementStart(1, "div", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275conditionalCreate(4, PromptEditorBackupComponent_For_10_Conditional_4_Template, 2, 0, "span", 11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tab_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("value", tab_r4.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, tab_r4.title), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.hasChanges(tab_r4.value) ? 4 : -1);
  }
}
function PromptEditorBackupComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1, "preview");
    \u0275\u0275elementEnd();
  }
}
function PromptEditorBackupComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1, "change_circle");
    \u0275\u0275elementEnd();
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_4_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 30)(1, "p-radiobutton", 31);
    \u0275\u0275listener("ngModelChange", function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_4_For_1_Template_p_radiobutton_ngModelChange_1_listener() {
      const fragment_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.toggleFragment(fragment_r6.key));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 32);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const fragment_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("binary", true)("inputId", "show_" + fragment_r6.key)("ngModel", ctx_r2.isFragmentVisible(fragment_r6.key));
    \u0275\u0275advance();
    \u0275\u0275property("for", "show_" + fragment_r6.key);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 5, fragment_r6.label));
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, PromptEditorBackupComponent_For_23_Conditional_2_Conditional_4_For_1_Template, 5, 7, "div", 30, _forTrack1);
  }
  if (rf & 2) {
    const tab_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275repeater(tab_r7.fragments);
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_5_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "p-checkbox", 31);
    \u0275\u0275listener("ngModelChange", function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_5_For_1_Template_p_checkbox_ngModelChange_1_listener() {
      const prompt_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.togglePrompt(prompt_r9.enumKey));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 32);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const prompt_r9 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("binary", true)("inputId", "show_" + prompt_r9.enumKey)("ngModel", ctx_r2.isPromptVisible(prompt_r9.enumKey));
    \u0275\u0275advance();
    \u0275\u0275classProp("text-red", ctx_r2.isPromptConfig(prompt_r9) ? !prompt_r9.promptText.available : false);
    \u0275\u0275property("for", "show_" + prompt_r9.enumKey);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 7, prompt_r9.translationKey), " ");
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, PromptEditorBackupComponent_For_23_Conditional_2_Conditional_5_For_1_Template, 5, 9, "div", 33, _forTrack2);
  }
  if (rf & 2) {
    const tab_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275repeater(tab_r7.prompts);
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_7_For_1_Conditional_0_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-iftalabel")(1, "textarea", 34);
    \u0275\u0275twoWayListener("ngModelChange", function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_7_For_1_Conditional_0_For_4_Template_textarea_ngModelChange_1_listener($event) {
      const item_r11 = \u0275\u0275restoreView(_r10).$implicit;
      \u0275\u0275twoWayBindingSet(item_r11.promptText, $event) || (item_r11.promptText = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_7_For_1_Conditional_0_For_4_Template_textarea_ngModelChange_1_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r2.updateDiff());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 35);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", item_r11.promptText);
    \u0275\u0275property("autoResize", true)("id", item_r11.enumKey);
    \u0275\u0275advance();
    \u0275\u0275property("for", item_r11.enumKey);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 5, item_r11.translationKey));
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_7_For_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, PromptEditorBackupComponent_For_23_Conditional_2_Conditional_7_For_1_Conditional_0_For_4_Template, 5, 7, "p-iftalabel", null, _forTrack2);
  }
  if (rf & 2) {
    const fragment_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, fragment_r12.label));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(fragment_r12.data);
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_7_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PromptEditorBackupComponent_For_23_Conditional_2_Conditional_7_For_1_Conditional_0_Template, 5, 3);
  }
  if (rf & 2) {
    const fragment_r12 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275conditional(ctx_r2.isFragmentVisible(fragment_r12.key) ? 0 : -1);
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, PromptEditorBackupComponent_For_23_Conditional_2_Conditional_7_For_1_Template, 1, 1, null, null, _forTrack1);
  }
  if (rf & 2) {
    const tab_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275repeater(tab_r7.fragments);
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-iftalabel")(1, "textarea", 34);
    \u0275\u0275twoWayListener("ngModelChange", function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_0_Template_textarea_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r13);
      const prompt_r14 = \u0275\u0275nextContext().$implicit;
      \u0275\u0275twoWayBindingSet(prompt_r14.promptText, $event) || (prompt_r14.promptText = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_0_Template_textarea_ngModelChange_1_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.updateDiff());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 35);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const prompt_r14 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", prompt_r14.promptText);
    \u0275\u0275property("autoResize", true)("id", prompt_r14.enumKey);
    \u0275\u0275advance();
    \u0275\u0275property("for", prompt_r14.enumKey);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 5, prompt_r14.translationKey));
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    const option_r16 = ctx.$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, option_r16.label), " ");
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    const option_r17 = ctx.$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, option_r17.label), " ");
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    const option_r18 = ctx.$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, option_r18.label), " ");
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    const option_r19 = ctx.$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, option_r19.label), " ");
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-iftalabel")(1, "textarea", 34);
    \u0275\u0275twoWayListener("ngModelChange", function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_Conditional_29_Template_textarea_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r20);
      const prompt_r14 = \u0275\u0275nextContext(2).$implicit;
      \u0275\u0275twoWayBindingSet(prompt_r14.promptText.jsonSchema, $event) || (prompt_r14.promptText.jsonSchema = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_Conditional_29_Template_textarea_ngModelChange_1_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r2 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r2.updateDiff());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 35);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const prompt_r14 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", prompt_r14.promptText.jsonSchema);
    \u0275\u0275property("autoResize", true)("id", prompt_r14.enumKey + "_jsonSchema");
    \u0275\u0275advance();
    \u0275\u0275property("for", prompt_r14.enumKey + "_jsonSchema");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 5, "aiPrompt.component.jsonSchema"));
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h2", 16);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 36)(4, "p-iftalabel", 37)(5, "p-select", 38);
    \u0275\u0275twoWayListener("ngModelChange", function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_Template_p_select_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r15);
      const prompt_r14 = \u0275\u0275nextContext().$implicit;
      \u0275\u0275twoWayBindingSet(prompt_r14.promptText.role, $event) || (prompt_r14.promptText.role = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("onChange", function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_Template_p_select_onChange_5_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.updateDiff());
    });
    \u0275\u0275template(6, PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_ng_template_6_Template, 2, 3, "ng-template", 39)(7, PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_ng_template_7_Template, 2, 3, "ng-template", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "label", 35);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "p-iftalabel", 37)(12, "p-select", 38);
    \u0275\u0275twoWayListener("ngModelChange", function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_Template_p_select_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r15);
      const prompt_r14 = \u0275\u0275nextContext().$implicit;
      \u0275\u0275twoWayBindingSet(prompt_r14.promptText.output, $event) || (prompt_r14.promptText.output = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("onChange", function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_Template_p_select_onChange_12_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.updateDiff());
    });
    \u0275\u0275template(13, PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_ng_template_13_Template, 2, 3, "ng-template", 39)(14, PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_ng_template_14_Template, 2, 3, "ng-template", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "label", 35);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "p-iftalabel", 37)(19, "p-multiselect", 41);
    \u0275\u0275pipe(20, "translate");
    \u0275\u0275twoWayListener("ngModelChange", function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_Template_p_multiselect_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r15);
      const prompt_r14 = \u0275\u0275nextContext().$implicit;
      \u0275\u0275twoWayBindingSet(prompt_r14.promptText.rubric, $event) || (prompt_r14.promptText.rubric = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("onChange", function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_Template_p_multiselect_onChange_19_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.updateDiff());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "label", 35);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "translate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "p-iftalabel")(25, "textarea", 34);
    \u0275\u0275twoWayListener("ngModelChange", function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_Template_textarea_ngModelChange_25_listener($event) {
      \u0275\u0275restoreView(_r15);
      const prompt_r14 = \u0275\u0275nextContext().$implicit;
      \u0275\u0275twoWayBindingSet(prompt_r14.promptText.task, $event) || (prompt_r14.promptText.task = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_Template_textarea_ngModelChange_25_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r2.updateDiff());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "label", 35);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(29, PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_Conditional_29_Template, 5, 7, "p-iftalabel");
  }
  if (rf & 2) {
    const prompt_r14 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 23, prompt_r14.translationKey));
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", prompt_r14.promptText.role);
    \u0275\u0275property("id", prompt_r14.enumKey + "_role")("options", ctx_r2.roleOptions);
    \u0275\u0275advance(3);
    \u0275\u0275property("for", prompt_r14.enumKey + "_role");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 25, "aiPrompt.component.role"));
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", prompt_r14.promptText.output);
    \u0275\u0275property("id", prompt_r14.enumKey + "_output")("options", ctx_r2.outputOptions);
    \u0275\u0275advance(3);
    \u0275\u0275property("for", prompt_r14.enumKey + "_output");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 27, "aiPrompt.component.output"));
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", prompt_r14.promptText.rubric);
    \u0275\u0275property("id", prompt_r14.enumKey + "_rubric")("options", ctx_r2.rubricOptions())("placeholder", \u0275\u0275pipeBind1(20, 29, "common.none"));
    \u0275\u0275advance(2);
    \u0275\u0275property("for", prompt_r14.enumKey + "_rubric");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(23, 31, "aiPrompt.component.rubric"));
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", prompt_r14.promptText.task);
    \u0275\u0275property("autoResize", true)("id", prompt_r14.enumKey + "_task");
    \u0275\u0275advance();
    \u0275\u0275property("for", prompt_r14.enumKey + "_task");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(28, 33, "aiPrompt.component.task"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(prompt_r14.promptText.output === ctx_r2.OutputKey.Json ? 29 : -1);
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_0_Template, 5, 7, "p-iftalabel");
    \u0275\u0275conditionalCreate(1, PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Conditional_1_Template, 30, 35);
  }
  if (rf & 2) {
    const prompt_r14 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275conditional(ctx_r2.isPromptString(prompt_r14) ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isPromptConfig(prompt_r14) && ctx_r2.isPromptVisible(prompt_r14.enumKey) ? 1 : -1);
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_For_1_Template, 2, 2, null, null, _forTrack2);
  }
  if (rf & 2) {
    const tab_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275repeater(tab_r7.prompts);
  }
}
function PromptEditorBackupComponent_For_23_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 28);
    \u0275\u0275conditionalCreate(4, PromptEditorBackupComponent_For_23_Conditional_2_Conditional_4_Template, 2, 0)(5, PromptEditorBackupComponent_For_23_Conditional_2_Conditional_5_Template, 2, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 29);
    \u0275\u0275conditionalCreate(7, PromptEditorBackupComponent_For_23_Conditional_2_Conditional_7_Template, 2, 0);
    \u0275\u0275conditionalCreate(8, PromptEditorBackupComponent_For_23_Conditional_2_Conditional_8_Template, 2, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 4, tab_r7.description));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.isFragmentsTab(tab_r7) ? 4 : 5);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.isFragmentsTab(tab_r7) ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.isFragmentsTab(tab_r7) ? 8 : -1);
  }
}
function PromptEditorBackupComponent_For_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-tabpanel", 13)(1, "div", 14);
    \u0275\u0275conditionalCreate(2, PromptEditorBackupComponent_For_23_Conditional_2_Template, 9, 6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tab_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("value", tab_r7.value);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r2.styleCardService.cardStyles(void 0, void 0, void 0, void 0, void 0, "border-top-none border-noround-top"));
    \u0275\u0275advance();
    \u0275\u0275conditional(tab_r7.value === ctx_r2.selectedTab() ? 2 : -1);
  }
}
function PromptEditorBackupComponent_ng_template_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    const group_r21 = ctx.$implicit;
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(1, 1, group_r21.label));
  }
}
function PromptEditorBackupComponent_ng_template_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    const selected_r22 = ctx.$implicit;
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(1, 1, selected_r22.translationKey));
  }
}
function PromptEditorBackupComponent_ng_template_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const prompt_r23 = ctx.$implicit;
    \u0275\u0275classProp("text-red", !prompt_r23.promptText.available);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 3, prompt_r23.translationKey));
  }
}
function PromptEditorBackupComponent_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-progressspinner");
  }
}
function PromptEditorBackupComponent_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-message", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.aiState().error);
  }
}
function PromptEditorBackupComponent_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Answered by: ", ctx_r2.aiState().respondingModel);
  }
}
function PromptEditorBackupComponent_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", ctx_r2.result, " ");
  }
}
function PromptEditorBackupComponent_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "pre", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "json");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, ctx_r2.response));
  }
}
function PromptEditorBackupComponent_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275element(1, "div", null, 3);
    \u0275\u0275elementStart(3, "p-fieldset", 42);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementStart(5, "pre", null, 4)(7, "code", 43);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "p-button", 44);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275listener("onClick", function PromptEditorBackupComponent_Conditional_69_Template_p_button_onClick_9_listener() {
      \u0275\u0275restoreView(_r24);
      const prompts_r25 = \u0275\u0275readContextLet(0);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openPullRequest(ctx_r2.tabs[ctx_r2.selectedPromptTab()].tool, prompts_r25));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    const prompts_r26 = \u0275\u0275storeLet(ctx_r2.tabs[ctx_r2.selectedPromptTab()].prompts);
    \u0275\u0275advance(3);
    \u0275\u0275property("collapsed", true)("legend", \u0275\u0275pipeBind1(4, 7, "dev.prompts.pr.filePreview"))("toggleable", true);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(prompts_r26 ? ctx_r2.rebuildPromptFile(ctx_r2.tabs[ctx_r2.selectedPromptTab()].tool, prompts_r26) : ctx_r2.rebuildSharedFile());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r2.signInService.user())("label", \u0275\u0275pipeBind1(10, 9, "common.openPR"));
  }
}
function PromptEditorBackupComponent_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-message", 25);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "dev.prompts.pr.noChangesMessage"));
  }
}
var PromptEditorBackupComponent = class _PromptEditorBackupComponent {
  translate = inject(TranslateService);
  exportGitHubService = inject(ExportGitHubService);
  settingsService = inject(UserSettingsService);
  openRouterService = inject(OpenRouterService);
  aiPromptService = inject(AiPromptService);
  signInService = inject(SignInService);
  styleCardService = inject(StyleCardService);
  constructor() {
    effect(() => {
      void this.settingsService.darkMode();
      this.updateDiff();
    });
    effect(() => {
      const tab = this.selectedTab();
      if (tab < 10) {
        this.selectedPromptTab.set(tab);
      }
      this.updateDiff();
    });
  }
  // Type guard
  isPromptConfig(entry) {
    return typeof entry.promptText === "object" && entry.promptText !== null;
  }
  isPromptSkill(entry) {
    return typeof entry.promptText === "object" && entry.promptText !== null && "groups" in entry.promptText && typeof entry.promptText.groups === "object" && entry.promptText.groups !== null;
  }
  isPromptString(entry) {
    return typeof entry.promptText === "string";
  }
  isFragmentsTab(tab) {
    return tab.fragments !== void 0;
  }
  OutputKey = OutputKey;
  // Shared prompt fragments
  roleFragment = Object.keys(RoleKey).map((enumKey) => ({
    enumKey,
    translationKey: RoleKey[enumKey],
    promptText: RoleFragment[RoleKey[enumKey]]
  }));
  outputFragment = Object.keys(OutputKey).map((enumKey) => ({
    enumKey,
    translationKey: OutputKey[enumKey],
    promptText: OutputFragment[OutputKey[enumKey]]
  }));
  rubricFragment = Object.keys(RubricKey).map((enumKey) => ({
    enumKey,
    translationKey: RubricKey[enumKey],
    promptText: RubricFragment[RubricKey[enumKey]]
  }));
  fragments = [
    { key: "role", label: marker("aiPrompt.component.role"), data: this.roleFragment },
    { key: "output", label: marker("aiPrompt.component.output"), data: this.outputFragment },
    { key: "rubric", label: marker("aiPrompt.component.rubric"), data: this.rubricFragment }
  ];
  selectedFragment = "role";
  toggleFragment(type) {
    this.selectedFragment = type;
  }
  isFragmentVisible(type) {
    return this.selectedFragment === type;
  }
  // Dropdown values
  roleOptions = Object.values(RoleKey).map((key) => ({
    value: key,
    label: key
  }));
  rubricOptions = computed(() => {
    this.translate.currentLang();
    return Object.values(RubricKey).map((key) => ({
      value: key,
      label: this.translate.instant(key)
    }));
  }, ...ngDevMode ? [{ debugName: "rubricOptions" }] : (
    /* istanbul ignore next */
    []
  ));
  outputOptions = Object.values(OutputKey).map((key) => ({
    value: key,
    label: key
  }));
  // Prompts
  toolPrompts = Object.keys(ToolsPromptKey).map((enumKey) => ({
    enumKey,
    translationKey: ToolsPromptKey[enumKey],
    promptText: ToolsPrompts[ToolsPromptKey[enumKey]]
  }));
  pagePrompts = Object.keys(PagePromptKey).map((enumKey) => ({
    enumKey,
    translationKey: PagePromptKey[enumKey],
    promptText: PagePrompts[PagePromptKey[enumKey]]
  }));
  problemPrompts = Object.keys(ProblemPromptKey).map((enumKey) => ({
    enumKey,
    translationKey: ProblemPromptKey[enumKey],
    promptText: ProblemPrompts[ProblemPromptKey[enumKey]]
  }));
  skillPrompts = Object.keys(SkillPromptKey).map((enumKey) => ({
    enumKey,
    translationKey: SkillPromptKey[enumKey],
    promptText: SkillPrompts[SkillPromptKey[enumKey]]
  }));
  selectedPrompts = new Set([this.skillPrompts[0]?.enumKey, this.toolPrompts[0]?.enumKey, this.pagePrompts[0]?.enumKey, this.problemPrompts[0]?.enumKey].filter(Boolean));
  togglePrompt(enumKey) {
    if (this.selectedPrompts.has(enumKey)) {
      this.selectedPrompts.delete(enumKey);
    } else {
      this.selectedPrompts.add(enumKey);
    }
  }
  isPromptVisible(enumKey) {
    return this.selectedPrompts.has(enumKey);
  }
  // Tabs
  selectedTab = signal(2, ...ngDevMode ? [{ debugName: "selectedTab" }] : (
    /* istanbul ignore next */
    []
  ));
  selectedPromptTab = signal(2, ...ngDevMode ? [{ debugName: "selectedPromptTab" }] : (
    /* istanbul ignore next */
    []
  ));
  tabs = [
    { title: marker("aiPrompt.shared._title"), description: marker("aiPrompt.shared._description"), value: 0, fragments: this.fragments, tool: "Shared", original: this.rebuildSharedFile() },
    {
      title: marker("aiPrompt.skills._title"),
      description: marker("aiPrompt.skills._description"),
      value: 1,
      prompts: this.skillPrompts,
      tool: "Skills",
      original: this.rebuildPromptFile("Skills", this.skillPrompts)
    },
    {
      title: marker("aiPrompt.tools._title"),
      description: marker("aiPrompt.tools._description"),
      value: 2,
      prompts: this.toolPrompts,
      tool: "Tools",
      original: this.rebuildPromptFile("Tools", this.toolPrompts)
    },
    {
      title: marker("aiPrompt.page._title"),
      description: marker("aiPrompt.page._description"),
      value: 3,
      prompts: this.pagePrompts,
      tool: "Page",
      original: this.rebuildPromptFile("Page", this.pagePrompts)
    },
    {
      title: marker("aiPrompt.problems._title"),
      description: marker("aiPrompt.problems._description"),
      value: 4,
      prompts: this.problemPrompts,
      tool: "Problem",
      original: this.rebuildPromptFile("Problem", this.problemPrompts)
    }
  ];
  // Dropdown
  promptGroups = [
    { label: "aiPrompt.tools._title", items: this.toolPrompts },
    { label: "aiPrompt.page._title", items: this.pagePrompts },
    { label: "aiPrompt.problems._title", items: this.problemPrompts }
  ];
  selectedPrompt = signal(this.problemPrompts.find((p) => p.enumKey === "Alerts"), ...ngDevMode ? [{ debugName: "selectedPrompt" }] : (
    /* istanbul ignore next */
    []
  ));
  aiPrompt = computed(() => {
    const selected = this.selectedPrompt();
    if (!selected || !this.isPromptConfig(selected))
      return "";
    return this.aiPromptService.composePrompt(selected.promptText);
  }, ...ngDevMode ? [{ debugName: "aiPrompt" }] : (
    /* istanbul ignore next */
    []
  ));
  // Test prompts
  aiState = this.openRouterService.state;
  description = "Official CRA information on Canadian taxes. File your return, manage payments, and explore credits and deductions for individuals and businesses.";
  response = null;
  result = "";
  testResponse() {
    return __async(this, null, function* () {
      const config = this.getSelectedPromptConfig();
      if (!config)
        return;
      this.response = yield this.openRouterService.sendToAI(config, this.description);
    });
  }
  testResult() {
    return __async(this, null, function* () {
      const config = this.getSelectedPromptConfig();
      if (!config)
        return;
      this.result = yield this.openRouterService.getTextFromAI(config, this.description);
    });
  }
  // Rebuild prompt file
  rebuildPromptFile(tool, prompts) {
    const updatedPrompts = prompts.map((prompt) => `  [${tool}PromptKey.${prompt.enumKey}]: ${this.toSource(prompt.promptText)},`).join("\n");
    const imports = ["OutputKey", `${tool}PromptKey`, "PromptConfig", "RoleKey", "RubricKey"].sort();
    return `import { ${imports.join(", ")} } from './prompt.model';

export const ${tool}Prompts: Record<${tool}PromptKey, PromptConfig> = {
${updatedPrompts}
};
`;
  }
  getSelectedPromptConfig() {
    const selected = this.selectedPrompt();
    return selected && this.isPromptConfig(selected) ? selected.promptText : null;
  }
  /** JSON is valid TypeScript, except that enum values must be written as enum references */
  toSource(value) {
    let source = JSON.stringify(value, null, 2);
    const enums = { RoleKey, OutputKey, RubricKey };
    for (const [enumName, enumObject] of Object.entries(enums)) {
      for (const [key, enumValue] of Object.entries(enumObject)) {
        source = source.replaceAll(`"${enumValue}"`, `${enumName}.${key}`);
      }
    }
    return source;
  }
  rebuildSharedFile() {
    const roleEntries = this.roleFragment.map((p) => `	[RoleKey.${p.enumKey}]: \`${p.promptText}\`,`).join("\n");
    const outputEntries = this.outputFragment.map((p) => `	[OutputKey.${p.enumKey}]: \`${p.promptText}\`,`).join("\n");
    const rubricEntries = this.rubricFragment.map((p) => `	[RubricKey.${p.enumKey}]: \`${p.promptText}\`,`).join("\n");
    return `import { RoleKey, OutputKey, RubricKey } from './prompt.model'

export const RoleFragment: Record<RoleKey, string> = {
${roleEntries}
}

export const OutputFragment: Record<OutputKey, string> = {
${outputEntries}
}

export const RubricFragment: Record<RubricKey, string> = {
${rubricEntries}
}`;
  }
  /** Tracks if changes have been made to current tab */
  hasChanges(promptTab) {
    const tabNumber = promptTab ?? this.selectedPromptTab();
    const tab = this.tabs[tabNumber];
    if (tabNumber === 0) {
      const updatedContent2 = this.rebuildSharedFile();
      const originalContent2 = tab.original;
      return updatedContent2 !== originalContent2;
    }
    if (tabNumber === 1 || !tab?.prompts)
      return false;
    console.log(tab.original);
    const updatedContent = this.rebuildPromptFile(tab.tool, tab.prompts);
    const originalContent = tab.original;
    return updatedContent !== originalContent;
  }
  // Open pull request
  pullRequestUrl = null;
  /** Open pull request for selected tab */
  openPullRequest(tool, prompts) {
    return __async(this, null, function* () {
      const content = !prompts ? this.rebuildSharedFile() : this.rebuildPromptFile(tool, prompts);
      const toolLC = tool.toLowerCase();
      try {
        const result = yield this.exportGitHubService.createPullRequest(`prompts/update-${toolLC}`, `src/app/common/prompts/${toolLC}.prompts.ts`, `${toolLC}.prompts.ts`, content, `Update ${toolLC} prompts`, `Update to ${toolLC} prompts via Design Assistant.`);
        this.pullRequestUrl = result.prUrl;
      } catch (error) {
        console.error("Failed to create PR:", error);
      }
    });
  }
  /** Update prompts diff */
  diffContainer = viewChild("diffContainer", ...ngDevMode ? [{ debugName: "diffContainer" }] : (
    /* istanbul ignore next */
    []
  ));
  updateDiff() {
    return __async(this, null, function* () {
      const diffContainer = this.diffContainer();
      if (!diffContainer)
        return;
      const [{ createPatch }, { Diff2HtmlUI }] = yield Promise.all([import("./chunk-56GJLXIB.js"), import("./chunk-7G2QHIEK.js")]);
      const tab = this.tabs[this.selectedPromptTab()];
      const updatedContent = this.selectedPromptTab() === 0 ? this.rebuildSharedFile() : tab.prompts ? this.rebuildPromptFile(tab.tool, tab.prompts) : "";
      const originalContent = tab.original;
      const patch = createPatch(`${tab.tool.toLowerCase()}.prompts.ts`, originalContent, updatedContent);
      const config = {
        drawFileList: false,
        matching: "words",
        outputFormat: "line-by-line",
        // or 'side-by-side'
        highlight: true,
        colorScheme: this.settingsService.darkMode() ? import_types.ColorSchemeType.DARK : import_types.ColorSchemeType.LIGHT
      };
      const diff2htmlUi = new Diff2HtmlUI(diffContainer.nativeElement, patch, config);
      diff2htmlUi.draw();
      this.highlightFilePreview();
    });
  }
  /** Highlight code for export preview */
  filePreview = viewChild("filePreview", ...ngDevMode ? [{ debugName: "filePreview" }] : (
    /* istanbul ignore next */
    []
  ));
  highlightFilePreview() {
    return __async(this, null, function* () {
      const filePreview = this.filePreview();
      if (!filePreview)
        return;
      const prompts = this.tabs[this.selectedPromptTab()].prompts;
      if (!prompts)
        return;
      try {
        const { default: Prism } = yield import("./chunk-7W6HYFOI.js");
        yield import("./chunk-J4HMK3D4.js");
        this.loadPrismTheme(this.settingsService.darkMode());
        const pre = filePreview.nativeElement;
        const codeBlock = pre.querySelector("code");
        if (codeBlock) {
          pre.className = "";
          pre.removeAttribute("data-highlighted");
          pre.removeAttribute("tabindex");
          codeBlock.className = "language-typescript";
          codeBlock.textContent = this.rebuildPromptFile(this.tabs[this.selectedPromptTab()].tool, prompts);
          Prism.highlightElement(codeBlock);
        }
      } catch (error) {
        console.error("Failed to load Prism:", error);
      }
    });
  }
  /** Load light/dark prism theme */
  loadPrismTheme(isDarkMode) {
    const existingLink = document.getElementById("prism-theme");
    const newHref = isDarkMode ? "css/prism-okaidia.min.css" : "css/prism.min.css";
    if (existingLink) {
      if (existingLink.href.endsWith(newHref))
        return;
      existingLink.href = newHref;
    } else {
      const link = document.createElement("link");
      link.id = "prism-theme";
      link.rel = "stylesheet";
      link.href = newHref;
      document.head.appendChild(link);
    }
  }
  static \u0275fac = function PromptEditorBackupComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PromptEditorBackupComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PromptEditorBackupComponent, selectors: [["aida-prompt-editor"]], viewQuery: function PromptEditorBackupComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.diffContainer, _c0, 5)(ctx.filePreview, _c1, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(2);
    }
  }, decls: 71, vars: 60, consts: [["group", ""], ["selectedItem", ""], ["item", ""], ["diffContainer", ""], ["filePreview", ""], ["id", "wb-cont"], [1, "w-limited", 3, "valueChange", "value"], [1, "surface-ground"], [1, "surface-card", "border-1", "border-bottom-none", "surface-border", "hover:bg-primary-light", 3, "value"], [1, "ml-auto", "surface-card", "border-1", "border-bottom-none", "surface-border", "hover:bg-primary-light", 3, "value"], [1, "flex", "align-content-center", "gap-2"], [1, "material-icons-outlined", "text-primary"], [1, "p-0", "m-0"], [3, "value"], [1, "w-limited"], [1, "flex", "flex-column", "gap-2"], [1, "my-0"], [1, "my-1"], ["inputId", "promptSelect", "optionGroupChildren", "items", "optionGroupLabel", "label", "optionLabel", "translationKey", 1, "w-20rem", 3, "ngModelChange", "group", "ngModel", "options"], [1, "prompt-preview"], ["id", "content", "autoResize", "true", "fluid", "", "pTextarea", "", "rows", "3", "variant", "outlined", 1, "secondary-outline", "min-h-6rem", 3, "ngModelChange", "ngModel"], ["for", "content"], [1, "flex", "gap-2"], [3, "onClick", "disabled"], ["severity", "error"], ["icon", "pi pi-info-circle", "severity", "info"], [1, "surface-card", "border-1", "border-bottom-none", "surface-border", "hover:bg-primary-light", 3, "click", "value"], [1, "mt-0"], [1, "flex", "flex-row", "flex-wrap", "gap-4", "mt-0", "mb-4"], [1, "flex", "flex-column", "gap-3", "mt-0"], [1, "flex", "flex-row", "align-items-center", "gap-2"], [3, "ngModelChange", "binary", "inputId", "ngModel"], [1, "cursor-pointer", "font-semibold", 3, "for"], [1, "flex", "flex-row", "align-content-center", "gap-2"], ["fluid", "", "pTextarea", "", "rows", "2", 3, "ngModelChange", "ngModel", "autoResize", "id"], [3, "for"], [1, "flex", "flex-column", "lg:flex-row", "gap-2"], [1, "flex-1"], ["appendTo", "body", "fluid", "", "optionLabel", "label", "optionValue", "value", 1, "h-full", 3, "ngModelChange", "onChange", "ngModel", "id", "options"], ["pTemplate", "item"], ["pTemplate", "selectedItem"], ["appendTo", "body", "fluid", "", "optionLabel", "label", "optionValue", "value", 1, "h-full", 3, "ngModelChange", "onChange", "ngModel", "id", "options", "placeholder"], ["styleClass", "secondary-outline mb-3", 3, "collapsed", "legend", "toggleable"], [1, "language-typescript"], ["icon", "pi pi-send", 3, "onClick", "disabled", "label"]], template: function PromptEditorBackupComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "h1", 5);
      \u0275\u0275text(1);
      \u0275\u0275pipe(2, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "p");
      \u0275\u0275text(4);
      \u0275\u0275pipe(5, "translate");
      \u0275\u0275pipe(6, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p-tabs", 6);
      \u0275\u0275twoWayListener("valueChange", function PromptEditorBackupComponent_Template_p_tabs_valueChange_7_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.selectedTab, $event) || (ctx.selectedTab = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementStart(8, "p-tablist", 7);
      \u0275\u0275repeaterCreate(9, PromptEditorBackupComponent_For_10_Template, 5, 5, "p-tab", 8, _forTrack0);
      \u0275\u0275elementStart(11, "p-tab", 9)(12, "div", 10);
      \u0275\u0275text(13);
      \u0275\u0275pipe(14, "translate");
      \u0275\u0275conditionalCreate(15, PromptEditorBackupComponent_Conditional_15_Template, 2, 0, "span", 11);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "p-tab", 8)(17, "div", 10);
      \u0275\u0275text(18);
      \u0275\u0275pipe(19, "translate");
      \u0275\u0275conditionalCreate(20, PromptEditorBackupComponent_Conditional_20_Template, 2, 0, "span", 11);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(21, "p-tabpanels", 12);
      \u0275\u0275repeaterCreate(22, PromptEditorBackupComponent_For_23_Template, 3, 4, "p-tabpanel", 13, _forTrack0);
      \u0275\u0275elementStart(24, "p-tabpanel", 13)(25, "div", 14)(26, "div", 15)(27, "div")(28, "h2", 16);
      \u0275\u0275text(29);
      \u0275\u0275pipe(30, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "p", 17);
      \u0275\u0275text(32);
      \u0275\u0275pipe(33, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "p-select", 18);
      \u0275\u0275listener("ngModelChange", function PromptEditorBackupComponent_Template_p_select_ngModelChange_34_listener($event) {
        return ctx.selectedPrompt.set($event);
      });
      \u0275\u0275template(35, PromptEditorBackupComponent_ng_template_35_Template, 2, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(37, PromptEditorBackupComponent_ng_template_37_Template, 2, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(39, PromptEditorBackupComponent_ng_template_39_Template, 3, 5, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "pre", 19);
      \u0275\u0275text(42);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(43, "div")(44, "h3", 17);
      \u0275\u0275text(45);
      \u0275\u0275pipe(46, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "p-iftalabel")(48, "textarea", 20);
      \u0275\u0275twoWayListener("ngModelChange", function PromptEditorBackupComponent_Template_textarea_ngModelChange_48_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.description, $event) || (ctx.description = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "label", 21);
      \u0275\u0275text(50);
      \u0275\u0275pipe(51, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(52, "div", 22)(53, "p-button", 23);
      \u0275\u0275listener("onClick", function PromptEditorBackupComponent_Template_p_button_onClick_53_listener() {
        return ctx.testResult();
      });
      \u0275\u0275text(54);
      \u0275\u0275pipe(55, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "p-button", 23);
      \u0275\u0275listener("onClick", function PromptEditorBackupComponent_Template_p_button_onClick_56_listener() {
        return ctx.testResponse();
      });
      \u0275\u0275text(57);
      \u0275\u0275pipe(58, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(59, PromptEditorBackupComponent_Conditional_59_Template, 1, 0, "p-progressspinner");
      \u0275\u0275conditionalCreate(60, PromptEditorBackupComponent_Conditional_60_Template, 2, 1, "p-message", 24);
      \u0275\u0275conditionalCreate(61, PromptEditorBackupComponent_Conditional_61_Template, 2, 1, "small");
      \u0275\u0275conditionalCreate(62, PromptEditorBackupComponent_Conditional_62_Template, 1, 1);
      \u0275\u0275conditionalCreate(63, PromptEditorBackupComponent_Conditional_63_Template, 3, 3, "pre", 19);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(64, "p-tabpanel", 13)(65, "div", 14)(66, "h2", 17);
      \u0275\u0275text(67);
      \u0275\u0275pipe(68, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(69, PromptEditorBackupComponent_Conditional_69_Template, 11, 11)(70, PromptEditorBackupComponent_Conditional_70_Template, 3, 3, "p-message", 25);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 36, "dev.prompts._title.backup"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(5, 38, "dev.prompts.description"), " ", \u0275\u0275pipeBind1(6, 40, "dev.prompts.description2"));
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("value", ctx.selectedTab);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.tabs);
      \u0275\u0275advance(2);
      \u0275\u0275property("value", 10);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 42, "dev.prompts.preview._title"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.hasChanges() ? 15 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("value", 11);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 44, "common.openPR"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.hasChanges() ? 20 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.tabs);
      \u0275\u0275advance(2);
      \u0275\u0275property("value", 10);
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.styleCardService.cardStyles(void 0, void 0, void 0, void 0, void 0, "border-top-none border-noround-top"));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(30, 46, "dev.prompts.preview.header"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(33, 48, "dev.prompts.preview.description"));
      \u0275\u0275advance(2);
      \u0275\u0275property("group", true)("ngModel", ctx.selectedPrompt())("options", ctx.promptGroups);
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.aiPrompt());
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(46, 50, "dev.prompts.preview.testContent"));
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("ngModel", ctx.description);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(51, 52, "dev.prompts.preview.testContentLabel"));
      \u0275\u0275advance(3);
      \u0275\u0275property("disabled", !ctx.getSelectedPromptConfig());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(55, 54, "dev.prompts.preview.getResult"));
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", !ctx.getSelectedPromptConfig());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(58, 56, "dev.prompts.preview.getResponse"));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.aiState().loading ? 59 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.aiState().error ? 60 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.aiState().respondingModel ? 61 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.result ? 62 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.response ? 63 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("value", 11);
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.styleCardService.cardStyles(void 0, void 0, void 0, void 0, void 0, "border-top-none border-noround-top"));
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(68, 58, "dev.prompts.pr.header"));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.hasChanges() ? 69 : 70);
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    ButtonModule,
    Button,
    PrimeTemplate,
    CheckboxModule,
    Checkbox,
    FieldsetModule,
    Fieldset,
    IftaLabelModule,
    IftaLabel,
    MessageModule,
    Message,
    MultiSelectModule,
    MultiSelect,
    ProgressSpinnerModule,
    ProgressSpinner,
    RadioButtonModule,
    RadioButton,
    SelectModule,
    Select,
    TabsModule,
    Tabs,
    TabPanels,
    TabPanel,
    TabList,
    Tab,
    TextareaModule,
    Textarea,
    JsonPipe,
    TranslatePipe
  ], styles: ["\npre.prompt-preview[_ngcontent-%COMP%] {\n  display: block;\n  box-sizing: border-box;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n  font-size: 1rem;\n  white-space: pre-wrap !important;\n  overflow-wrap: anywhere;\n  word-break: break-word;\n  overflow-x: hidden;\n}\n/*# sourceMappingURL=prompt-editor.component-MIGKQ77N.css.map */"], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PromptEditorBackupComponent, [{
    type: Component,
    args: [{ selector: "aida-prompt-editor", standalone: true, imports: [
      CommonModule,
      FormsModule,
      TranslatePipe,
      ButtonModule,
      CheckboxModule,
      FieldsetModule,
      IftaLabelModule,
      MessageModule,
      MultiSelectModule,
      ProgressSpinnerModule,
      RadioButtonModule,
      SelectModule,
      TabsModule,
      TextareaModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<h1 id="wb-cont">{{ 'dev.prompts._title.backup' | translate }}</h1>
<p>{{ 'dev.prompts.description' | translate }} {{ 'dev.prompts.description2' | translate }}</p>

<p-tabs [(value)]="selectedTab" class="w-limited">
  <p-tablist class="surface-ground">
    @for (tab of tabs; track tab.value) {
      <p-tab [value]="tab.value" (click)="updateDiff()" class="surface-card border-1 border-bottom-none surface-border hover:bg-primary-light">
        <div class="flex align-content-center gap-2">
          {{ tab.title | translate }}
          @if (hasChanges(tab.value)) {
            <span class="material-icons-outlined text-primary">edit</span>
          }
        </div>
      </p-tab>
    }
    <p-tab [value]="10" class="ml-auto surface-card border-1 border-bottom-none surface-border hover:bg-primary-light">
      <div class="flex align-content-center gap-2">
        {{ 'dev.prompts.preview._title' | translate }}
        @if (hasChanges()) {
          <span class="material-icons-outlined text-primary">preview</span>
        }
      </div>
    </p-tab>
    <p-tab [value]="11" class="surface-card border-1 border-bottom-none surface-border hover:bg-primary-light">
      <div class="flex align-content-center gap-2">
        {{ 'common.openPR' | translate }}
        @if (hasChanges()) {
          <span class="material-icons-outlined text-primary">change_circle</span>
        }
      </div>
    </p-tab>
  </p-tablist>
  <p-tabpanels class="p-0 m-0">
    @for (tab of tabs; track tab.value) {
      <p-tabpanel [value]="tab.value">
        <div [class]="styleCardService.cardStyles(undefined, undefined, undefined, undefined, undefined, 'border-top-none border-noround-top')" class="w-limited">
          @if (tab.value === selectedTab()) {
            <p class="mt-0">{{ tab.description | translate }}</p>
            <!--Checkboxes-->
            <div class="flex flex-row flex-wrap gap-4 mt-0 mb-4">
              @if (isFragmentsTab(tab)) {
                @for (fragment of tab.fragments; track fragment.key) {
                  <div class="flex flex-row align-items-center gap-2">
                    <p-radiobutton [binary]="true" [inputId]="'show_' + fragment.key" [ngModel]="isFragmentVisible(fragment.key)" (ngModelChange)="toggleFragment(fragment.key)" />
                    <label [for]="'show_' + fragment.key" class="cursor-pointer font-semibold">{{ fragment.label | translate }}</label>
                  </div>
                }
              } @else {
                @for (prompt of tab.prompts; track prompt.enumKey) {
                  <div class="flex flex-row align-content-center gap-2">
                    <p-checkbox [binary]="true" [inputId]="'show_' + prompt.enumKey" [ngModel]="isPromptVisible(prompt.enumKey)" (ngModelChange)="togglePrompt(prompt.enumKey)" />
                    <label [class.text-red]="isPromptConfig(prompt) ? !prompt.promptText.available : false" [for]="'show_' + prompt.enumKey" class="cursor-pointer font-semibold">
                      {{ prompt.translationKey | translate }}
                    </label>
                  </div>
                }
              }
            </div>
            <!--Inputs-->
            <div class="flex flex-column gap-3 mt-0">
              <!--Fragments-->
              @if (isFragmentsTab(tab)) {
                @for (fragment of tab.fragments; track fragment.key) {
                  @if (isFragmentVisible(fragment.key)) {
                    <h2 class="my-0">{{ fragment.label | translate }}</h2>
                    @for (item of fragment.data; track item.enumKey) {
                      <p-iftalabel>
                        <textarea [(ngModel)]="item.promptText" [autoResize]="true" [id]="item.enumKey" (ngModelChange)="updateDiff()" fluid pTextarea rows="2"></textarea>
                        <label [for]="item.enumKey">{{ item.translationKey | translate }}</label>
                      </p-iftalabel>
                    }
                  }
                }
              }
              <!--Full prompts-->
              @if (!isFragmentsTab(tab)) {
                @for (prompt of tab.prompts; track prompt.enumKey) {
                  <!-- String editor -->
                  @if (isPromptString(prompt)) {
                    <p-iftalabel>
                      <textarea [(ngModel)]="prompt.promptText" [autoResize]="true" [id]="prompt.enumKey" (ngModelChange)="updateDiff()" fluid pTextarea rows="2"></textarea>
                      <label [for]="prompt.enumKey">{{ prompt.translationKey | translate }}</label>
                    </p-iftalabel>
                  }
                  <!-- Config editor -->
                  @if (isPromptConfig(prompt) && isPromptVisible(prompt.enumKey)) {
                    <h2 class="my-0">{{ prompt.translationKey | translate }}</h2>
                    <!--Fragment dropdowns-->
                    <div class="flex flex-column lg:flex-row gap-2">
                      <!-- Role dropdown -->
                      <p-iftalabel class="flex-1">
                        <p-select
                          [(ngModel)]="prompt.promptText.role"
                          [id]="prompt.enumKey + '_role'"
                          [options]="roleOptions"
                          (onChange)="updateDiff()"
                          class="h-full"
                          appendTo="body"
                          fluid
                          optionLabel="label"
                          optionValue="value"
                        >
                          <ng-template let-option pTemplate="item">
                            {{ option.label | translate }}
                          </ng-template>
                          <ng-template let-option pTemplate="selectedItem">
                            {{ option.label | translate }}
                          </ng-template>
                        </p-select>
                        <label [for]="prompt.enumKey + '_role'">{{ 'aiPrompt.component.role' | translate }}</label>
                      </p-iftalabel>
                      <!-- Output format dropdown -->
                      <p-iftalabel class="flex-1">
                        <p-select
                          [(ngModel)]="prompt.promptText.output"
                          [id]="prompt.enumKey + '_output'"
                          [options]="outputOptions"
                          (onChange)="updateDiff()"
                          class="h-full"
                          appendTo="body"
                          fluid
                          optionLabel="label"
                          optionValue="value"
                        >
                          <ng-template let-option pTemplate="item">
                            {{ option.label | translate }}
                          </ng-template>
                          <ng-template let-option pTemplate="selectedItem">
                            {{ option.label | translate }}
                          </ng-template>
                        </p-select>
                        <label [for]="prompt.enumKey + '_output'">{{ 'aiPrompt.component.output' | translate }}</label>
                      </p-iftalabel>
                      <!-- Rubric multi-select -->
                      <p-iftalabel class="flex-1">
                        <p-multiselect
                          [(ngModel)]="prompt.promptText.rubric"
                          [id]="prompt.enumKey + '_rubric'"
                          [options]="rubricOptions()"
                          [placeholder]="'common.none' | translate"
                          (onChange)="updateDiff()"
                          class="h-full"
                          appendTo="body"
                          fluid
                          optionLabel="label"
                          optionValue="value"
                        />
                        <label [for]="prompt.enumKey + '_rubric'">{{ 'aiPrompt.component.rubric' | translate }}</label>
                      </p-iftalabel>
                    </div>
                    <!-- Task textarea -->
                    <p-iftalabel>
                      <textarea [(ngModel)]="prompt.promptText.task" [autoResize]="true" [id]="prompt.enumKey + '_task'" (ngModelChange)="updateDiff()" fluid pTextarea rows="2"></textarea>
                      <label [for]="prompt.enumKey + '_task'">{{ 'aiPrompt.component.task' | translate }}</label>
                    </p-iftalabel>

                    <!-- JSON schema -->
                    @if (prompt.promptText.output === OutputKey.Json) {
                      <p-iftalabel>
                        <textarea
                          [(ngModel)]="prompt.promptText.jsonSchema"
                          [autoResize]="true"
                          [id]="prompt.enumKey + '_jsonSchema'"
                          (ngModelChange)="updateDiff()"
                          fluid
                          pTextarea
                          rows="2"
                        ></textarea>
                        <label [for]="prompt.enumKey + '_jsonSchema'">{{ 'aiPrompt.component.jsonSchema' | translate }}</label>
                      </p-iftalabel>
                    }
                  }
                }
              }
            </div>
          }
        </div>
      </p-tabpanel>
    }
    <p-tabpanel [value]="10">
      <div [class]="styleCardService.cardStyles(undefined, undefined, undefined, undefined, undefined, 'border-top-none border-noround-top')" class="w-limited">
        <div class="flex flex-column gap-2">
          <div>
            <h2 class="my-0">{{ 'dev.prompts.preview.header' | translate }}</h2>
            <p class="my-1">{{ 'dev.prompts.preview.description' | translate }}</p>
            <p-select
              [group]="true"
              [ngModel]="selectedPrompt()"
              [options]="promptGroups"
              (ngModelChange)="selectedPrompt.set($event)"
              class="w-20rem"
              inputId="promptSelect"
              optionGroupChildren="items"
              optionGroupLabel="label"
              optionLabel="translationKey"
            >
              <ng-template #group let-group>{{ group.label | translate }}</ng-template>
              <ng-template #selectedItem let-selected>{{ selected.translationKey | translate }}</ng-template>
              <ng-template #item let-prompt>
                <span [class.text-red]="!prompt.promptText.available">{{ prompt.translationKey | translate }}</span>
              </ng-template>
            </p-select>
            <pre class="prompt-preview">{{ aiPrompt() }}</pre>
          </div>
          <div>
            <h3 class="my-1">{{ 'dev.prompts.preview.testContent' | translate }}</h3>
            <p-iftalabel>
              <textarea id="content" [(ngModel)]="description" class="secondary-outline min-h-6rem" autoResize="true" fluid pTextarea rows="3" variant="outlined"></textarea>
              <label for="content">{{ 'dev.prompts.preview.testContentLabel' | translate }}</label>
            </p-iftalabel>
          </div>
          <div class="flex gap-2">
            <p-button [disabled]="!getSelectedPromptConfig()" (onClick)="testResult()">{{ 'dev.prompts.preview.getResult' | translate }}</p-button>
            <p-button [disabled]="!getSelectedPromptConfig()" (onClick)="testResponse()">{{ 'dev.prompts.preview.getResponse' | translate }}</p-button>
          </div>
          @if (aiState().loading) {
            <p-progressspinner />
          }
          @if (aiState().error) {
            <p-message severity="error">{{ aiState().error! }}</p-message>
          }
          @if (aiState().respondingModel) {
            <small>Answered by: {{ aiState().respondingModel }}</small>
          }
          @if (result) {
            {{ result }}
          }
          @if (response) {
            <pre class="prompt-preview">{{ response | json }}</pre>
          }
        </div>
      </div>
    </p-tabpanel>
    <p-tabpanel [value]="11">
      <div [class]="styleCardService.cardStyles(undefined, undefined, undefined, undefined, undefined, 'border-top-none border-noround-top')" class="w-limited">
        <h2 class="my-1">{{ 'dev.prompts.pr.header' | translate }}</h2>
        @if (hasChanges()) {
          @let prompts = tabs[selectedPromptTab()].prompts;
          <!--Review-->
          <div #diffContainer></div>
          <!--Export-->
          <p-fieldset [collapsed]="true" [legend]="'dev.prompts.pr.filePreview' | translate" [toggleable]="true" styleClass="secondary-outline mb-3">
            <pre #filePreview><code class="language-typescript">{{ prompts ? rebuildPromptFile(tabs[selectedPromptTab()].tool, prompts) : rebuildSharedFile() }}</code></pre>
          </p-fieldset>
          <!--Open PR-->
          <p-button [disabled]="!signInService.user()" [label]="'common.openPR' | translate" (onClick)="openPullRequest(tabs[selectedPromptTab()].tool, prompts)" icon="pi pi-send" />
        } @else {
          <p-message icon="pi pi-info-circle" severity="info">{{ 'dev.prompts.pr.noChangesMessage' | translate }}</p-message>
        }
      </div>
    </p-tabpanel>
  </p-tabpanels>
</p-tabs>
`, styles: ["/* angular:styles/component:css;7024e500bd8685665ff8aa9ee57160cbcad07610618ee047f58bf355b6d8987c;C:/my-working-files/GitHub/design-assistant-aws/src/app/views/toolbox/dev-tools/prompt-editor-backup/prompt-editor.component.ts */\npre.prompt-preview {\n  display: block;\n  box-sizing: border-box;\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n  font-size: 1rem;\n  white-space: pre-wrap !important;\n  overflow-wrap: anywhere;\n  word-break: break-word;\n  overflow-x: hidden;\n}\n/*# sourceMappingURL=prompt-editor.component-MIGKQ77N.css.map */\n"] }]
  }], () => [], { diffContainer: [{ type: ViewChild, args: ["diffContainer", { isSignal: true }] }], filePreview: [{ type: ViewChild, args: ["filePreview", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PromptEditorBackupComponent, { className: "PromptEditorBackupComponent", filePath: "src/app/views/toolbox/dev-tools/prompt-editor-backup/prompt-editor.component.ts", lineNumber: 90 });
})();
export {
  PromptEditorBackupComponent
};
//# sourceMappingURL=chunk-NE2K6MHG.js.map
