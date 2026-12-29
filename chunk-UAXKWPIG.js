import {
  marker
} from "./chunk-NJX644NS.js";
import {
  HtmlNormalizationService
} from "./chunk-SBDZBXEU.js";
import {
  environment
} from "./chunk-CZGD6J2G.js";
import {
  HttpClient
} from "./chunk-BVFCPHZM.js";
import {
  Injectable,
  firstValueFrom,
  inject,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-GGRYNGAQ.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-YCXP4XZS.js";

// src/app/common/prompts/_prompt.enum.ts
var RoleKey;
(function(RoleKey2) {
  RoleKey2["None"] = "aiPrompt.role.none";
  RoleKey2["AlertRewrite"] = "aiPrompt.role.alertRewrite";
  RoleKey2["ContentDesigner"] = "aiPrompt.role.contentDesigner";
  RoleKey2["SeoExpert"] = "aiPrompt.role.seoExpert";
  RoleKey2["AccessibilityExpert"] = "aiPrompt.role.accessibilityExpert";
  RoleKey2["Translator"] = "aiPrompt.role.translator";
  RoleKey2["HTMLeditor"] = "aiPrompt.role.htmlEditor";
})(RoleKey || (RoleKey = {}));
var OutputKey;
(function(OutputKey2) {
  OutputKey2["Text"] = "aiPrompt.output.text";
  OutputKey2["Html"] = "aiPrompt.output.html";
  OutputKey2["Json"] = "aiPrompt.output.json";
})(OutputKey || (OutputKey = {}));
var RubricKey;
(function(RubricKey2) {
  RubricKey2["NoCommentary"] = "aiPrompt.rubric.noCommentary";
  RubricKey2["PreserveHtmlStructure"] = "aiPrompt.rubric.preserveHtmlStructure";
  RubricKey2["CharacterLimit"] = "aiPrompt.rubric.characterLimit";
  RubricKey2["Description"] = "aiPrompt.rubric.description";
  RubricKey2["DescriptionEN"] = "aiPrompt.rubric.descriptionEN";
  RubricKey2["DescriptionFR"] = "aiPrompt.rubric.descriptionFR";
  RubricKey2["Keywords"] = "aiPrompt.rubric.keywords";
  RubricKey2["CraTermTranslations"] = "aiPrompt.rubric.craTermTranslations";
})(RubricKey || (RubricKey = {}));
var SkillPromptKey;
(function(SkillPromptKey2) {
  SkillPromptKey2["CanadaCaStyle"] = "aiPrompt.skills.canadaCaStyle";
  SkillPromptKey2["LinkWriting"] = "aiPrompt.skills.linkWriting";
})(SkillPromptKey || (SkillPromptKey = {}));
var ToolsPromptKey;
(function(ToolsPromptKey2) {
  ToolsPromptKey2["Metadata"] = "aiPrompt.tools.metadata";
  ToolsPromptKey2["Description"] = "aiPrompt.tools.description";
  ToolsPromptKey2["Keywords"] = "aiPrompt.tools.keywords";
  ToolsPromptKey2["Languages"] = "aiPrompt.tools.languages";
  ToolsPromptKey2["TranslateIssueDetails"] = "aiPrompt.tools.translateIssueDetails";
  ToolsPromptKey2["LinkText"] = "aiPrompt.tools.linkText";
})(ToolsPromptKey || (ToolsPromptKey = {}));
var PagePromptKey;
(function(PagePromptKey2) {
  PagePromptKey2["AlertRewrite"] = "aiPrompt.page.alertRewrite";
  PagePromptKey2["Doormats"] = "aiPrompt.page.doormats";
  PagePromptKey2["Headings"] = "aiPrompt.page.headings";
  PagePromptKey2["PlainLanguage"] = "aiPrompt.page.plainLanguage";
  PagePromptKey2["Tense"] = "aiPrompt.page.tense";
  PagePromptKey2["User"] = "aiPrompt.page.userDefined";
})(PagePromptKey || (PagePromptKey = {}));
var ProblemsPromptKey;
(function(ProblemsPromptKey2) {
  ProblemsPromptKey2["AlertsProblems"] = "aiPrompt.problem.alertsProblems";
  ProblemsPromptKey2["DoormatIssues"] = "aiPrompt.problem.doormatIssues";
})(ProblemsPromptKey || (ProblemsPromptKey = {}));

// src/app/common/prompts/skills.prompts.ts
var WELL_KNOWN_PUBLIC_ACRONYMS = {
  en: ["CRA", "GST/HST", "RCMP", "RRSP", "SIN", "CPP", "EI", "TFSA"],
  fr: ["ARC", "TPS/TVH", "GRC", "REER", "NAS", "RPC", "AE", "CELI"]
};
var SkillPrompts = {
  [SkillPromptKey.CanadaCaStyle]: {
    groups: {
      common: [
        {
          id: "C1_avoid_please",
          severity: "must",
          text: 'Do not use "please" as a courtesy filler in instructions or task-oriented copy. Start with the action verb when possible. If simply removing "please" leaves awkward wording, rewrite the sentence while preserving meaning.'
        },
        {
          id: "C2_direct_instructions",
          severity: "should",
          text: "Use active voice. For task instructions, use direct imperative wording, lead with the action users need to take, and avoid unnecessary introductory phrases."
        },
        {
          id: "C3_plain_language",
          severity: "should",
          text: "Use plain, concise, neutral language. Prefer familiar words and short sentences when meaning and required detail are preserved."
        },
        {
          id: "C4_preserve_required_meaning",
          severity: "must",
          text: "Preserve the source content's essential supported meaning, facts, and purpose. Do not change or weaken material legal, eligibility, deadline, service, or policy information. Preserve precise qualifiers and relationships that determine who qualifies, what action is required, when an action or outcome occurs, or what a service provides, including distinctions between an event and the year in which it occurs. When the task calls for concise content, secondary details may be omitted only when their removal does not alter or obscure any of those elements."
        },
        {
          id: "C5_do_not_invent_operational_details",
          severity: "must",
          text: "Do not invent facts, dates, URLs, program names, destination details, actions, service standards, contact channels, or other operational details that are not supported by the source content."
        },
        {
          id: "C6_no_unverified_qa_claims",
          severity: "must",
          text: "Do not claim that content passed a full quality assurance review unless the request explicitly states that a full review was performed."
        },
        {
          id: "C7_use_and_preserve_acronyms",
          severity: "must",
          text: `The following nationally well-known acronyms may be used without expansion: English: ${WELL_KNOWN_PUBLIC_ACRONYMS.en.join(", ")}; French: ${WELL_KNOWN_PUBLIC_ACRONYMS.fr.join(", ")}. Other acronyms may be used after the full term and acronym have been introduced earlier on the page. Adding an acronym in parentheses after a full name is optional. Preserve an existing full name followed by its acronym in parentheses when it helps users scan the page. Before removing a parenthetical acronym while shortening a doormat link, check whether later page content uses that acronym without expansion. If it does, preserve the earlier introduction and shorten other wording instead. Remaining above the 45-character ideal is preferable to leaving a later acronym unexplained, but keep the link within the 75-character maximum. If no later use depends on the introduction, remove the parenthetical acronym only when a selected issue genuinely requires the shorter or clearer wording.`
        }
      ]
    }
  },
  [SkillPromptKey.LinkWriting]: {
    groups: {
      common: [
        {
          id: "L2_keep_url_change_text",
          text: "Link text may be rewritten, but any kept link must keep its original URL. Do not convert a kept link to plain text, omit it, or replace it with placeholder text."
        },
        {
          id: "L3_descriptive_text",
          text: "Link text must clearly describe the intended destination using available context (URL path/slug, current link text, and surrounding sentence), and avoid inventing destination details not supported by that context."
        },
        {
          id: "L4_avoid_duplicate_link_text",
          text: 'Avoid duplicate wording. Do not repeat the linked phrase outside the anchor when meaning is preserved. Keep the destination phrase in the link. For phrasal lead-ins such as "Find out" or "Learn about", let the link text complete the phrase instead of repeating the object before the anchor. Avoid using "see" before links; use inclusive alternatives like "refer to" or "visit". When a link is present, prefer a short plain-text lead-in plus unique link text, with minimal repeated wording outside the anchor.'
        },
        {
          id: "L5_no_vague_anchor_text",
          text: 'Never use vague anchor text (for example: "click here", "here", "learn more", or similar).'
        },
        {
          id: "L6_sentence_end_preferred",
          text: "Prefer placing links at the end of their sentence."
        },
        {
          id: "L7_standalone_link_structure",
          text: "If a link is an entire sentence, or if a sentence mainly directs the user to a link, move the link direction to a new paragraph; do not append it to an explanatory sentence. When possible, place that standalone link paragraph last in the content. Add a natural lead-in before the anchor when the standalone link text does not already contain a clear action verb."
        },
        {
          id: "L7a_multiple_standalone_links_list",
          text: 'When more than one standalone link must be kept at the end of the content, use one lead-in paragraph followed by <ul class="list-unstyled"> with one link per <li>. Do not use separate standalone link paragraphs for multiple final links.'
        },
        {
          id: "L7b_standalone_link_terminal_punctuation",
          text: "Do not put a period or other terminal punctuation after the closing anchor in a standalone link sentence or paragraph."
        },
        {
          id: "L10_concise_link_text",
          text: 'Keep link text concise when possible. Remove details already present in the alert or page context (for example, " - Canada.ca" is not needed).'
        },
        {
          id: "L11_find_out_usage",
          text: 'Do not use "Find out:" with a colon. Use "Find out" only when the anchor text completes it naturally, for example "Find out how to...", "Find out if...", or "Find out whether...". Do not use "Find out" before imperative link text such as "Get...", "Apply...", or "Register...".'
        },
        {
          id: "L12_lead_in_selection",
          text: 'Choose exactly one link treatment based on the intended user action; none is the default. Use "Refer to:" when the user must consult a specific reference, form, service, requirement, or procedure. Use "For details:" when the destination provides supporting detail or additional context. Use "Learn about" without a colon when the destination is an explanatory topic or overview page and the anchor text naturally completes the phrase. Use the plain-text lead-in "Learn more:" before the anchor when the destination provides optional background or status information. Use no lead-in when the anchor text already expresses a clear action. Keep "Learn about" and any required article outside the anchor; keep only the destination name inside the anchor, for example "Learn about the <a>Canada Groceries and Essentials Benefit</a>". Avoid repeating the topic noun outside the link if the anchor already names it.'
        },
        {
          id: "L12a_avoid_combined_lead_ins",
          text: 'Use one concise lead-in when one is needed. Avoid combining lead-ins that serve the same purpose, such as "For details, refer to". When replacing a wordy "For more information" construction containing "visit", "refer to", or "go to", remove the wordy construction, infer the link purpose from the alert, anchor text, and URL, and select exactly one meaning-based treatment. Do not automatically map these constructions to any one lead-in. Preserve an existing concise "For details:" lead-in when it reads naturally. Combine lead-in phrases only when each phrase adds meaning that is necessary to understand the link.'
        },
        {
          id: "L13_action_link_no_lead_in",
          text: 'If a standalone link already contains a clear action verb, do not add lead-in text such as "Refer to:", "For details:", or "Learn more:". Examples include standalone links such as "View CRA processing times", "Get an access code", "Apply for benefits", "Register a business", "Sign in or register for a CRA account", "File your return online", "Review the proposed rates", "Find out how to get an access code", and "How to get an access code".'
        }
      ],
      preserveLinks: [
        {
          id: "L9_do_not_remove_without_issue",
          text: "When a too-many-links issue is not identified, preserve all original links."
        }
      ],
      tooManyLinks: [
        {
          id: "L8_remove_only_when_too_many",
          text: "For a too-many-links issue, retain at most two original links. Keep two only when they serve distinct, complementary purposes\u2014for example, one provides information or guidance and the other provides account access or a direct action. Otherwise, keep the single link most relevant to the alert's primary purpose. Prefer information central to the alert unless completing an action is its primary purpose. If more than two seem necessary, the alert's purpose is unclear; keep only the single most relevant link. Base the choice on the alert text, link text, URL, and surrounding context; do not assume unsupported destination details. Preserve original href values."
        }
      ]
    }
  }
};

// src/app/common/prompts/terminology.prompt.ts
var CraTerminologyInstructions = {
  preserveAtomic: "If retained, keep these source expressions complete and unchanged; they may be removed with the ideas they name, but do not shorten or replace them: {{terms}}.",
  retryAtomic: "If the related idea remains, use the complete source expression instead of a shortened form: {{terms}}.",
  retrySourceOnly: "Do not introduce these source-only expressions because they do not appear in the source: {{terms}}.",
  royalAssentStatus: "Do not infer from Royal Assent that legislation is in force or that a related program, rebate, benefit, service, application, or claim process is available. State those statuses only when the source explicitly supports them."
};
var CraTerminologyEntries = [
  {
    id: "common-law-partner-en",
    language: "en",
    termKey: marker("aiPrompt.craTerminology.terms.commonLawPartner"),
    introduction: "allowed",
    disallowedShortFormKeys: [marker("aiPrompt.craTerminology.shortForms.partner")]
  },
  {
    id: "conjoint-de-fait-fr",
    language: "fr",
    termKey: marker("aiPrompt.craTerminology.terms.commonLawPartner"),
    introduction: "allowed",
    disallowedShortFormKeys: [marker("aiPrompt.craTerminology.shortForms.partner")]
  },
  {
    id: "royal-assent-en",
    language: "en",
    termKey: marker("aiPrompt.craTerminology.terms.royalAssent"),
    introduction: "source-only",
    disallowedShortFormKeys: [marker("aiPrompt.craTerminology.shortForms.royalAssent")],
    additionalInstructions: [CraTerminologyInstructions.royalAssentStatus]
  },
  {
    id: "sanction-royale-fr",
    language: "fr",
    termKey: marker("aiPrompt.craTerminology.terms.royalAssent"),
    introduction: "source-only",
    disallowedShortFormKeys: [marker("aiPrompt.craTerminology.shortForms.royalAssent")],
    additionalInstructions: [CraTerminologyInstructions.royalAssentStatus]
  },
  {
    id: "retenues-sur-la-paie-fr",
    language: "fr",
    termKey: marker("aiPrompt.craTerminology.terms.payrollDeductions"),
    introduction: "allowed",
    disallowedShortFormKeys: [marker("aiPrompt.craTerminology.shortForms.payrollDeductions")]
  }
];

// src/app/common/prompts/_prompt.util.ts
function getPromptTaskText(task) {
  return typeof task === "string" ? task : task.sections.map((section) => section.content).join("\n\n");
}
function containsCraTerm(value, term) {
  if (!value || !term)
    return false;
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^\\p{L}\\p{N}])${escaped}(?=$|[^\\p{L}\\p{N}])`, "iu").test(value);
}
function resolveCraTerminologyEntries(language, translate) {
  return CraTerminologyEntries.filter((entry) => entry.language === language).map((entry) => __spreadProps(__spreadValues({}, entry), {
    term: translate(entry.termKey).trim(),
    disallowedShortForms: entry.disallowedShortFormKeys.map((key) => translate(key).trim()).filter((value) => !!value)
  })).filter((entry) => !!entry.term);
}
function getMatchedCraTerminology(source, entries) {
  return entries.filter((entry) => containsCraTerm(source, entry.term));
}
function findCraTerminologyViolations(source, output, entries) {
  const violations = [];
  for (const entry of entries) {
    const sourceHasTerm = containsCraTerm(source, entry.term);
    const outputHasTerm = containsCraTerm(output, entry.term);
    if (entry.introduction === "source-only" && !sourceHasTerm && outputHasTerm) {
      violations.push({ type: "introduced", entry });
      continue;
    }
    if (sourceHasTerm && !outputHasTerm && entry.disallowedShortForms.some((shortForm) => containsCraTerm(output, shortForm))) {
      violations.push({ type: "shortened", entry });
    }
  }
  return violations;
}
function getCanadaCaStylePromptRules() {
  return SkillPrompts[SkillPromptKey.CanadaCaStyle].groups.common?.map((rule) => `[Canada.ca style ${rule.id} ${rule.severity}] ${rule.text}`) ?? [];
}
function getLinkWritingPromptRules(options) {
  const groups = SkillPrompts[SkillPromptKey.LinkWriting].groups;
  const conditionalRules = options.hasTooManyLinksIssue ? groups.tooManyLinks : groups.preserveLinks;
  return [...groups.common, ...conditionalRules].map((rule) => rule.text);
}

// src/app/common/prompts/shared.prompts.ts
var RoleFragment = {
  [RoleKey.AlertRewrite]: "You are an expert in Canada.ca alerts, accessibility, content design, and alert HTML rewriting.",
  [RoleKey.SeoExpert]: "You are a bilingual search engine optimization expert (Canadian French and English).",
  [RoleKey.ContentDesigner]: "You are an expert web content designer with 10 years of experience in the Canadian public service.",
  [RoleKey.AccessibilityExpert]: "You are a web accessibility expert.",
  [RoleKey.Translator]: "You are an expert government translator for Canadian English and French.",
  [RoleKey.HTMLeditor]: "You are a precise HTML text editor.",
  [RoleKey.None]: ""
};
var OutputFragment = {
  [OutputKey.Text]: "Provide ONLY the requested output as plain text with absolutely NO additional commentary, explanations, markdown formatting, or preamble.",
  [OutputKey.Html]: "Return ONLY valid HTML with no markdown code blocks (no ```html). Preserve the original code structure where possible, only modifying the specific elements needed to meet the task requirements.",
  [OutputKey.Json]: "You must return ONLY valid JSON. No markdown (no ```json), no explanations, no preamble. The response must be directly parseable by JSON.parse()."
};
var RubricFragment = {
  [RubricKey.Description]: ["Description: The description must capture the main topic and use terminology found in the content."],
  [RubricKey.DescriptionEN]: ["English description: Must be between 130 and 160 characters (including spaces)."],
  [RubricKey.DescriptionFR]: ["French description: Must be concise but is permitted to be longer than the English version, up to a maximum of 275 characters (including spaces)."],
  [RubricKey.Keywords]: [
    'Keywords: Provide 10 highly relevant words or short phrases directly extracted from or strongly implied by the content. Do NOT include "Canada Revenue Agency" or "Agence du revenu du Canada" in the keyword list.'
  ],
  [RubricKey.CraTermTranslations]: [
    `Important CRA-specific translations:
    - "Canada Revenue Agency" \u2192 "Agence du revenu du Canada"
    - "income tax" \u2192 "imp\xF4t sur le revenu"
    - "benefits" \u2192 "prestations" or "allocations"
    - "tax return" \u2192 "d\xE9claration de revenus"
    - "GST/HST" \u2192 "TPS/TVH"
    - "business number" \u2192 "num\xE9ro d'entreprise"
    - "tax credit" \u2192 "cr\xE9dit d'imp\xF4t"
    - "deduction" \u2192 "d\xE9duction"
    - "tax-free savings account (TFSA)" \u2192 "compte d'\xE9pargne libre d'imp\xF4t (CELI)"
    - "payroll deductions" \u2192 "retenues sur la paie"
    - "registered retirement savings plan (RRSP)" \u2192 "r\xE9gime enregistr\xE9 d'\xE9pargne-retraite (REER)"`
  ],
  [RubricKey.NoCommentary]: ["Response contains no preamble or explanatory text beyond what was requested."],
  [RubricKey.PreserveHtmlStructure]: ["Original HTML structure, attributes, and formatting are maintained where possible."],
  [RubricKey.CharacterLimit]: ["Response must be under the specified character limit."]
};

// src/app/services/ai/prompt.service.ts
var AiPromptService = class _AiPromptService {
  composeMessages(config, content) {
    return [
      { role: "system", content: this.composePrompt(config) },
      { role: "user", content }
    ];
  }
  composePrompt(config) {
    const task = getPromptTaskText(config.task);
    const parts = [
      config.role ? `### Role
${RoleFragment[config.role]}` : null,
      task ? `### Task
${task}` : null,
      this.formatRubric(config.rubric),
      config.output ? `### Output requirements
${OutputFragment[config.output]}` : null,
      config.jsonSchema ? `### JSON schema
${config.jsonSchema}` : null
    ].filter((p) => p);
    return parts.join("\n\n");
  }
  formatRubric(rubricKeys) {
    if (!rubricKeys?.length)
      return null;
    const criteria = rubricKeys.flatMap((key) => RubricFragment[key]);
    return `### Quality criteria
${criteria.map((c, i) => `${i + 1}. ${c}`).join("\n")}`;
  }
  static \u0275fac = function AiPromptService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AiPromptService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AiPromptService, factory: _AiPromptService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AiPromptService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/common/ai-models.config.ts
var AI_FREE_MODELS = [
  "nvidia/nemotron-3-ultra-550b-a55b:free",
  "openrouter/free",
  "openai/gpt-oss-20b:free",
  "nvidia/nemotron-3.5-lightning:free",
  "nvidia/nemotron-3-super-120b-a12b:free"
];
var AI_DEFAULT_MODEL = "nvidia/nemotron-3-ultra-550b-a55b:free";
var AI_ALERT_TRANSLATION_MODEL = "openrouter/free";
var AI_PAID_MODELS = [
  { value: "openai/gpt-oss-20b", price: "$" },
  { value: "google/gemini-3.1-flash-lite", price: "$$" },
  { value: "deepseek/deepseek-v4-flash-latest", price: "$$" },
  { value: "openai/gpt-5.6-luna-pro", price: "$$" },
  { value: "openai/gpt-5-mini", price: "$$" },
  { value: "openai/gpt-5.4-mini", price: "$$$" },
  { value: "openrouter/auto", price: "$$$$" }
];

// src/app/services/ai/openrouter.service.ts
var OpenRouterService = class _OpenRouterService {
  http = inject(HttpClient);
  aiPromptService = inject(AiPromptService);
  htmlNormalizationService = inject(HtmlNormalizationService);
  apiUrl = environment.openrouterFunctionUrl;
  state = signal({
    loading: false,
    error: null,
    respondingModel: null
  }, ...ngDevMode ? [{ debugName: "state" }] : (
    /* istanbul ignore next */
    []
  ));
  // Returns full OpenRouter response
  sendToAI(config, content, preferredModel, temperature = 0, keyType = "paid") {
    return __async(this, null, function* () {
      const messages = this.aiPromptService.composeMessages(config, content);
      console.log(messages[0]?.content ?? "");
      return yield this.sendMessages(messages, preferredModel, temperature, keyType);
    });
  }
  // Sends the first precomposed system/user pair.
  sendMessages(messages, preferredModel, temperature = 0, keyType = "paid", stage) {
    return __async(this, null, function* () {
      const systemPrompt = messages.find((message) => message.role === "system")?.content ?? "";
      const content = messages.find((message) => message.role === "user")?.content ?? "";
      if (!systemPrompt)
        throw new Error("A system message is required.");
      return yield this.sendRawPrompt(systemPrompt, content, preferredModel, temperature, keyType, stage);
    });
  }
  // Returns just the text from the OpenRouter response
  getTextFromAI(config, content, preferredModel, temperature = 0, keyType = "paid") {
    return __async(this, null, function* () {
      const response = yield this.sendToAI(config, content, preferredModel, temperature, keyType);
      const responseContent = response.choices?.[0]?.message?.content ?? "";
      if (config.output === OutputKey.Html) {
        this.htmlNormalizationService.aiCleanup(responseContent);
        yield this.htmlNormalizationService.formatHtml(responseContent);
      }
      return responseContent;
    });
  }
  // Centralizes OpenRouter fallbacks, transport, and request state.
  sendRawPrompt(systemPrompt, content, preferredModel, temperature = 0, keyType = "paid", stage) {
    return __async(this, null, function* () {
      this.state.set({ loading: true, error: null, respondingModel: null });
      const MAX_FALLBACK_MODELS = 3;
      const models = (preferredModel ? [preferredModel, ...AI_FREE_MODELS.filter((model) => model !== preferredModel)] : AI_FREE_MODELS).slice(0, MAX_FALLBACK_MODELS);
      try {
        const response = yield firstValueFrom(this.http.post(this.apiUrl, {
          models,
          systemPrompt,
          content,
          temperature,
          keyType
        }));
        if (!environment.production) {
          const usage = response.usage;
          console.debug("[OpenRouter usage]", {
            stage: stage ?? "unlabelled",
            requestId: response.id,
            requestedModel: models[0],
            model: response.model ?? null,
            inputTokens: usage?.prompt_tokens ?? null,
            outputTokens: usage?.completion_tokens ?? null,
            totalTokens: usage?.total_tokens ?? null,
            status: usage?.prompt_tokens != null && usage.completion_tokens != null ? "complete" : "usage unavailable"
          });
        }
        this.state.set({ loading: false, error: null, respondingModel: response.model ?? null });
        return response;
      } catch (error) {
        if (!environment.production) {
          console.debug("[OpenRouter usage]", {
            stage: stage ?? "unlabelled",
            requestedModel: models[0],
            model: null,
            inputTokens: null,
            outputTokens: null,
            totalTokens: null,
            status: "request failed"
          });
        }
        const message = error instanceof Error ? error.message : "Unknown error";
        this.state.set({ loading: false, error: message, respondingModel: null });
        throw error;
      }
    });
  }
  static \u0275fac = function OpenRouterService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OpenRouterService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _OpenRouterService, factory: _OpenRouterService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OpenRouterService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/common/prompts/tools.prompts.ts
var ToolsPrompts = {
  [ToolsPromptKey.Metadata]: {
    role: RoleKey.SeoExpert,
    task: "Generate a new SEO meta description and a list of target keywords for a webpage in both English and French. The French and English versions should be closely aligned in meaning but localized appropriately, not just translated word-for-word.",
    rubric: [RubricKey.Description, RubricKey.DescriptionEN, RubricKey.DescriptionFR, RubricKey.Keywords, RubricKey.CraTermTranslations],
    output: OutputKey.Json,
    jsonSchema: `{
"en": {
"description": "string (120-160 chars)",
"keywords": ["string", "string", "string", "string", "string", "string", "string", "string", "string", "string"]
},
"fr": {
"description": "string (120-160 chars)",
"keywords": ["string", "string", "string", "string", "string", "string", "string", "string", "string", "string"]
}
}`,
    available: true
  },
  [ToolsPromptKey.Description]: {
    role: RoleKey.SeoExpert,
    task: "Generate a concise meta description in English for the following web page content. The description must capture the main topic and use terminology found in the content.",
    rubric: [RubricKey.CharacterLimit, RubricKey.NoCommentary],
    output: OutputKey.Json,
    jsonSchema: `{
  "title": "string (max 60 chars)",
  "description": "string (max 275 chars)",
  "keywords": ["string", "string", ...]
}`
  },
  [ToolsPromptKey.Keywords]: {
    role: RoleKey.SeoExpert,
    task: "Generate 10 meaningful, topic-specific meta keywords that are DIRECTLY EXTRACTED from or strongly implied by the content. Return only a comma separated list of keywords.",
    rubric: [RubricKey.CharacterLimit, RubricKey.NoCommentary],
    output: OutputKey.Text
  },
  [ToolsPromptKey.Languages]: {
    role: RoleKey.Translator,
    task: `Compare the English and French content and return an array of any semantic differences. If no differences are found, return { "differences": [] }.
    For every difference you report, quote the exact English text and the exact French text it refers to, and say what the problem is.
    Acronyms and abbreviations are expected to differ between English and French and don't need to be reported if correct for the language (for example GST/HST and TPS/TVH, or CCR and RCC).`,
    rubric: [RubricKey.CraTermTranslations, RubricKey.NoCommentary],
    output: OutputKey.Json,
    jsonSchema: `{
  "differences": [
    {
      "english": "exact English text, or an empty string if the English page has nothing for this",
      "french": "exact French text, or an empty string if the French page has nothing for this",
      "issue": "short description of the problem"
    }
  ]
}`,
    available: true
  },
  [ToolsPromptKey.TranslateIssueDetails]: {
    role: RoleKey.Translator,
    task: `Translate only the description and recommendation values in the supplied JSON from English into Canadian French.
Return only valid JSON with this exact shape: {"items":[{"translation_id":"1","description":"...","recommendation":"..."}]}.
Preserve every translation_id exactly. Do not add, remove, combine, split, or reorder items.
Preserve HTML tags and attributes, URLs, code, placeholders, CSS classes, ARIA attributes, and quoted source text exactly.`,
    rubric: [],
    output: OutputKey.Json,
    jsonSchema: `{
  "type": "object",
  "required": ["items"],
  "properties": {
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["translation_id", "description", "recommendation"],
        "properties": {
          "translation_id": { "type": "string" },
          "description": { "type": "string" },
          "recommendation": { "type": "string" }
        }
      }
    }
  }
}`
  },
  [ToolsPromptKey.LinkText]: {
    role: RoleKey.None,
    task: `You judge if a link label matches where the link takes the user.
Use ONLY the provided destContext fields: title and intro.
When destContext.source is "canada", title is the page's H1 and intro is its lead paragraph: judge the label against the page as a whole.
When destContext.source is "anchor", the link points to a section of the page: title is that section's heading and intro is its first paragraph. Judge the label against that section, not the whole page.
Consider abbreviations and synonyms.`,
    rubric: [RubricKey.NoCommentary],
    output: OutputKey.Json,
    jsonSchema: `{"verdict":"match|mismatch|uncertain","confidence":0..1,"rationale":"one short sentence"}`
  }
};

export {
  RoleKey,
  OutputKey,
  RubricKey,
  SkillPromptKey,
  ToolsPromptKey,
  PagePromptKey,
  ProblemsPromptKey,
  WELL_KNOWN_PUBLIC_ACRONYMS,
  SkillPrompts,
  CraTerminologyInstructions,
  CraTerminologyEntries,
  getPromptTaskText,
  resolveCraTerminologyEntries,
  getMatchedCraTerminology,
  findCraTerminologyViolations,
  getCanadaCaStylePromptRules,
  getLinkWritingPromptRules,
  RoleFragment,
  OutputFragment,
  RubricFragment,
  AiPromptService,
  AI_FREE_MODELS,
  AI_DEFAULT_MODEL,
  AI_ALERT_TRANSLATION_MODEL,
  AI_PAID_MODELS,
  OpenRouterService,
  ToolsPrompts
};
//# sourceMappingURL=chunk-UAXKWPIG.js.map
