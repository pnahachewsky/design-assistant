import {
  ProblemPrompts
} from "./chunk-7DK4QPN5.js";
import {
  AI_ALERT_TRANSLATION_MODEL,
  OpenRouterService,
  ProblemsPromptKey,
  WELL_KNOWN_PUBLIC_ACRONYMS,
  getPromptTaskText
} from "./chunk-UAXKWPIG.js";
import {
  marker
} from "./chunk-NJX644NS.js";
import {
  ProjectCacheService
} from "./chunk-SGMXV5QI.js";
import {
  ProjectStateService,
  UpdService
} from "./chunk-IPN5VBEW.js";
import {
  FetchService,
  hashString
} from "./chunk-SBDZBXEU.js";
import {
  generatePath,
  generateUrl,
  getUrlLang
} from "./chunk-MWP4UNX5.js";
import {
  environment
} from "./chunk-CZGD6J2G.js";
import {
  Injectable,
  TranslateService,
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

// src/app/common/alert-rewrite-status.utils.ts
var PLACEMENT_REVIEW_NOTICE_SELECTOR = '[data-alert-rewrite-status="placement-review"]';
function removeAlertRewritePlacementReviewNotices(root) {
  root.querySelectorAll(PLACEMENT_REVIEW_NOTICE_SELECTOR).forEach((notice) => notice.remove());
}

// src/app/components/compare/compare-problems/design-components/alerts/alert-heading-hierarchy.utils.ts
var UTILITY_HEADING_LABELS = /* @__PURE__ */ new Set(["on this page", "sur cette page", "note", "notes", "remarque", "remarques"]);
function normalizeHeadingLabel(value) {
  return value.replace(/\s+/g, " ").trim().toLowerCase().replace(/[:：]\s*$/g, "");
}
function isAlertHierarchyUtilityHeading(heading) {
  return UTILITY_HEADING_LABELS.has(normalizeHeadingLabel(heading.textContent || ""));
}
function isHeadingRelevantToAlert(heading, alertElement) {
  if (heading.closest(".alert, .pagedetails"))
    return false;
  if (isAlertHierarchyUtilityHeading(heading))
    return false;
  const containingPanel = heading.closest(".panel");
  return !containingPanel || containingPanel.contains(alertElement);
}
function getExpectedAlertHeadingTag(alertElement) {
  let nearestPageHeading = null;
  const pageHeadings = Array.from(alertElement.ownerDocument.querySelectorAll("h1, h2, h3, h4, h5, h6")).filter((heading) => isHeadingRelevantToAlert(heading, alertElement));
  for (const heading of pageHeadings) {
    if (heading.compareDocumentPosition(alertElement) & Node.DOCUMENT_POSITION_FOLLOWING) {
      nearestPageHeading = heading;
    }
  }
  const parentLevel = Number(nearestPageHeading?.tagName.slice(1)) || 1;
  return `h${Math.min(parentLevel + 1, 6)}`;
}

// src/app/components/compare/compare-problems/design-components/alerts/alert-link-structure.utils.ts
var STANDALONE_LINK_LEAD_IN = /^(?:for details|learn more|learn about(?: the)?|refer to|en savoir plus|pour en savoir plus|consultez|d[e\u00e9]tails)$/;
function normalizeLinkSupportText(value) {
  return value.replace(/[\s\u00a0]+/g, " ").replace(/[:;,.!?\s]+$/g, "").trim().toLowerCase();
}
function hasHeadingUtilityClass(element) {
  return Array.from(element.classList).some((className) => /^h[1-6]$/i.test(className));
}
function isStructurallyStandaloneLink(anchor) {
  const block = anchor.closest("p, li");
  if (block?.querySelectorAll("a").length !== 1)
    return false;
  const blockWithoutLink = block.cloneNode(true);
  blockWithoutLink.querySelector("a")?.remove();
  const remainingText = normalizeLinkSupportText(blockWithoutLink.textContent || "");
  return !remainingText || STANDALONE_LINK_LEAD_IN.test(remainingText);
}
function countStructurallyStandaloneLinks(root) {
  return Array.from(root.querySelectorAll("a")).filter((anchor) => isStructurallyStandaloneLink(anchor)).length;
}
function isLinkOnlyList(element) {
  if (!element?.matches("ul, ol"))
    return false;
  const items = Array.from(element.children).filter((child) => child.matches("li"));
  return !!items.length && items.every((item) => item.querySelectorAll("a").length === 1 && isStructurallyStandaloneLink(item.querySelector("a")));
}
function isLinkSupportParagraph(paragraph) {
  const anchors = Array.from(paragraph.querySelectorAll("a"));
  if (anchors.length === 1 && isStructurallyStandaloneLink(anchors[0]))
    return true;
  const text = normalizeLinkSupportText(paragraph.textContent || "");
  return !!text && STANDALONE_LINK_LEAD_IN.test(text) && isLinkOnlyList(paragraph.nextElementSibling);
}
function countSentences(value) {
  return value.match(/[^.!?]+[.!?]?/g)?.map((sentence) => sentence.trim()).filter((sentence) => !!sentence).length ?? 0;
}
function getAlertProseMetrics(alertElement) {
  const paragraphs = Array.from(alertElement.querySelectorAll("p")).filter((paragraph) => !!normalizeLinkSupportText(paragraph.textContent || "") && !hasHeadingUtilityClass(paragraph));
  const linkSupportParagraphs = paragraphs.filter((paragraph) => isLinkSupportParagraph(paragraph));
  const linkSupportSet = new Set(linkSupportParagraphs);
  const substantiveParagraphs = paragraphs.filter((paragraph) => !linkSupportSet.has(paragraph));
  const substantiveText = substantiveParagraphs.map((paragraph) => (paragraph.textContent || "").replace(/[\s\u00a0]+/g, " ").trim()).join(" ");
  return {
    paragraphCount: paragraphs.length,
    substantiveParagraphCount: substantiveParagraphs.length,
    linkSupportParagraphCount: linkSupportParagraphs.length,
    substantiveSentenceCount: countSentences(substantiveText),
    substantiveTextLengthChars: substantiveText.length,
    standaloneLinkCount: countStructurallyStandaloneLinks(alertElement)
  };
}

// src/app/components/compare/compare-problems/design-components/alerts/alert-reportable.utils.ts
var HIDDEN_STYLE_RE = /(display\s*:\s*none|visibility\s*:\s*hidden)/i;
var HIDDEN_CLASS_NAMES = /* @__PURE__ */ new Set(["hidden", "hide", "d-none", "is-hidden", "wb-inv"]);
var IGNORED_ALERT_IDS = /* @__PURE__ */ new Set(["norun"]);
function getReportableAlerts(root, options) {
  return Array.from(root.querySelectorAll(".alert")).filter((alert) => !alert.parentElement?.closest(".alert") && !isConditionalInteractiveAlert(alert, options));
}
function getReportableAlertsFromHtml(sourceHtml, options) {
  if (!sourceHtml)
    return [];
  const doc = new DOMParser().parseFromString(sourceHtml, "text/html");
  return getReportableAlerts(doc, options);
}
function coerceInteractiveResultLeadIns(value) {
  if (!Array.isArray(value))
    return [];
  return value.filter((item) => typeof item === "string").map((item) => item.trim()).filter((item) => !!item);
}
function isConditionalInteractiveAlert(alert, options) {
  if (isAlertRewriteStatusMessage(alert))
    return true;
  if (isIgnoredAlertId(alert))
    return true;
  if (hasInteractiveResultLeadIn(alert, options?.interactiveResultLeadIns ?? [])) {
    return true;
  }
  return isHiddenAlert(alert);
}
function hasInteractiveResultLeadIn(alert, leadIns) {
  const normalizedLeadIns = leadIns.map(normalizeLeadInText).filter((leadIn) => !!leadIn);
  if (!normalizedLeadIns.length)
    return false;
  const firstLeadInCandidate = getFirstLeadInCandidate(alert);
  const normalizedCandidate = normalizeLeadInText(firstLeadInCandidate);
  return normalizedLeadIns.some((leadIn) => !!normalizedCandidate && normalizedCandidate.startsWith(leadIn));
}
function getFirstLeadInCandidate(alert) {
  for (const child of Array.from(alert.children)) {
    const tagName = child.tagName.toLowerCase();
    if (/^h[1-6]$/.test(tagName))
      continue;
    const text = (child.textContent || "").replace(/\s+/g, " ").trim();
    if (text)
      return text;
  }
  return (alert.textContent || "").replace(/\s+/g, " ").trim();
}
function isIgnoredAlertId(alert) {
  const id = (alert.getAttribute("id") || "").trim().toLowerCase();
  return !!id && IGNORED_ALERT_IDS.has(id);
}
function isAlertRewriteStatusMessage(alert) {
  return !!(alert.getAttribute("data-alert-rewrite-status") || "").trim();
}
function normalizeLeadInText(value) {
  return (value || "").replace(/\s+/g, " ").trim().toLowerCase().replace(/[:.]$/, "").trim();
}
function isHiddenAlert(alert) {
  if (alert.hasAttribute("hidden"))
    return true;
  if ((alert.getAttribute("aria-hidden") || "").trim().toLowerCase() === "true") {
    return true;
  }
  const style = (alert.getAttribute("style") || "").trim().toLowerCase();
  if (style && HIDDEN_STYLE_RE.test(style))
    return true;
  return Array.from(alert.classList).some((className) => HIDDEN_CLASS_NAMES.has(className.toLowerCase()));
}

// src/app/components/compare/compare-problems/design-components/alerts/alert-context.service.ts
var AlertContextService = class _AlertContextService {
  translate = inject(TranslateService);
  // Builds the compact alert-analysis payload used when we want the model to
  // reason over structured page signals instead of parsing the full page HTML.
  buildCompactAlertsIssuesPayload(sourceHtml) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(sourceHtml, "text/html");
    const context = this.buildCompactPageContext(doc);
    const alertPlacementContext = context.alerts.map((alertEl, index) => this.buildCompactAlertPlacementContext(alertEl, index + 1, context));
    const alertSignals = context.alerts.map((alertEl, index) => this.buildCompactAlertSignals(alertEl, index + 1, context));
    const alertsBeforeFirstH2Count = alertPlacementContext.filter((item) => item.is_before_first_h2).length;
    const adjacentAlertCount = alertSignals.filter((item) => item.previous_sibling_is_alert || item.next_sibling_is_alert).length;
    return {
      alerts: context.alerts.map((alertEl) => alertEl.outerHTML),
      pageSignals: {
        title: context.title,
        h1: context.h1,
        pageTypeSignal: context.pageTypeSignal,
        introSnippet: context.introSnippet,
        h2Headings: context.h2Headings,
        alertCount: context.alerts.length,
        hasMultipleAlerts: context.alerts.length > 1,
        alertsBeforeFirstH2Count,
        adjacentAlertCount
      },
      alertPlacementContext,
      alertSignals
    };
  }
  // Collects the shared page frame used by issue detection and rewrite prompts:
  // reportable alerts, heading landmarks, title/H1 context, and a coarse
  // page-type hint. Keeping this in one place prevents prompt paths from
  // drifting in how they understand the same source document.
  buildCompactPageContext(sourceDoc) {
    removeAlertRewritePlacementReviewNotices(sourceDoc);
    const alerts = getReportableAlerts(sourceDoc, {
      interactiveResultLeadIns: this.getInteractiveResultLeadIns()
    });
    const main = sourceDoc.querySelector("main") ?? sourceDoc.body;
    const h2Elements = Array.from(main.querySelectorAll("h2")).filter((h2) => {
      if (h2.closest(".alert, .pagedetails"))
        return false;
      return !isAlertHierarchyUtilityHeading(h2);
    });
    const h2Headings = h2Elements.map((h2) => this.truncateContextText(h2.textContent || "", 120)).filter((value) => !!value).slice(0, 20);
    const mainElements = Array.from(main.querySelectorAll("*"));
    const mainIndexMap = new Map(mainElements.map((el, idx) => [el, idx]));
    const h2IndexPairs = h2Elements.map((h2) => ({
      text: this.truncateContextText(h2.textContent || "", 120),
      idx: mainIndexMap.get(h2)
    })).filter((item) => Number.isFinite(item.idx));
    const firstH2Index = h2IndexPairs.length ? h2IndexPairs[0].idx : -1;
    const title = this.truncateContextText(sourceDoc.querySelector("title")?.textContent || "", 200);
    const h1Element = main.querySelector("h1");
    const h1 = this.truncateContextText(h1Element?.textContent || "", 200);
    const introSnippet = this.extractIntroSnippet(main, h1Element);
    const pageTypeSignal = this.inferPageTypeSignal(title, h1);
    const alertsBeforeFirstH2Count = alerts.filter((alertEl) => {
      const mainIndex = mainIndexMap.get(alertEl);
      return typeof mainIndex === "number" && firstH2Index >= 0 && mainIndex < firstH2Index;
    }).length;
    return {
      alerts,
      main,
      h2Elements,
      h2Headings,
      mainElements,
      mainIndexMap,
      h2IndexPairs,
      firstH2Index,
      title,
      h1,
      introSnippet,
      pageTypeSignal,
      alertsBeforeFirstH2Count
    };
  }
  // Converts an alert's DOM position into section-aware context: before/after
  // the first H2, nearest surrounding H2s, and nearby body text.
  buildCompactAlertPlacementContext(alertElement, alertIndex, context) {
    const mainIndex = context.mainIndexMap.get(alertElement);
    const positionPercentInMain = typeof mainIndex === "number" && context.mainElements.length > 1 ? Math.round(mainIndex / (context.mainElements.length - 1) * 100) : null;
    const beforeCandidates = context.h2IndexPairs.filter((item) => typeof mainIndex === "number" && item.idx < mainIndex);
    const afterCandidates = context.h2IndexPairs.filter((item) => typeof mainIndex === "number" && item.idx > mainIndex);
    const nearestH2Above = beforeCandidates.length ? beforeCandidates[beforeCandidates.length - 1].text : "";
    const nearestH2Below = afterCandidates.length ? afterCandidates[0].text : "";
    return {
      alert_index: alertIndex,
      is_before_first_h2: typeof mainIndex === "number" && context.firstH2Index >= 0 ? mainIndex < context.firstH2Index : false,
      position_percent_in_main: positionPercentInMain,
      nearest_h2_above: nearestH2Above,
      nearest_h2_below: nearestH2Below,
      section_snippet_before: this.collectSiblingTextSnippet(alertElement, "before", 220),
      section_snippet_after: this.collectSiblingTextSnippet(alertElement, "after", 220)
    };
  }
  // Builds the per-alert facts that commonly drive issue decisions.
  buildCompactAlertSignals(alertElement, alertIndex, context) {
    const heading = this.getAlertHeadingMetadata(alertElement);
    const expectedHeadingTag = getExpectedAlertHeadingTag(alertElement);
    const links = this.getAlertLinks(alertElement);
    const proseMetrics = getAlertProseMetrics(alertElement);
    const visibleText = this.truncateContextText(alertElement.textContent || "", 400);
    const flowElement = this.getMainFlowElement(alertElement, context.main);
    const previousSiblingIsAlert = this.containsReportableAlert(flowElement.previousElementSibling, context.alerts);
    const nextSiblingIsAlert = this.containsReportableAlert(flowElement.nextElementSibling, context.alerts);
    return {
      alert_index: alertIndex,
      alert_type: this.getAlertTypeClass(alertElement),
      heading_text: heading.text,
      heading_level: heading.level,
      heading_source: heading.source,
      heading_tag: heading.tag,
      expected_heading_tag: expectedHeadingTag,
      heading_hierarchy_valid: heading.source === "semantic" && heading.tag === expectedHeadingTag,
      has_heading: heading.source !== "none",
      paragraph_count: proseMetrics.paragraphCount,
      has_multiple_paragraphs: proseMetrics.paragraphCount > 1,
      substantive_paragraph_count: proseMetrics.substantiveParagraphCount,
      link_support_paragraph_count: proseMetrics.linkSupportParagraphCount,
      substantive_sentence_count: proseMetrics.substantiveSentenceCount,
      substantive_text_length_chars: proseMetrics.substantiveTextLengthChars,
      standalone_link_count: proseMetrics.standaloneLinkCount,
      text_length_chars: visibleText.length,
      link_count: links.length,
      has_multiple_links: links.length > 1,
      links,
      has_hidden_content: this.hasHiddenAlertContent(alertElement),
      previous_sibling_is_alert: previousSiblingIsAlert,
      next_sibling_is_alert: nextSiblingIsAlert,
      adjacent_alert_cluster_size: this.getAdjacentAlertClusterSize(flowElement, context.alerts)
    };
  }
  getInteractiveResultLeadIns() {
    return coerceInteractiveResultLeadIns(this.translate.instant("problems.alerts.interactiveResultLeadIns"));
  }
  // Collects the introductory region after the H1 until substantive page
  // content begins. Alerts and layout wrappers do not define the intro, while
  // headings and content components end it. At least one paragraph is required.
  extractIntroSnippet(main, h1Element) {
    if (!h1Element)
      return "";
    const introTags = /* @__PURE__ */ new Set(["P", "UL", "OL", "DL", "BLOCKQUOTE", "HR"]);
    const structuralTags = /* @__PURE__ */ new Set(["DIV", "SECTION", "ARTICLE"]);
    const ignoredTags = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "TEMPLATE"]);
    const introParts = [];
    const elements = Array.from(main.querySelectorAll("*"));
    const h1Index = elements.indexOf(h1Element);
    if (h1Index < 0)
      return "";
    let hasParagraph = false;
    let consumedIntroRoot = null;
    const buildSnippet = () => hasParagraph ? this.truncateContextText(introParts.join(" "), 350) : "";
    for (const element of elements.slice(h1Index + 1)) {
      if (h1Element.contains(element))
        continue;
      if (consumedIntroRoot?.contains(element))
        continue;
      consumedIntroRoot = null;
      if (element.closest('.alert, [hidden], [aria-hidden="true"]'))
        continue;
      if (ignoredTags.has(element.tagName))
        continue;
      if (structuralTags.has(element.tagName))
        continue;
      if (introTags.has(element.tagName)) {
        consumedIntroRoot = element;
        if (element.tagName === "HR")
          continue;
        const text = this.truncateContextText(element.textContent || "", 350);
        if (text) {
          introParts.push(text);
          hasParagraph ||= element.tagName === "P";
        }
        continue;
      }
      return buildSnippet();
    }
    return buildSnippet();
  }
  // Normalizes page text into short snippets so the compact payload stays cheap.
  truncateContextText(value, maxChars) {
    const normalized = (value || "").replace(/\s+/g, " ").trim();
    if (!normalized)
      return "";
    return normalized.length > maxChars ? normalized.slice(0, maxChars).trim() : normalized;
  }
  // Pulls nearby sibling text so alerts carry a little surrounding context
  // without shipping the whole DOM back to the model.
  collectSiblingTextSnippet(alertElement, direction, maxChars) {
    const collected = [];
    let node = direction === "before" ? alertElement.previousElementSibling : alertElement.nextElementSibling;
    let hops = 0;
    while (node && hops < 4) {
      const lowerTag = node.tagName.toLowerCase();
      if (lowerTag !== "script" && lowerTag !== "style" && !node.classList.contains("alert")) {
        const text = this.truncateContextText(node.textContent || "", maxChars);
        if (text) {
          if (direction === "before") {
            collected.unshift(text);
          } else {
            collected.push(text);
          }
          const joined = this.truncateContextText(collected.join(" "), maxChars);
          if (joined.length >= maxChars) {
            return joined;
          }
        }
      }
      node = direction === "before" ? node.previousElementSibling : node.nextElementSibling;
      hops += 1;
    }
    return this.truncateContextText(collected.join(" "), maxChars);
  }
  // A coarse page-type hint gives the issues prompt lightweight task-vs-content context.
  inferPageTypeSignal(title, h1) {
    const context = `${title} ${h1}`.toLowerCase();
    if (!context.trim())
      return "content";
    if (/\b(home|welcome|overview|what'?s new|landing)\b/.test(context)) {
      return "landing";
    }
    if (/\b(apply|submit|file|register|sign in|log in|payment|pay|request)\b/.test(context)) {
      return "task";
    }
    return "content";
  }
  // Supports alert headings that use utility classes instead of semantic heading tags.
  getHeadingUtilityLevel(element) {
    if (!element)
      return null;
    for (let level = 1; level <= 6; level += 1) {
      if (element.classList.contains(`h${level}`)) {
        return level;
      }
    }
    return null;
  }
  // Normalizes heading metadata so downstream prompts can reason over one shape
  // regardless of whether the alert used semantic headings or utility classes.
  getAlertHeadingMetadata(alertElement) {
    const semanticHeading = alertElement.querySelector("h1, h2, h3, h4, h5, h6");
    if (semanticHeading) {
      const headingLevel = Number(semanticHeading.tagName.slice(1));
      return {
        text: this.truncateContextText(semanticHeading.textContent || "", 160),
        level: Number.isFinite(headingLevel) ? headingLevel : null,
        source: "semantic",
        tag: semanticHeading.tagName.toLowerCase()
      };
    }
    const utilityHeading = alertElement.querySelector(".h1, .h2, .h3, .h4, .h5, .h6");
    const utilityLevel = this.getHeadingUtilityLevel(utilityHeading);
    if (utilityHeading && utilityLevel) {
      return {
        text: this.truncateContextText(utilityHeading.textContent || "", 160),
        level: utilityLevel,
        source: "utility-class",
        tag: utilityHeading.tagName.toLowerCase()
      };
    }
    return {
      text: "",
      level: null,
      source: "none",
      tag: ""
    };
  }
  // Reduces the alert class list to the alert type signal the prompt cares about.
  getAlertTypeClass(alertElement) {
    const classNames = Array.from(alertElement.classList).map((name) => name.toLowerCase());
    if (classNames.includes("alert-danger") || classNames.includes("alert-error")) {
      return "danger";
    }
    if (classNames.includes("alert-warning")) {
      return "warning";
    }
    if (classNames.includes("alert-success")) {
      return "success";
    }
    if (classNames.includes("alert-info")) {
      return "info";
    }
    return "unknown";
  }
  // Builds compact context for one alert rewrite. This path is useful when the
  // caller already has a specific alert element rather than a full alert list.
  buildCompactAlertRewritePayload(alertElement, sourceDoc, alertIndex) {
    const context = this.buildCompactPageContext(sourceDoc);
    return this.buildCompactAlertRewritePayloadFromContext(alertElement, alertIndex, context);
  }
  // Builds rewrite payloads for all reportable alerts while reusing the shared
  // page context. The orchestrator uses this batch path to avoid rescanning the
  // same document for every alert.
  buildCompactAlertRewritePayloads(sourceDoc) {
    const context = this.buildCompactPageContext(sourceDoc);
    return context.alerts.map((alertElement, index) => this.buildCompactAlertRewritePayloadFromContext(alertElement, index + 1, context));
  }
  buildCompactAlertRewritePayloadFromContext(alertElement, alertIndex, context) {
    const alertSignals = this.buildCompactAlertSignals(alertElement, alertIndex, context);
    const adjacentAlertCount = alertSignals.previous_sibling_is_alert || alertSignals.next_sibling_is_alert ? Math.max(alertSignals.adjacent_alert_cluster_size - 1, 0) : 0;
    return {
      alertIndex,
      alertType: this.getAlertTypeClass(alertElement),
      pageSignals: {
        title: context.title,
        h1: context.h1,
        pageTypeSignal: context.pageTypeSignal,
        introSnippet: context.introSnippet,
        h2Headings: context.h2Headings,
        alertCount: context.alerts.length,
        hasMultipleAlerts: context.alerts.length > 1,
        alertsBeforeFirstH2Count: context.alertsBeforeFirstH2Count,
        adjacentAlertCount,
        adjacentAlertClusterSize: alertSignals.adjacent_alert_cluster_size
      },
      alertPlacementContext: this.buildCompactAlertPlacementContext(alertElement, alertIndex, context),
      alertSignals
    };
  }
  // Extracts links in a compact form so prompts can reason over link count and intent.
  getAlertLinks(alertElement) {
    return Array.from(alertElement.querySelectorAll("a[href]")).map((anchor) => ({
      text: this.truncateContextText(anchor.textContent || "", 120),
      href: (anchor.getAttribute("href") || "").trim()
    })).filter((link) => !!link.href);
  }
  // Hidden or collapsible content inside an alert is a useful accessibility signal.
  hasHiddenAlertContent(alertElement) {
    return Boolean(alertElement.querySelector('details, [hidden], [aria-hidden="true"], [aria-expanded], .wb-toggle, .collapse, .collapsible, .accordion, [data-toggle]'));
  }
  // Counts the contiguous alert run that contains this alert, including itself.
  getAdjacentAlertClusterSize(flowElement, reportableAlerts) {
    let clusterSize = 1;
    let previous = flowElement.previousElementSibling;
    while (this.containsReportableAlert(previous, reportableAlerts)) {
      clusterSize += 1;
      previous = previous?.previousElementSibling ?? null;
    }
    let next = flowElement.nextElementSibling;
    while (this.containsReportableAlert(next, reportableAlerts)) {
      clusterSize += 1;
      next = next?.nextElementSibling ?? null;
    }
    return clusterSize;
  }
  // AEM and prototype pages often wrap an alert in a component div. Use the
  // direct child of <main> as the alert's page-flow element so adjacency
  // reflects rendered components rather than inner markup.
  getMainFlowElement(element, main) {
    let flowElement = element;
    while (flowElement.parentElement && flowElement.parentElement !== main) {
      flowElement = flowElement.parentElement;
    }
    return flowElement;
  }
  containsReportableAlert(element, reportableAlerts) {
    if (!element)
      return false;
    return reportableAlerts.some((alertElement) => element === alertElement || element.contains(alertElement));
  }
  static \u0275fac = function AlertContextService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AlertContextService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AlertContextService, factory: _AlertContextService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AlertContextService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/common/doormat-placeholder.config.ts
var MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_KEY = marker("editPages.templates.topicIa.missingDoormatDescriptionPlaceholder");
var MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_ATTRIBUTE = "data-aida-placeholder";
var MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_VALUE = "missing-doormat-description";
var MISSING_FEATURE_DESCRIPTION_PLACEHOLDER_VALUE = "missing-feature-description";

// src/app/components/compare/compare-problems/design-components/doormats/doormat.config.ts
var DOORMAT_SELECTORS = {
  currentSection: ".gc-srvinfo",
  legacyContainer: ".mwsdoormat-links-container",
  legacyItem: ".gc-drmt",
  label: '.label, .badge, [class*="label-"], [class*="badge-"]'
};
var DOORMAT_LIMITS = {
  maximumItemsPerSection: 9
};
var DOORMAT_SEVERITY_RANK = {
  High: 3,
  Medium: 2,
  Low: 1,
  OK: 0
};
var DOORMAT_ISSUE_I18N_KEYS = {
  "valid-dropdown-enhancement": "problems.doormats.issue.validDropdownEnhancement",
  "outdated-topic-page-template": "problems.doormats.issue.outdatedTemplate",
  "split-heading-link": "problems.doormats.issue.splitHeadingLink",
  "multiple-links": "problems.doormats.issue.multipleLinks",
  "description-contains-link": "problems.doormats.issue.descriptionContainsLink",
  "missing-description": "problems.doormats.issue.missingDescription",
  "link-name-trailing-punctuation": "problems.doormats.issue.linkTrailingPunctuation",
  "description-trailing-punctuation": "problems.doormats.issue.descriptionTrailingPunctuation",
  "too-many-doormats-in-section": "problems.doormats.issue.tooManyDoormats",
  "link-name-too-long": "problems.doormats.issue.linkNameTooLong",
  "description-too-long": "problems.doormats.issue.descriptionTooLong",
  "description-uses-first-or-second-person": "problems.doormats.issue.descriptionPerson",
  "unintroduced-acronym": "problems.doormats.issue.unintroducedAcronym",
  "duplicate-link-in-most-requested": "problems.doormats.issue.duplicateMostRequested",
  "repeated-description-opening": "problems.doormats.issue.repeatedDescriptionOpening",
  "broken-link": "problems.doormats.issue.brokenLink",
  "redirected-link": "problems.doormats.issue.redirectedLink",
  "missing-needed-doormat": "problems.doormats.issue.missingNeededDoormat",
  "unnecessary-doormat": "problems.doormats.issue.unnecessaryDoormat",
  "mixed-link-name-styles-in-section": "problems.doormats.issue.mixedLinkStyles",
  "inconsistent-link-name-style": "problems.doormats.issue.inconsistentLinkStyle",
  "description-missing-needed-information": "problems.doormats.issue.contentGap",
  "link-name-too-different-from-destination-title": "problems.doormats.issue.destinationMismatch"
};
var DOORMAT_EVIDENCE_I18N_KEYS = {
  "valid-dropdown-enhancement": "problems.doormats.evidence.validDropdownEnhancement",
  "outdated-topic-page-template": "problems.doormats.evidence.outdatedTemplate",
  "split-heading-link": "problems.doormats.evidence.splitHeadingLink",
  "multiple-links": "problems.doormats.evidence.multipleLinks",
  "description-contains-link": "problems.doormats.evidence.descriptionContainsLink",
  "missing-description": "problems.doormats.evidence.missingDescription",
  "link-name-trailing-punctuation": "problems.doormats.evidence.linkTrailingPunctuation",
  "description-trailing-punctuation": "problems.doormats.evidence.descriptionTrailingPunctuation",
  "too-many-doormats-in-section": "problems.doormats.evidence.tooManyDoormats",
  "link-name-too-long": "problems.doormats.evidence.linkNameTooLong",
  "description-too-long": "problems.doormats.evidence.descriptionTooLong",
  "description-uses-first-or-second-person": "problems.doormats.evidence.descriptionPerson",
  "unintroduced-acronym": "problems.doormats.evidence.unintroducedAcronym",
  "duplicate-link-in-most-requested": "problems.doormats.evidence.duplicateMostRequested",
  "repeated-description-opening": "problems.doormats.evidence.repeatedDescriptionOpening",
  "broken-link": "problems.doormats.evidence.brokenLink",
  "redirected-link": "problems.doormats.evidence.redirectedLink",
  "missing-needed-doormat": "problems.doormats.evidence.missingNeededDoormat",
  "unnecessary-doormat": "problems.doormats.evidence.unnecessaryDoormat",
  "mixed-link-name-styles-in-section": "problems.doormats.evidence.mixedLinkStyles",
  "inconsistent-link-name-style": "problems.doormats.evidence.inconsistentLinkStyle",
  "description-missing-needed-information": "problems.doormats.evidence.contentGap",
  "link-name-too-different-from-destination-title": "problems.doormats.evidence.destinationMismatch"
};
var DOORMAT_RECOMMENDATION_I18N_KEYS = {
  "valid-dropdown-enhancement": "problems.doormats.recommendation.validDropdownEnhancement",
  "outdated-topic-page-template": "problems.doormats.recommendation.outdatedTemplate",
  "split-heading-link": "problems.doormats.recommendation.splitHeadingLink",
  "multiple-links": "problems.doormats.recommendation.multipleLinks",
  "description-contains-link": "problems.doormats.recommendation.descriptionContainsLink",
  "missing-description": "problems.doormats.recommendation.missingDescription",
  "link-name-trailing-punctuation": "problems.doormats.recommendation.linkTrailingPunctuation",
  "description-trailing-punctuation": "problems.doormats.recommendation.descriptionTrailingPunctuation",
  "too-many-doormats-in-section": "problems.doormats.recommendation.tooManyDoormats",
  "link-name-too-long": "problems.doormats.recommendation.linkNameTooLong",
  "description-too-long": "problems.doormats.recommendation.descriptionTooLong",
  "description-uses-first-or-second-person": "problems.doormats.recommendation.descriptionPerson",
  "unintroduced-acronym": "problems.doormats.recommendation.unintroducedAcronym",
  "duplicate-link-in-most-requested": "problems.doormats.recommendation.duplicateMostRequested",
  "repeated-description-opening": "problems.doormats.recommendation.repeatedDescriptionOpening",
  "broken-link": "problems.doormats.recommendation.brokenLink",
  "redirected-link": "problems.doormats.recommendation.redirectedLink",
  "missing-needed-doormat": "problems.doormats.recommendation.missingNeededDoormat",
  "unnecessary-doormat": "problems.doormats.recommendation.unnecessaryDoormat",
  "mixed-link-name-styles-in-section": "problems.doormats.recommendation.mixedLinkStyles",
  "inconsistent-link-name-style": "problems.doormats.recommendation.inconsistentLinkStyle",
  "description-missing-needed-information": "problems.doormats.recommendation.contentGap",
  "link-name-too-different-from-destination-title": "problems.doormats.recommendation.destinationMismatch"
};
function getDoormatIssueI18nKey(issueId) {
  return DOORMAT_ISSUE_I18N_KEYS[issueId] ?? null;
}
function getDoormatEvidenceI18nKey(issueId) {
  return DOORMAT_EVIDENCE_I18N_KEYS[issueId] ?? null;
}
function getDoormatRecommendationI18nKey(issueId) {
  return DOORMAT_RECOMMENDATION_I18N_KEYS[issueId] ?? null;
}
function computeDoormatMaxSeverity(findings) {
  let maximum = null;
  let maximumRank = -1;
  for (const finding of findings) {
    const rank = DOORMAT_SEVERITY_RANK[finding.severity];
    if (rank > maximumRank) {
      maximum = finding.severity;
      maximumRank = rank;
    }
  }
  return maximum;
}

// src/app/components/compare/compare-problems/design-components/doormats/doormat.service.ts
var DoormatService = class _DoormatService {
  parseHtmlDocument(html) {
    if (!html)
      return null;
    try {
      return new DOMParser().parseFromString(html, "text/html");
    } catch (e) {
      return null;
    }
  }
  analyze(html) {
    const doc = this.parseHtmlDocument(html);
    if (!doc)
      return null;
    const summaries = this.extractSummaries(doc);
    const language = this.detectPageLanguage(doc);
    return {
      language,
      summaries,
      findings: this.findDeterministicIssues(summaries, doc, language),
      hasLegacyTemplate: summaries.some((summary) => summary.template === "legacy")
    };
  }
  hasCandidates(doc) {
    return this.getCandidates(doc).length > 0;
  }
  extractSummaries(doc) {
    try {
      const summaries = [];
      const seen = /* @__PURE__ */ new Set();
      const sectionIndexes = /* @__PURE__ */ new Map();
      const sectionSummaries = /* @__PURE__ */ new Map();
      for (const candidate of this.getCandidates(doc)) {
        const { link, wrapper, item } = candidate;
        const heading = link.closest("h2, h3");
        const headingLinkCount = heading?.querySelectorAll("a[href]").length ?? 1;
        const linkText = headingLinkCount > 1 ? this.cleanElementText(heading) : this.cleanElementText(link);
        const href = link.getAttribute("href") ?? "";
        const identity = item ? this.getItemIdentity(item) : `${href}|${linkText}`;
        if (!linkText && !href || seen.has(identity))
          continue;
        seen.add(identity);
        const sectionHeading = this.findSectionHeading(link, wrapper);
        const sectionKey = sectionHeading ?? wrapper ?? "topic-doormats";
        let sectionIndex = sectionIndexes.get(sectionKey);
        if (!sectionIndex) {
          sectionIndex = sectionIndexes.size + 1;
          sectionIndexes.set(sectionKey, sectionIndex);
        }
        const sectionTitle = this.cleanText(sectionHeading?.textContent) || `Topic doormats ${sectionIndex}`;
        const sectionRows = sectionSummaries.get(sectionIndex) ?? [];
        sectionSummaries.set(sectionIndex, sectionRows);
        const descriptionElement = item?.querySelector("p") ?? null;
        const extractedDescription = this.cleanText(candidate.descriptionOverride) || this.cleanElementText(descriptionElement);
        const isGeneratedPlaceholder = descriptionElement?.getAttribute(MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_ATTRIBUTE) === MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_VALUE;
        const description = isGeneratedPlaceholder ? "" : extractedDescription;
        const fieldflowElement = item?.querySelector(".wb-fieldflow") ?? null;
        const fieldflowPrompt = Array.from(fieldflowElement?.querySelectorAll("label, legend, p") ?? []).map((element) => this.cleanElementText(element)).find(Boolean);
        const fieldflowLinkCount = fieldflowElement?.querySelectorAll("a[href]").length ?? 0;
        const summary = {
          index: summaries.length + 1,
          linkText,
          href,
          labels: this.extractLabels(item),
          description,
          hasGeneratedDescriptionPlaceholder: isGeneratedPlaceholder,
          headingLevel: heading ? this.toNumber(heading.tagName.slice(1)) : null,
          itemLinkCount: item?.querySelectorAll("a[href]").length ?? 0,
          fieldflowLinkCount,
          fieldflowPrompt: fieldflowPrompt ?? "",
          headingLinkCount,
          descriptionLinkCount: descriptionElement?.querySelectorAll("a[href]").length ?? 0,
          hasSplitHeadingLink: headingLinkCount > 1,
          hasFieldflow: fieldflowLinkCount > 0,
          hasDescriptionLink: !!descriptionElement?.querySelector("a[href]"),
          hasDescriptionIconOrImage: !!descriptionElement?.querySelector('img, svg, i[class*="glyphicon"], i[class*="fa"], span[class*="glyphicon"], span[class*="fa"]'),
          hasDescriptionSpecialFormatting: !!descriptionElement?.querySelector("strong, b, em, i, ul, ol, li, mark, code"),
          rawItemText: this.cleanElementText(item).slice(0, 500),
          linkTextCharacterCount: linkText.length,
          descriptionCharacterCount: description.length,
          sectionIndex,
          sectionTitle,
          sectionItemIndex: sectionRows.length + 1,
          sectionDoormatCount: 0,
          template: candidate.template
        };
        summaries.push(summary);
        sectionRows.push(summary);
      }
      for (const sectionRows of sectionSummaries.values()) {
        for (const summary of sectionRows)
          summary.sectionDoormatCount = sectionRows.length;
      }
      return summaries;
    } catch (e) {
      return [];
    }
  }
  detectPageLanguage(doc) {
    const htmlLanguage = (doc.documentElement.getAttribute("lang") ?? "").trim().toLowerCase();
    if (htmlLanguage.startsWith("fr"))
      return "fr";
    if (htmlLanguage.startsWith("en"))
      return "en";
    const metadataLanguage = (doc.querySelector('meta[name="dcterms.language"]')?.content ?? "").trim().toLowerCase();
    if (metadataLanguage.startsWith("fr"))
      return "fr";
    if (metadataLanguage.startsWith("en"))
      return "en";
    const text = this.cleanText(doc.body?.textContent).toLowerCase();
    return ["services et information", "services et renseignements", "imp\xF4t", "imp\xF4ts", "renseignements", "d\xE9claration"].some((value) => text.includes(value)) ? "fr" : "en";
  }
  findDeterministicIssues(summaries, doc, pageLanguage = doc ? this.detectPageLanguage(doc) : "en") {
    const findings = [];
    const addDoormatFinding = (summary, issueId, severity, evidenceParams) => {
      findings.push({
        issueId,
        severity,
        rowType: "doormat",
        doormatIndex: summary.index,
        affectedDoormatIndexes: [summary.index],
        sectionIndex: summary.sectionIndex,
        sectionTitle: summary.sectionTitle,
        source: "deterministic",
        include: true,
        evidenceParams
      });
    };
    for (const summary of summaries) {
      if (summary.hasFieldflow) {
        findings.push({
          issueId: "valid-dropdown-enhancement",
          severity: "OK",
          rowType: "doormat",
          doormatIndex: summary.index,
          affectedDoormatIndexes: [summary.index],
          sectionIndex: summary.sectionIndex,
          sectionTitle: summary.sectionTitle,
          source: "deterministic",
          include: false,
          evidenceParams: { count: summary.fieldflowLinkCount }
        });
      }
      if (summary.hasSplitHeadingLink)
        addDoormatFinding(summary, "split-heading-link", "High");
      const nonFieldflowLinkCount = summary.itemLinkCount - summary.fieldflowLinkCount;
      if (nonFieldflowLinkCount > 1 && !summary.hasSplitHeadingLink && !summary.hasDescriptionLink)
        addDoormatFinding(summary, "multiple-links", "High");
      if (summary.hasDescriptionLink)
        addDoormatFinding(summary, "description-contains-link", "Medium");
      if (!summary.description)
        addDoormatFinding(summary, "missing-description", "High");
      if (this.endsWithPunctuation(summary.linkText))
        addDoormatFinding(summary, "link-name-trailing-punctuation", "Low");
      const openingPronoun = this.getOpeningPronoun(summary.description);
      if (openingPronoun)
        addDoormatFinding(summary, "description-uses-first-or-second-person", "Low", { pronoun: openingPronoun });
      if (doc) {
        const unintroducedAcronyms = this.getUnintroducedAcronyms(summary, doc, pageLanguage);
        if (unintroducedAcronyms.length)
          addDoormatFinding(summary, "unintroduced-acronym", "Medium", { acronyms: unintroducedAcronyms.join(", ") });
      }
    }
    const sections = /* @__PURE__ */ new Map();
    for (const summary of summaries) {
      const sectionSummaries = sections.get(summary.sectionIndex) ?? [];
      sectionSummaries.push(summary);
      sections.set(summary.sectionIndex, sectionSummaries);
    }
    const legacySummaries = summaries.filter((summary) => summary.template === "legacy");
    const firstLegacy = legacySummaries[0];
    if (firstLegacy) {
      findings.unshift({
        issueId: "outdated-topic-page-template",
        severity: "High",
        rowType: "section",
        affectedDoormatIndexes: legacySummaries.map((summary) => summary.index),
        sectionIndex: firstLegacy.sectionIndex,
        sectionTitle: firstLegacy.sectionTitle,
        source: "deterministic",
        include: true
      });
    }
    for (const sectionSummaries of sections.values()) {
      const first = sectionSummaries[0];
      if (!first)
        continue;
      if (sectionSummaries.length > DOORMAT_LIMITS.maximumItemsPerSection) {
        findings.push({
          issueId: "too-many-doormats-in-section",
          severity: "Low",
          rowType: "section",
          affectedDoormatIndexes: sectionSummaries.map((summary) => summary.index),
          sectionIndex: first.sectionIndex,
          sectionTitle: first.sectionTitle,
          source: "deterministic",
          include: true
        });
      }
      const descriptionsWithPunctuation = sectionSummaries.filter((item) => this.endsWithPunctuation(item.description));
      if (descriptionsWithPunctuation.length > 1) {
        findings.push({
          issueId: "description-trailing-punctuation",
          severity: "Low",
          rowType: "section",
          affectedDoormatIndexes: descriptionsWithPunctuation.map((summary) => summary.index),
          sectionIndex: first.sectionIndex,
          sectionTitle: first.sectionTitle,
          source: "deterministic",
          include: true
        });
      } else if (descriptionsWithPunctuation[0]) {
        addDoormatFinding(descriptionsWithPunctuation[0], "description-trailing-punctuation", "Low");
      }
      findings.push(...this.buildLengthFindings(sectionSummaries, first, pageLanguage));
      const repeatedOpening = this.buildRepeatedOpeningFinding(sectionSummaries, first);
      if (repeatedOpening)
        findings.push(repeatedOpening);
    }
    if (doc)
      findings.push(...this.buildMostRequestedDuplicateFindings(summaries, doc));
    return findings;
  }
  buildLengthFindings(sectionSummaries, first, pageLanguage) {
    const findings = [];
    const configurations = [
      {
        issueId: "link-name-too-long",
        count: (summary) => Math.max(summary.linkTextCharacterCount, summary.oppositeLanguageLinkTextCharacterCount ?? 0),
        limit: 45,
        mediumMaximum: 75
      },
      {
        issueId: "description-too-long",
        count: (summary) => Math.max(summary.descriptionCharacterCount, summary.oppositeLanguageDescriptionCharacterCount ?? 0),
        limit: 120,
        mediumMaximum: 140
      }
    ];
    for (const configuration of configurations) {
      const eligibleSummaries = configuration.issueId === "description-too-long" ? sectionSummaries.filter((summary) => !summary.hasGeneratedDescriptionPlaceholder || summary.oppositeLanguageDescriptionCharacterCount !== void 0) : sectionSummaries;
      const affected = eligibleSummaries.filter((summary) => configuration.count(summary) > configuration.limit);
      if (!affected.length)
        continue;
      const severity = affected.reduce((highest, summary) => {
        const count = configuration.count(summary);
        const severity2 = count > configuration.mediumMaximum ? "High" : count > configuration.limit + (configuration.issueId === "link-name-too-long" ? 15 : 10) ? "Medium" : "Low";
        return this.severityRank(severity2) > this.severityRank(highest) ? severity2 : highest;
      }, "Low");
      findings.push({
        issueId: configuration.issueId,
        severity,
        rowType: "section",
        affectedDoormatIndexes: affected.map((summary) => summary.index),
        sectionIndex: first.sectionIndex,
        sectionTitle: first.sectionTitle,
        evidenceItems: affected.slice().sort((left, right) => left.sectionItemIndex - right.sectionItemIndex).map((summary) => this.buildLengthEvidenceItem(summary, configuration.issueId, configuration.limit, pageLanguage)),
        source: "deterministic",
        include: true
      });
    }
    return findings;
  }
  buildLengthEvidenceItem(summary, issueId, limit, pageLanguage) {
    const currentCount = issueId === "link-name-too-long" ? summary.linkTextCharacterCount : summary.descriptionCharacterCount;
    const oppositeCount = issueId === "link-name-too-long" ? summary.oppositeLanguageLinkTextCharacterCount : summary.oppositeLanguageDescriptionCharacterCount;
    const formatMetric = (language, count, showLanguage) => {
      const value = issueId === "link-name-too-long" ? `${count}/${limit}` : `${count}`;
      return showLanguage ? `${language.toUpperCase()} ${value}` : value;
    };
    const bilingual = typeof oppositeCount === "number" && !!summary.oppositeLanguage;
    const metricParts = [
      {
        metric: formatMetric(pageLanguage, currentCount, bilingual),
        severity: this.getLengthMetricSeverity(currentCount, issueId, limit)
      }
    ];
    if (bilingual) {
      metricParts.push({
        metric: formatMetric(summary.oppositeLanguage, oppositeCount, true),
        severity: this.getLengthMetricSeverity(oppositeCount, issueId, limit)
      });
    }
    const severity = metricParts.reduce((highest, part) => this.severityRank(part.severity) > this.severityRank(highest) ? part.severity : highest, "OK");
    return { doormatIndex: summary.sectionItemIndex || summary.index, metricParts, severity };
  }
  getLengthMetricSeverity(count, issueId, limit) {
    if (count <= limit)
      return "OK";
    const lowMaximum = limit + (issueId === "link-name-too-long" ? 15 : 10);
    const mediumMaximum = limit + (issueId === "link-name-too-long" ? 30 : 20);
    if (count <= lowMaximum)
      return "Low";
    if (count <= mediumMaximum)
      return "Medium";
    return "High";
  }
  buildRepeatedOpeningFinding(sectionSummaries, first) {
    const byOpening = /* @__PURE__ */ new Map();
    for (const summary of sectionSummaries) {
      const words = summary.description.match(/[\p{L}\p{M}\p{N}]+(?:[-'’][\p{L}\p{M}\p{N}]+)*/gu) ?? [];
      if (words.length < 2)
        continue;
      const label = words.slice(0, 2).join(" ");
      const key = label.normalize("NFKC").replace(/’/g, "'").toLocaleLowerCase();
      const group = byOpening.get(key) ?? { label, summaries: [] };
      group.summaries.push(summary);
      byOpening.set(key, group);
    }
    const repeated = Array.from(byOpening.values()).filter((group) => group.summaries.length >= 2 && group.summaries.length / sectionSummaries.length >= 0.4);
    if (!repeated.length)
      return null;
    const medium = repeated.some((group) => {
      const indexes = group.summaries.map((summary) => summary.sectionItemIndex).sort((left, right) => left - right);
      return group.summaries.length / sectionSummaries.length > 0.6 || indexes.some((index, position) => position > 0 && index === indexes[position - 1] + 1);
    });
    return {
      issueId: "repeated-description-opening",
      severity: medium ? "Medium" : "Low",
      rowType: "section",
      affectedDoormatIndexes: [...new Set(repeated.flatMap((group) => group.summaries.map((summary) => summary.index)))],
      sectionIndex: first.sectionIndex,
      sectionTitle: first.sectionTitle,
      evidenceParams: {
        openings: repeated.map((group) => `\u201C${group.label}\u201D (${group.summaries.map((summary) => summary.sectionItemIndex).join(", ")})`).join("; "),
        total: sectionSummaries.length
      },
      source: "deterministic",
      include: true
    };
  }
  buildMostRequestedDuplicateFindings(summaries, doc) {
    const mostRequested = Array.from(doc.querySelectorAll(".gc-most-requested a[href], .most-requested a[href], .most-requested-bullets a[href]")).map((link) => ({
      href: link.getAttribute("href") ?? "",
      text: this.cleanText(link.textContent)
    }));
    return summaries.flatMap((summary) => {
      const summaryUrl = this.comparableUrl(summary.href);
      const duplicate = summaryUrl ? mostRequested.find((link) => this.comparableUrl(link.href) === summaryUrl) : void 0;
      if (!duplicate)
        return [];
      return [
        {
          issueId: "duplicate-link-in-most-requested",
          severity: "Medium",
          rowType: "doormat",
          doormatIndex: summary.index,
          affectedDoormatIndexes: [summary.index],
          sectionIndex: summary.sectionIndex,
          sectionTitle: summary.sectionTitle,
          evidenceParams: { doormat: summary.linkText, mostRequested: duplicate.text, href: duplicate.href },
          source: "deterministic",
          include: true
        }
      ];
    });
  }
  getOpeningPronoun(description) {
    const token = this.cleanText(description).match(/^\s*["'([]?\s*([\p{L}\p{M}\p{N}_]+(?:['’][\p{L}\p{M}\p{N}_]+)?)/u)?.[1] ?? "";
    if (token === "US")
      return "";
    const base = token.normalize("NFKC").replace(/’/g, "'").toLocaleLowerCase().split("'")[0];
    return (/* @__PURE__ */ new Set([
      "i",
      "me",
      "my",
      "mine",
      "myself",
      "we",
      "us",
      "our",
      "ours",
      "ourselves",
      "you",
      "your",
      "yours",
      "yourself",
      "yourselves",
      "je",
      "j",
      "m",
      "moi",
      "mon",
      "ma",
      "mes",
      "nous",
      "notre",
      "nos",
      "tu",
      "te",
      "t",
      "toi",
      "ton",
      "ta",
      "tes",
      "vous",
      "votre",
      "vos"
    ])).has(base) ? token : "";
  }
  comparableUrl(href) {
    try {
      const url = new URL(href, "https://www.canada.ca");
      const host = url.hostname.toLowerCase().replace(/^www\./, "");
      const path = url.pathname.replace(/\/{2,}/g, "/").replace(/\/$/, "") || "/";
      return `${host}${path}${url.search}${url.hash}`.toLowerCase();
    } catch (e) {
      return null;
    }
  }
  severityRank(severity) {
    return severity === "High" ? 3 : severity === "Medium" ? 2 : severity === "Low" ? 1 : 0;
  }
  getUnintroducedAcronyms(summary, doc, language) {
    const candidate = this.getCandidates(doc).find((item) => item.link.getAttribute("href") === summary.href);
    if (!candidate)
      return [];
    const root = doc.querySelector("main") ?? doc.body;
    const allowed = new Set(WELL_KNOWN_PUBLIC_ACRONYMS[language]);
    if (root?.contains(candidate.link)) {
      const range = doc.createRange();
      range.setStart(root, 0);
      range.setEndBefore(candidate.link);
      this.extractIntroducedAcronyms(range.cloneContents().textContent ?? "").forEach((acronym) => allowed.add(acronym));
    }
    const violations = /* @__PURE__ */ new Set();
    this.findUnintroducedAcronymsInText(summary.linkText, allowed).forEach((acronym) => violations.add(acronym));
    this.findUnintroducedAcronymsInText(summary.description, allowed).forEach((acronym) => violations.add(acronym));
    return [...violations];
  }
  findUnintroducedAcronymsInText(value, allowed) {
    const violations = /* @__PURE__ */ new Set();
    for (const match of value.matchAll(/\b[A-ZÀ-ÖØ-Þ]{2,}(?:[&/][A-ZÀ-ÖØ-Þ]{2,})*\b/gu)) {
      const acronym = match[0];
      const index = match.index ?? 0;
      const isParenthetical = value[index - 1] === "(" && value[index + acronym.length] === ")";
      const precedingText = value.slice(Math.max(0, index - 120), index - 1);
      const isIntroduction = isParenthetical && new RegExp("\\p{L}*[\\p{Ll}][\\p{L}'\u2019.-]*(?:\\s+[\\p{L}'\u2019.-]+)*\\s*$", "u").test(precedingText);
      if (isIntroduction)
        allowed.add(acronym);
      else if (!allowed.has(acronym))
        violations.add(acronym);
    }
    return [...violations];
  }
  extractIntroducedAcronyms(value) {
    const allowed = /* @__PURE__ */ new Set();
    this.findUnintroducedAcronymsInText(value, allowed);
    return [...allowed];
  }
  getCandidates(doc) {
    const candidates = [];
    for (const heading of Array.from(doc.querySelectorAll(`${DOORMAT_SELECTORS.currentSection} h2, ${DOORMAT_SELECTORS.currentSection} h3`))) {
      const link = heading.querySelector("a[href]");
      if (!link)
        continue;
      const wrapper = heading.closest(DOORMAT_SELECTORS.currentSection);
      candidates.push({ link, wrapper, item: this.findItem(link, wrapper), template: "current" });
    }
    for (const wrapper of Array.from(doc.querySelectorAll(DOORMAT_SELECTORS.legacyContainer))) {
      for (const link of Array.from(wrapper.querySelectorAll("h2 a[href], h3 a[href]"))) {
        candidates.push({ link, wrapper, item: this.findItem(link, wrapper), template: "legacy" });
      }
    }
    for (const item of Array.from(doc.querySelectorAll(DOORMAT_SELECTORS.legacyItem))) {
      const link = item.querySelector("h2 a[href], h3 a[href], a[href]");
      if (!link)
        continue;
      const wrapper = item.closest(DOORMAT_SELECTORS.legacyContainer) ?? item.parentElement;
      candidates.push({ link, wrapper, item, template: "legacy" });
    }
    for (const list of Array.from(doc.querySelectorAll("main ul.list-group"))) {
      if (!this.isLegacyTopicList(list))
        continue;
      for (const item of Array.from(list.children).filter((child) => child instanceof HTMLElement && child.matches("li"))) {
        const link = item.querySelector("a[href]");
        const descriptionOverride = this.getLegacyListDescription(item);
        if (link && descriptionOverride)
          candidates.push({ link, wrapper: list, item, descriptionOverride, template: "legacy" });
      }
    }
    return candidates;
  }
  isLegacyTopicList(list) {
    if (list.closest(`nav, header, footer, aside, details, [hidden], [aria-hidden="true"], .gc-most-requested, .pagedetails, ${DOORMAT_SELECTORS.currentSection}, .gc-subway`))
      return false;
    const qualifyingItems = Array.from(list.children).filter((child) => child instanceof HTMLElement && !!child.querySelector("a[href]") && !!this.getLegacyListDescription(child)).length;
    if (qualifyingItems < 2)
      return false;
    const heading = this.findPreviousHeading(list);
    return !!heading && /^(services and information|topics|services et renseignements|services et information|sujets)$/i.test(this.cleanText(heading.textContent));
  }
  findPreviousHeading(element) {
    let current = element.previousElementSibling;
    while (current) {
      if (current.matches("h1"))
        return null;
      if (current.matches("h2, h3"))
        return current;
      current = current.previousElementSibling;
    }
    return null;
  }
  getLegacyListDescription(item) {
    const clone = item.cloneNode(true);
    clone.querySelector("a[href]")?.remove();
    clone.querySelectorAll('ul, ol, nav, details, [hidden], [aria-hidden="true"], .pagedetails').forEach((element) => element.remove());
    return this.cleanText(clone.textContent);
  }
  findItem(link, wrapper) {
    let current = link;
    while (current && current !== wrapper) {
      if (current !== link && current.querySelector("p"))
        return current;
      current = current.parentElement;
    }
    return wrapper?.querySelector("p") ? wrapper : null;
  }
  findSectionHeading(link, wrapper) {
    if (wrapper?.matches("h2, h3"))
      return wrapper;
    const linkHeading = link.closest("h2");
    const searchRoot = wrapper ?? link.ownerDocument.body;
    const precedingHeading = Array.from(searchRoot.querySelectorAll("h2")).filter((heading) => heading !== linkHeading && !!(heading.compareDocumentPosition(link) & Node.DOCUMENT_POSITION_FOLLOWING)).pop();
    if (precedingHeading)
      return precedingHeading;
    let current = wrapper;
    while (current) {
      let previous = current.previousElementSibling;
      while (previous) {
        if (previous.matches("h2"))
          return previous;
        const nestedHeading = Array.from(previous.querySelectorAll("h2")).pop();
        if (nestedHeading)
          return nestedHeading;
        previous = previous.previousElementSibling;
      }
      current = current.parentElement;
    }
    return null;
  }
  extractLabels(item) {
    if (!item)
      return [];
    return [
      ...new Set(Array.from(item.querySelectorAll(DOORMAT_SELECTORS.label)).map((element) => this.cleanText(element.textContent)).filter(Boolean))
    ];
  }
  getItemIdentity(item) {
    return `${this.cleanElementText(item)}|${item.querySelectorAll("a[href]").length}`;
  }
  cleanElementText(element) {
    if (!element)
      return "";
    const clone = element.cloneNode(true);
    clone.querySelectorAll(DOORMAT_SELECTORS.label).forEach((label) => label.remove());
    return this.cleanText(clone.textContent);
  }
  cleanText(value) {
    return typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
  }
  toNumber(value) {
    const number = Number.parseInt(value, 10);
    return Number.isFinite(number) ? number : null;
  }
  endsWithPunctuation(value) {
    return /[.!?;:,]\s*$/.test(value);
  }
  static \u0275fac = function DoormatService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DoormatService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DoormatService, factory: _DoormatService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoormatService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/utilities/html/extract-introduction.util.ts
var INTRODUCTION_BOUNDARY_SELECTOR = ["h2", ".gc-most-requested", "section.gc-srvinfo", ".gc-features", "nav.gc-subway"].join(", ");
var INTRODUCTION_EXCLUSION_SELECTOR = [
  "nav",
  "header",
  "footer",
  "aside",
  "details",
  ".alert",
  '[role="alert"]',
  "[hidden]",
  '[aria-hidden="true"]',
  ".breadcrumb",
  ".gc-most-requested",
  "section.gc-srvinfo",
  ".gc-features",
  ".pagedetails",
  ".gc-subway",
  ".gc-contextual"
].join(", ");
var HEADING_BOUNDARY_EXCLUSION_SELECTOR = ["nav", "header", "footer", "aside", "details", ".alert", '[role="alert"]', "[hidden]", '[aria-hidden="true"]'].join(", ");
var RESCUE_LINK_LABEL = /^(?:you may be looking for|vous cherchez peut[-\s]+(?:\u00eatre|etre))\s*:?$/i;
var FORMER_NAME_LABEL = /^(?:formerly known as|pr(?:\u00e9|e)c(?:\u00e9|e)demment connu(?:e)? sous le nom de)\s*:/i;
var SUPPLEMENTARY_LINK_LABEL = /^(?:for (?:more|additional) information|to learn more|pour (?:en savoir plus|plus de renseignements|obtenir plus de renseignements)|pour en apprendre davantage)\b/i;
function extractIntroductionParagraphs(doc) {
  const root = doc.querySelector("main") ?? doc.body;
  if (!root)
    return [];
  const hgroup = root.querySelector("hgroup#wb-cont");
  const hgroupHeading = hgroup?.querySelector("h1");
  const h1 = hgroupHeading && !hgroupHeading.closest("nav") ? hgroupHeading : Array.from(root.querySelectorAll("h1")).find((candidate) => !candidate.closest("nav"));
  const heading = hgroup ?? h1;
  const boundary = Array.from(root.querySelectorAll(INTRODUCTION_BOUNDARY_SELECTOR)).find((candidate) => (!heading || !!(heading.compareDocumentPosition(candidate) & Node.DOCUMENT_POSITION_FOLLOWING)) && (candidate.tagName !== "H2" || !candidate.closest(HEADING_BOUNDARY_EXCLUSION_SELECTOR)));
  return Array.from(root.querySelectorAll("p")).filter((paragraph) => {
    const text = paragraph.textContent?.replace(/\s+/g, " ").trim() ?? "";
    if (!text || paragraph.closest(INTRODUCTION_EXCLUSION_SELECTOR))
      return false;
    if (heading && !(heading.compareDocumentPosition(paragraph) & Node.DOCUMENT_POSITION_FOLLOWING))
      return false;
    if (boundary && !(paragraph.compareDocumentPosition(boundary) & Node.DOCUMENT_POSITION_FOLLOWING))
      return false;
    if (RESCUE_LINK_LABEL.test(text) || FORMER_NAME_LABEL.test(text))
      return false;
    if (paragraph.querySelector("a[href]") && SUPPLEMENTARY_LINK_LABEL.test(text))
      return false;
    return true;
  });
}

// src/app/components/compare/compare-problems/design-components/doormats/doormat-analysis.service.ts
var DESTINATION_MAIN_HTML_CHARACTER_LIMIT = 12e3;
var DESTINATION_CONTEXT_ELEMENT_LIMIT = 20;
var DESTINATION_INTRO_ELEMENT_LIMIT = 8;
var DESTINATION_CONTEXT_TEXT_LIMIT = 300;
var CONTENT_GAP_INFORMATION_ROLES = /* @__PURE__ */ new Set([
  "destination-purpose",
  "audience-or-eligibility",
  "scope-or-precondition",
  "procedure-after-click",
  "administrative-context",
  "supporting-detail",
  "uncertain"
]);
var CONTENT_GAP_ELIGIBLE_INFORMATION_ROLES = /* @__PURE__ */ new Set(["destination-purpose", "audience-or-eligibility", "scope-or-precondition"]);
var CONTENT_GAP_DECISIONS = /* @__PURE__ */ new Set(["content-gap", "not-a-content-gap", "uncertain"]);
var LOCALLY_DERIVED_ISSUE_IDS = /* @__PURE__ */ new Set([
  "outdated-topic-page-template",
  "broken-link",
  "redirected-link",
  "split-heading-link",
  "multiple-links",
  "description-contains-link",
  "description-missing-needed-information",
  "missing-description",
  "link-name-too-long",
  "description-too-long",
  "link-name-trailing-punctuation",
  "description-trailing-punctuation",
  "description-uses-first-or-second-person",
  "unintroduced-acronym",
  "duplicate-link-in-most-requested",
  "repeated-description-opening",
  "missing-needed-doormat",
  "unnecessary-doormat",
  "too-many-doormats-in-section",
  "mixed-link-name-styles-in-section",
  "inconsistent-link-name-style",
  "link-name-too-different-from-destination-title"
]);
var LOCALLY_DERIVED_ISSUE_LABELS = [
  "Broken link",
  "Redirected link",
  "Heading link is split",
  "Doormat contains extra links",
  "Link too long",
  "Link name too different from destination",
  "Doormat link in Most requested",
  "Link ends with punctuation",
  "Inconsistent link name style",
  "Doormat has at least one content gap",
  "Missing description",
  "Description too long",
  "Repeated description opening",
  "Mixed link styles in section",
  "Description ends with punctuation",
  "Description starts with first or second person",
  "Unfamiliar acronym is not introduced",
  "Description contains a link",
  "Potentially missing a doormat",
  "Non-child-page doormat",
  "Too many doormats"
];
var DoormatAnalysisService = class _DoormatAnalysisService {
  openRouter = inject(OpenRouterService);
  fetchService = inject(FetchService);
  projectCache = inject(ProjectCacheService);
  projectState = inject(ProjectStateService);
  updService = inject(UpdService);
  doormatService = inject(DoormatService);
  translate = inject(TranslateService);
  destinationContextCache = /* @__PURE__ */ new Map();
  translationRunIds = /* @__PURE__ */ new Map();
  frenchTranslationStates = signal({}, ...ngDevMode ? [{ debugName: "frenchTranslationStates" }] : (
    /* istanbul ignore next */
    []
  ));
  destinationStopWords = /* @__PURE__ */ new Set([
    "and",
    "or",
    "the",
    "a",
    "an",
    "for",
    "to",
    "of",
    "in",
    "on",
    "with",
    "your",
    "you",
    "individuals",
    "families",
    "benefit",
    "benefits",
    "credit",
    "credits",
    "tax",
    "le",
    "la",
    "les",
    "un",
    "une",
    "des",
    "du",
    "de",
    "d",
    "pour",
    "aux",
    "avec",
    "dans",
    "sur",
    "vous",
    "votre",
    "vos",
    "particuliers",
    "familles",
    "prestation",
    "prestations",
    "impot",
    "impots"
  ]);
  destinationConceptPatterns = {
    eligibility: /\b(?:eligibility|eligible|qualify|qualifies|admissibilite|admissible|admissibles|admissibilites)\b/,
    application: /\b(?:apply|application|register|registration|claim|request|demande|demandes|inscription|inscrire|presenter une demande|faire une demande)\b/,
    payment: /\b(?:payment|payments|pay|paid|quarterly|monthly|versement|versements|paiement|paiements|trimestriel|trimestriels|mensuel|mensuels)\b/,
    amount: /\b(?:amount|amounts|rate|rates|maximum|minimum|montant|montants|taux)\b/,
    deadline: /\b(?:deadline|due date|before|after|date limite|echeance|avant|apres)\b/,
    document: /\b(?:document|documents|form|forms|proof|attestation|formulaire|formulaires|preuve|pieces justificatives)\b/,
    audience: /\b(?:individual|individuals|family|families|child|children|person|people|resident|residents|particulier|particuliers|famille|familles|enfant|enfants|personne|personnes|menage|menages)\b/,
    program: /\b(?:program|programs|benefit|benefits|credit|credits|rebate|allowance|relief|programme|programmes|prestation|prestations|remise|allocation|aide)\b/,
    age: /\b(?:age|aged|under|over|younger|older|less than|more than|moins de|plus de|ans|years old)\b/,
    disability: /\b(?:disability|disabled|impairment|severe|grave|handicap|handicape|handicapes|deficience|invalidite)\b/,
    income: /\b(?:income|low income|middle income|revenu|faible revenu|revenu faible|revenu moyen)\b/,
    "family-status": /\b(?:care|caring|support|supporting|s occupe|occupent|subvenir|subviennent|charge|soins)\b/
  };
  lifecycleStatusElementPatterns = [
    /^status (?:closed|archived|inactive|expired|ended)\b/,
    /^(?:closed|archived|inactive|expired|ended)$/,
    /\b(?:closed|archived|inactive|expired|ended|stopped|replaced|formerly|no longer available|not available|new|updated|temporary|provisional|final payment|no further payments)\b/,
    /\b(?:ferme|fermee|archive|expire|termine|terminee|fin|remplace|remplacee|anciennement|plus disponible|n est plus disponible|ne sont plus disponibles|temporaire|provisoire|dernier versement|plus aucun versement|autres versements|nouveau|nouvelle|mis a jour|mise a jour)\b/
  ];
  lifecycleStatusTextPatterns = [
    /\b(?:status )?(?:closed|archived|inactive|expired|ended|stopped|replaced|formerly|no longer available|not available|new|updated|temporary|provisional|final payment|no further payments)\b/,
    /\b(?:ferme|fermee|archive|expire|termine|terminee|fin|remplace|remplacee|anciennement|plus disponible|n est plus disponible|ne sont plus disponibles|temporaire|provisoire|dernier versement|plus aucun versement|autres versements|nouveau|nouvelle|mis a jour|mise a jour)\b/
  ];
  analyze(sourceHtml, pagePath, pageUrl, preferredModel, force = false, sourceVersion) {
    return __async(this, null, function* () {
      const pairedPath = this.counterpartPath(pagePath);
      const opposite = pairedPath ? this.projectCache.getPageEdit(pairedPath)?.modifiedHtml : void 0;
      const language = getUrlLang(pagePath);
      if (language && pairedPath && opposite?.html) {
        const active = { path: pagePath, html: sourceHtml, url: pageUrl, version: sourceVersion };
        const paired = { path: pairedPath, html: opposite.html, url: opposite.url, version: opposite.version };
        const reports = yield this.analyzePairedDrafts(language === "en" ? { en: active, fr: paired } : { en: paired, fr: active }, preferredModel, force);
        return reports[language];
      }
      if (!force) {
        const cached = this.getRetainedAnalysis(sourceHtml, pagePath);
        if (cached?.isCurrent)
          return this.cloneFindings(cached.issues);
      }
      const runId = this.beginAnalysisRun(pagePath);
      const report = yield this.prepareAnalysis({ path: pagePath, html: sourceHtml, url: pageUrl, version: sourceVersion }, preferredModel);
      yield this.publishReports([{ path: pagePath, report, runId }]);
      return this.cloneFindings(report.issues);
    });
  }
  analyzePairedDrafts(drafts, preferredModel, force = false) {
    return __async(this, null, function* () {
      const enHash = hashString(drafts.en.html);
      const frHash = hashString(drafts.fr.html);
      const enReport = this.projectState.getDoormatIssuesReport(drafts.en.path);
      const frReport = this.projectState.getDoormatIssuesReport(drafts.fr.path);
      if (!force && enReport?.analyzedHtmlHash === enHash && enReport.analyzedCounterpartHtmlHash === frHash && frReport?.analyzedHtmlHash === frHash && frReport.analyzedCounterpartHtmlHash === enHash) {
        return { en: this.cloneFindings(enReport.issues), fr: this.cloneFindings(frReport.issues) };
      }
      const enRunId = this.beginAnalysisRun(drafts.en.path);
      const frRunId = this.beginAnalysisRun(drafts.fr.path);
      const enAnalysis = this.doormatService.analyze(drafts.en.html);
      const frAnalysis = this.doormatService.analyze(drafts.fr.html);
      yield this.measurePairedDrafts(drafts, enAnalysis, frAnalysis);
      const english = yield this.prepareAnalysis(__spreadProps(__spreadValues({}, drafts.en), { url: drafts.en.url ?? generateUrl(drafts.en.path, "live") }), preferredModel, { localAnalysis: enAnalysis, counterpartHash: frHash });
      const french = yield this.prepareAnalysis(__spreadProps(__spreadValues({}, drafts.fr), { url: drafts.fr.url ?? generateUrl(drafts.fr.path, "live") }), preferredModel, { localAnalysis: frAnalysis, counterpartHash: enHash });
      yield this.publishReports([
        { path: drafts.en.path, report: english, runId: enRunId },
        { path: drafts.fr.path, report: french, runId: frRunId }
      ]);
      return { en: this.cloneFindings(english.issues), fr: this.cloneFindings(french.issues) };
    });
  }
  prepareAnalysis(_0, _1, _2) {
    return __async(this, arguments, function* ({ html: sourceHtml, path: pagePath, url: pageUrl, version: sourceVersion }, preferredModel, paired) {
      const localAnalysis = paired ? paired.localAnalysis : this.doormatService.analyze(sourceHtml);
      const report = (issues, model = preferredModel, fallback = false, failedSections = []) => this.buildReport(sourceHtml, issues, model, fallback, failedSections, paired?.counterpartHash, localAnalysis?.summaries);
      if (!localAnalysis?.summaries.length) {
        return report([]);
      }
      if (!paired)
        yield this.enrichOppositeLanguageLengths(localAnalysis, sourceHtml, pagePath, pageUrl, sourceVersion);
      const sourceDocument = this.doormatService.parseHtmlDocument(sourceHtml);
      localAnalysis.findings = this.doormatService.findDeterministicIssues(localAnalysis.summaries, sourceDocument ?? void 0, localAnalysis.language);
      const taxonomy = this.getTaxonomy();
      const payload = yield this.buildPayload(localAnalysis, pageUrl, false, sourceVersion);
      const liveMetadataPayload = sourceVersion && sourceVersion !== "live" ? yield this.buildPayload(localAnalysis, pageUrl) : payload;
      const systemPrompt = this.buildAnalysisSystemPrompt();
      const sectionAnalysis = yield this.requestModelAnalysisBySection(systemPrompt, payload, localAnalysis, taxonomy, preferredModel);
      const responseText = sectionAnalysis.responseText;
      if (!responseText) {
        const fallbackFindings = yield this.applyDestinationMetadata(this.suppressGeneratedPlaceholderContentGaps(this.mergeFindings(localAnalysis.findings, [...this.buildTransportFindings(localAnalysis, liveMetadataPayload), ...this.buildIaFindings(localAnalysis, sourceHtml, pagePath, pageUrl)]), localAnalysis.summaries), localAnalysis, liveMetadataPayload, pagePath, pageUrl);
        return report(fallbackFindings, sectionAnalysis.model, true, sectionAnalysis.failedSectionIndexes);
      }
      const destinationAssessmentFindings = this.buildDestinationAssessmentFindings(responseText, localAnalysis, payload);
      const contentGapIndexes = new Set(destinationAssessmentFindings.filter((finding) => finding.issueId === "description-missing-needed-information").map((finding) => finding.doormatIndex).filter((index) => !!index));
      const modelFindings = this.parseModelFindings(responseText, localAnalysis, taxonomy, payload, contentGapIndexes);
      const localContextFindings = [
        ...this.buildTransportFindings(localAnalysis, liveMetadataPayload),
        ...this.buildIaFindings(localAnalysis, sourceHtml, pagePath, pageUrl),
        ...this.buildLinkStyleFindings(responseText, localAnalysis),
        ...destinationAssessmentFindings
      ];
      const findings = yield this.applyDestinationMetadata(this.suppressGeneratedPlaceholderContentGaps(this.mergeFindings([...localAnalysis.findings, ...localContextFindings], modelFindings), localAnalysis.summaries), localAnalysis, liveMetadataPayload, pagePath, pageUrl);
      return report(findings, sectionAnalysis.model, false, sectionAnalysis.failedSectionIndexes);
    });
  }
  buildMessages(systemPrompt, userContent) {
    return [
      { role: "system", content: systemPrompt },
      { role: "user", content: userContent }
    ];
  }
  requestModelAnalysisBySection(systemPrompt, fullPayload, analysis, taxonomy, preferredModel) {
    return __async(this, null, function* () {
      const sectionIndexes = [...new Set(analysis.summaries.map((summary) => summary.sectionIndex))].sort((left, right) => left - right);
      const successfulTexts = [];
      const models = /* @__PURE__ */ new Set();
      const failedSectionIndexes = [];
      for (const sectionIndex of sectionIndexes) {
        const sectionSummaries = analysis.summaries.filter((summary) => summary.sectionIndex === sectionIndex);
        const sectionAnalysis = __spreadProps(__spreadValues({}, analysis), { summaries: sectionSummaries, findings: [] });
        const sectionPayload = this.buildSectionAnalysisPayload(fullPayload, sectionIndex, taxonomy);
        this.debugLog("Doormat analysis request size", {
          sectionIndex,
          repairAttempt: 0,
          systemPromptCharacters: systemPrompt.length,
          payloadCharacters: JSON.stringify(sectionPayload).length
        });
        let response = yield this.openRouter.sendMessages(this.buildMessages(systemPrompt, JSON.stringify(sectionPayload)), preferredModel, 0, "paid", `doormat analysis / ${analysis.language} / section ${sectionIndex}`);
        this.debugLog("Doormat analysis model response", {
          sectionIndex,
          repairAttempt: 0,
          model: response.model ?? preferredModel ?? "unknown",
          promptTokens: response.usage?.prompt_tokens,
          completionTokens: response.usage?.completion_tokens,
          finishReason: response.choices?.[0]?.finish_reason
        });
        let responseText = yield this.prepareSectionResponse(response.choices?.[0]?.message?.content ?? "", sectionIndex, sectionSummaries, taxonomy, response.model ?? preferredModel);
        let validation = this.validateModelResponse(responseText, sectionAnalysis, taxonomy, sectionPayload);
        for (let repairAttempt = 1; !validation.valid && repairAttempt <= 2; repairAttempt += 1) {
          console.warn("[Doormat analysis] Section response failed validation.", {
            sectionIndex,
            repairAttempt,
            errors: validation.errors,
            model: response.model
          });
          const repairRequest = {
            task: "Repair the previous topic doormat issue-analysis response for this section. Return one complete replacement JSON object only.",
            authoritative_section_index: sectionIndex,
            requirements: [
              "Include every expected doormat in this section exactly once, even when it has no issues.",
              "Include every required issue decision for every doormat.",
              "Include a non-empty reason in every issue_decisions item except description-repeats-link-text, whose structured semantic fields provide the reasoning.",
              "For description-repeats-link-text, include and repair link_meaning, description_meaning, description_added_information, and adds_distinct_information so they agree with the decision and issues array.",
              "Use only issue category IDs from the supplied taxonomy.",
              "Use the authoritative section index for every section issue.",
              "When a destination context contains intro elements, include the best representative intro element in important_element_ids.",
              "Do not return commentary or a partial patch."
            ],
            validation_errors: validation.errors,
            original_input: sectionPayload,
            previous_response: responseText.slice(0, 6e4)
          };
          this.debugLog("Doormat analysis request size", {
            sectionIndex,
            repairAttempt,
            systemPromptCharacters: systemPrompt.length,
            payloadCharacters: JSON.stringify(repairRequest).length
          });
          response = yield this.openRouter.sendMessages(this.buildMessages(systemPrompt, JSON.stringify(repairRequest)), preferredModel, 0, "paid", `doormat analysis repair / ${analysis.language} / section ${sectionIndex}`);
          this.debugLog("Doormat analysis model response", {
            sectionIndex,
            repairAttempt,
            model: response.model ?? preferredModel ?? "unknown",
            promptTokens: response.usage?.prompt_tokens,
            completionTokens: response.usage?.completion_tokens,
            finishReason: response.choices?.[0]?.finish_reason
          });
          responseText = yield this.prepareSectionResponse(response.choices?.[0]?.message?.content ?? "", sectionIndex, sectionSummaries, taxonomy, response.model ?? preferredModel);
          validation = this.validateModelResponse(responseText, sectionAnalysis, taxonomy, sectionPayload);
        }
        if (!validation.valid) {
          console.error("[Doormat analysis] Section response remained invalid after repair attempts.", {
            sectionIndex,
            errors: validation.errors,
            model: response.model
          });
          failedSectionIndexes.push(sectionIndex);
          continue;
        }
        successfulTexts.push(responseText);
        if (response.model ?? preferredModel)
          models.add(response.model ?? preferredModel);
      }
      return {
        responseText: this.mergeSectionResponses(successfulTexts),
        model: models.size === 1 ? [...models][0] : models.size > 1 ? "multiple models" : preferredModel,
        failedSectionIndexes
      };
    });
  }
  buildSectionAnalysisPayload(fullPayload, sectionIndex, taxonomy) {
    const sectionDoormats = this.asArray(fullPayload["doormats"]).filter((rawDoormat) => {
      const doormat = this.asRecord(rawDoormat);
      return this.toPositiveInteger(doormat?.["sectionIndex"]) === sectionIndex;
    });
    return {
      doormats: sectionDoormats,
      response_format: this.buildIssueResponseFormat(taxonomy)
    };
  }
  prepareSectionResponse(responseText, sectionIndex, summaries, taxonomy, preferredModel) {
    return __async(this, null, function* () {
      let prepared = this.sanitizeLocallyOwnedIssues(responseText);
      prepared = this.normalizeSectionIssueIndexes(prepared, sectionIndex);
      prepared = yield this.repairIncompleteIssueFields(prepared, summaries, taxonomy, preferredModel);
      return this.normalizeContentGapDerivedFields(prepared);
    });
  }
  debugLog(message, details) {
    if (!environment.production)
      console.debug(message, details);
  }
  normalizeContentGapDerivedFields(responseText) {
    const root = this.asRecord(this.parseJson(responseText));
    if (!root || !Array.isArray(root["doormats"]))
      return responseText;
    let changed = false;
    for (const rawDoormat of root["doormats"]) {
      const doormat = this.asRecord(rawDoormat);
      const assessment = this.asRecord(doormat?.["destination_content_assessment"]);
      if (!assessment || !Array.isArray(assessment["important_element_ids"]) || !Array.isArray(assessment["covered_element_ids"]) || !Array.isArray(assessment["gap_relevance_checks"]))
        continue;
      const importantIds = this.asArray(assessment["important_element_ids"]).map((value) => this.cleanString(value)).filter((id, index, ids) => !!id && ids.indexOf(id) === index);
      const coveredIds = new Set(this.asArray(assessment["covered_element_ids"]).map((value) => this.cleanString(value)).filter(Boolean));
      const checksByElementId = new Map(this.asArray(assessment["gap_relevance_checks"]).map((value) => this.asRecord(value)).filter((value) => value !== null).map((check) => [this.cleanString(check["element_id"]), check]).filter(([id]) => !!id));
      const derivedMissingIds = importantIds.filter((id) => !coveredIds.has(id) && this.passesContentGapRelevanceCheck(checksByElementId.get(id)));
      const suppliedMissingIds = this.asArray(assessment["missing_important_element_ids"]).map((value) => this.cleanString(value)).filter(Boolean);
      if (derivedMissingIds.length === suppliedMissingIds.length && derivedMissingIds.every((id, index) => id === suppliedMissingIds[index]))
        continue;
      assessment["missing_important_element_ids"] = derivedMissingIds;
      changed = true;
    }
    return changed ? JSON.stringify(root) : responseText;
  }
  normalizeSectionIssueIndexes(responseText, sectionIndex) {
    const root = this.asRecord(this.parseJson(responseText));
    if (!root || !Array.isArray(root["section_issues"]))
      return responseText;
    let changed = false;
    for (const rawIssue of root["section_issues"]) {
      const issue = this.asRecord(rawIssue);
      if (!issue)
        continue;
      const parsedIndex = this.toPositiveInteger(issue["section_index"]);
      if (parsedIndex) {
        if (issue["section_index"] !== parsedIndex) {
          issue["section_index"] = parsedIndex;
          changed = true;
        }
      } else if (issue["section_index"] === null || issue["section_index"] === void 0 || !this.cleanString(issue["section_index"])) {
        issue["section_index"] = sectionIndex;
        changed = true;
      }
    }
    return changed ? JSON.stringify(root) : responseText;
  }
  mergeSectionResponses(responseTexts) {
    const sectionIssues = [];
    const doormats = [];
    for (const responseText of responseTexts) {
      const root = this.asRecord(this.parseJson(responseText));
      if (!root)
        continue;
      sectionIssues.push(...this.asArray(root["section_issues"]));
      doormats.push(...this.asArray(root["doormats"]));
    }
    return sectionIssues.length || doormats.length ? JSON.stringify({ section_issues: sectionIssues, doormats }) : "";
  }
  getRetainedAnalysis(sourceHtml, pagePath) {
    const report = this.projectState.getDoormatIssuesReport(pagePath);
    if (!report)
      return null;
    const sourceHash = sourceHtml ? hashString(sourceHtml) : void 0;
    const pairedPath = this.counterpartPath(pagePath);
    const ownEdit = this.projectCache.getPageEdit(pagePath);
    const oppositeEdit = pairedPath ? this.projectCache.getPageEdit(pairedPath) : void 0;
    const oppositeHtml = oppositeEdit?.modifiedHtml.html;
    const oppositeHash = oppositeHtml ? hashString(oppositeHtml) : void 0;
    const pairedReport = oppositeHash && pairedPath ? this.projectState.getDoormatIssuesReport(pairedPath) : null;
    const isCurrent = !!sourceHash && report.analyzedHtmlHash === sourceHash && report.analyzedCounterpartHtmlHash === oppositeHash && (!oppositeHash || pairedReport?.analyzedHtmlHash === oppositeHash && pairedReport.analyzedCounterpartHtmlHash === sourceHash);
    const ownReview = !!sourceHtml && ownEdit?.modifiedHtml.html === sourceHtml && ownEdit.doormatReviewSourceHash === report.analyzedHtmlHash;
    const oppositeReview = !!report.analyzedCounterpartHtmlHash && oppositeEdit?.doormatReviewSourceHash === report.analyzedCounterpartHtmlHash;
    return __spreadProps(__spreadValues({}, report), {
      issues: this.cloneFindings(report.issues),
      isCurrent,
      reviewPending: !isCurrent && (ownReview || oppositeReview)
    });
  }
  counterpartPath(path) {
    const language = getUrlLang(path);
    const paths = this.projectState.getBothPaths(path);
    const opposite = language && paths?.[language === "en" ? "fr" : "en"];
    return opposite && opposite !== path ? opposite : "";
  }
  getSelectedIssues(sourceHtml, pagePath) {
    const report = this.getRetainedAnalysis(sourceHtml, pagePath);
    if (!report?.isCurrent)
      return [];
    return this.cloneFindings(report.issues.filter((issue) => issue.include && issue.severity !== "OK"));
  }
  getIssuesForSavedRewrite(html, report, baseUrl) {
    if (report.analyzedHtmlHash === hashString(html))
      return this.cloneFindings(report.issues);
    const saved = report.analyzedDoormats ?? [];
    const current = this.doormatService.analyze(html)?.summaries ?? [];
    const byIndex = new Map(saved.map((item) => [item.index, item]));
    const identity = (href) => this.resolveDestinationUrl(href, baseUrl);
    const remap = /* @__PURE__ */ new Map();
    for (const item of saved) {
      const key = identity(item.href);
      if (!key || saved.filter((candidate) => identity(candidate.href) === key).length !== 1)
        continue;
      const matches = current.filter((candidate) => identity(candidate.href) === key);
      if (matches.length === 1)
        remap.set(item.index, matches[0]);
    }
    const issues = [];
    for (const issue of this.cloneFindings(report.issues)) {
      if ((!issue.include || issue.severity === "OK") && issue.issueId !== "broken-link")
        continue;
      const savedSection = saved.filter((item) => item.sectionIndex === issue.sectionIndex);
      const indexes = issue.rowType === "section" ? savedSection.map((item) => item.index) : [.../* @__PURE__ */ new Set([...issue.doormatIndex == null ? [] : [issue.doormatIndex], ...issue.affectedDoormatIndexes])];
      const mapped = indexes.map((index) => remap.get(index));
      const first = mapped[0];
      const safe = first && mapped.every((item) => item?.sectionIndex === first.sectionIndex) && (issue.rowType !== "section" || current.filter((item) => item.sectionIndex === first.sectionIndex).length === mapped.length) && (issue.doormatIndex == null || remap.has(issue.doormatIndex)) && issue.affectedDoormatIndexes.every((index) => remap.has(index));
      if (!safe || !first) {
        if (issue.include && issue.severity !== "OK")
          return null;
        continue;
      }
      const primary = issue.doormatIndex == null ? void 0 : remap.get(issue.doormatIndex);
      issues.push(__spreadProps(__spreadValues({}, issue), {
        doormatIndex: primary?.index,
        sectionItemIndex: primary?.sectionItemIndex,
        sectionIndex: first.sectionIndex,
        sectionTitle: first.sectionTitle,
        affectedDoormatIndexes: issue.affectedDoormatIndexes.map((index) => remap.get(index).index),
        evidenceItems: issue.evidenceItems?.flatMap((evidence) => {
          const old = savedSection.find((item) => item.sectionItemIndex === evidence.doormatIndex) ?? byIndex.get(evidence.doormatIndex);
          const replacement = old && remap.get(old.index);
          return replacement ? [__spreadProps(__spreadValues({}, evidence), { doormatIndex: replacement.sectionItemIndex })] : [];
        })
      }));
    }
    return issues;
  }
  buildRewriteContext(sourceHtml, pageUrl, sourceVersion) {
    return __async(this, null, function* () {
      const analysis = this.doormatService.analyze(sourceHtml);
      if (!analysis?.summaries.length)
        return null;
      const payload = yield this.buildPayload(analysis, pageUrl, true, sourceVersion);
      const doormats = Array.isArray(payload["doormats"]) ? payload["doormats"].filter((item) => !!item && typeof item === "object" && !Array.isArray(item)) : [];
      return {
        language: analysis.language,
        summaries: analysis.summaries,
        doormats
      };
    });
  }
  buildPromptPreview(sourceHtml, pageUrl) {
    return __async(this, null, function* () {
      const analysis = this.doormatService.analyze(sourceHtml);
      if (!analysis?.summaries.length)
        return null;
      yield this.enrichOppositeLanguageLengths(analysis, sourceHtml, pageUrl ? generatePath(pageUrl) : "", pageUrl);
      const taxonomy = this.getTaxonomy();
      const payload = yield this.buildPayload(analysis, pageUrl);
      const sectionIndexes = [...new Set(analysis.summaries.map((summary) => summary.sectionIndex))].sort((left, right) => left - right);
      return {
        systemPrompt: this.buildAnalysisSystemPrompt(),
        sections: sectionIndexes.map((sectionIndex) => {
          const summaries = analysis.summaries.filter((summary) => summary.sectionIndex === sectionIndex);
          return {
            sectionIndex,
            sectionTitle: summaries[0]?.sectionTitle ?? "",
            doormatCount: summaries.length,
            payload: this.buildSectionAnalysisPayload(payload, sectionIndex, taxonomy)
          };
        })
      };
    });
  }
  buildSystemPromptPreview() {
    return __async(this, null, function* () {
      return this.buildAnalysisSystemPrompt();
    });
  }
  buildDestinationRewriteContext(href, pageUrl, sourceVersion) {
    return __async(this, null, function* () {
      const context = yield this.getDestinationContext(href, pageUrl, sourceVersion);
      return context ? __spreadValues({}, context) : null;
    });
  }
  getFrenchTranslationStatus(pagePath) {
    return this.frenchTranslationStates()[pagePath]?.status ?? "idle";
  }
  hasPairedPage(pagePath) {
    return !!this.counterpartPath(pagePath);
  }
  clearAnalysis(pagePath) {
    return __async(this, null, function* () {
      const counterpart = this.counterpartPath(pagePath);
      const paths = counterpart ? [pagePath, counterpart] : [pagePath];
      for (const path of paths)
        this.beginAnalysisRun(path);
      if (!this.projectState.clearIssueReports(paths, "doormats"))
        return;
      if (!(yield this.projectState.saveProject()))
        throw new Error(this.translate.instant("problems.doormats.clearError"));
    });
  }
  updateIssues(pagePath, issues) {
    return __async(this, null, function* () {
      const report = this.projectState.getDoormatIssuesReport(pagePath);
      if (!report)
        throw new Error(this.translate.instant("problems.doormats.saveError"));
      const runId = this.translationRunIds.get(pagePath);
      const incomingByTranslationId = new Map(issues.filter((issue) => issue.translationId).map((issue) => [issue.translationId, issue]));
      const incomingByIdentity = new Map(issues.map((issue) => [this.findingIdentity(issue), issue]));
      const updatedIssues = report.issues.map((issue) => {
        const incoming = (issue.translationId ? incomingByTranslationId.get(issue.translationId) : void 0) ?? incomingByIdentity.get(this.findingIdentity(issue));
        return incoming ? __spreadProps(__spreadValues({}, issue), { include: issue.severity === "OK" ? false : incoming.include }) : issue;
      });
      if (!this.projectState.setDoormatIssuesReport(pagePath, __spreadProps(__spreadValues({}, report), { issues: this.cloneFindings(updatedIssues) }))) {
        throw new Error(this.translate.instant("problems.doormats.saveError"));
      }
      try {
        yield this.persistProject();
      } catch (error) {
        if (this.translationRunIds.get(pagePath) === runId && this.projectState.getDoormatIssuesReport(pagePath)?.analyzedAt === report.analyzedAt) {
          this.projectState.setDoormatIssuesReport(pagePath, report);
        }
        throw error;
      }
    });
  }
  hasCompleteFrenchTranslation(report) {
    const translatedIssues = report.issues.filter((issue) => issue.source !== "deterministic");
    if (!translatedIssues.length)
      return true;
    const translations = new Map((report.translations?.fr?.issues ?? []).map((translation) => [translation.translationId, translation]));
    return translatedIssues.every((issue) => {
      if (!issue.translationId)
        return false;
      const translation = translations.get(issue.translationId);
      return !!translation?.issue.trim() && !!translation.evidence.trim() && !!translation.recommendation.trim();
    });
  }
  getIssuesForDisplay(report, language) {
    const issues = this.cloneFindings(report.issues);
    if (!(language ?? "en").toLowerCase().startsWith("fr"))
      return issues;
    const translations = new Map((report.translations?.fr?.issues ?? []).map((translation) => [translation.translationId, translation]));
    return issues.map((issue) => {
      if (issue.source === "deterministic" || !issue.translationId)
        return issue;
      const translation = translations.get(issue.translationId);
      return translation ? __spreadProps(__spreadValues({}, issue), { issue: translation.issue, evidence: translation.evidence, recommendation: translation.recommendation }) : issue;
    });
  }
  getTaxonomy() {
    const pipeline = ProblemPrompts[ProblemsPromptKey.DoormatIssues].pipeline;
    return __spreadProps(__spreadValues({}, pipeline.modelContract), {
      issue_categories: pipeline.modelIssueCategories
    });
  }
  buildCompactModelIssueContract() {
    const pipeline = ProblemPrompts[ProblemsPromptKey.DoormatIssues].pipeline;
    const contract = {
      instruction: pipeline.contractInstruction
    };
    for (const key of Object.keys(pipeline.modelContract)) {
      contract[key] = pipeline.modelContract[key];
    }
    contract["allowed_issue_categories"] = pipeline.modelIssueCategories.map((category) => Object.fromEntries(pipeline.compactCategoryKeys.filter((key) => category[key] !== void 0).map((key) => [key, category[key]])));
    return `${pipeline.contractHeading}
${JSON.stringify(contract)}`;
  }
  buildAnalysisSystemPrompt() {
    const prompt = ProblemPrompts[ProblemsPromptKey.DoormatIssues];
    const pipeline = prompt.pipeline;
    return [
      getPromptTaskText(prompt.task),
      this.buildCompactModelIssueContract(),
      pipeline.outputSchemaHeading,
      prompt.jsonSchema ?? "{}",
      pipeline.issueOwnershipHeading,
      pipeline.issueOwnershipInstruction.replace("{{issueIds}}", [...LOCALLY_DERIVED_ISSUE_IDS].join(", ")),
      pipeline.reportLanguageHeading,
      pipeline.reportLanguageInstruction,
      pipeline.jsonOnlyInstructions.join("\n")
    ].join("\n\n");
  }
  buildIssueResponseFormat(taxonomy) {
    return {
      output: "json_object_only",
      no_markdown: true,
      no_code_fences: true,
      root_required_keys: ["section_issues", "doormats"],
      section_issues: "array of section-level issue objects, or []",
      doormats: "array with exactly one object for each input doormat index, in input order",
      required_doormat_fields: [
        "doormat_index",
        "link_text",
        "href",
        "description",
        "detected_link_text_style",
        "description_rewrite_guidance",
        "destination_link_relationship",
        "destination_link_relationship_basis",
        "destination_link_relationship_reason",
        "destination_content_assessment",
        "issue_decisions",
        "issues"
      ],
      empty_issue_arrays: "Use [] for section_issues and doormat issues when no model-owned issues apply.",
      required_issue_decision_ids: this.getRequiredDecisionIds(taxonomy),
      description_repetition_decision: "For description-repeats-link-text on a non-empty description, require link_meaning, description_meaning, description_added_information, and adds_distinct_information. False requires an empty added-information array and decision applies; true requires concrete added information and decision does_not_apply. Empty descriptions use not_applicable.",
      destination_content_assessment: "When intro elements are supplied, important_element_ids must include the best representative intro candidate. For every important element that is not covered, return exactly one gap_relevance_checks item. missing_important_element_ids must contain exactly the element IDs whose check passes every required content-gap gate."
    };
  }
  buildPayload(analysis, pageUrl, includeRichDestinationContext = false, sourceVersion) {
    return __async(this, null, function* () {
      const doormats = yield Promise.all(analysis.summaries.map((summary) => __async(this, null, function* () {
        let destinationContext = {
          status: "failed",
          pageType: "content",
          pageTitle: "",
          pageHeading: "",
          introParagraphs: [],
          sectionHeadings: [],
          navigationItems: [],
          labelEvidence: [],
          mainHtml: "",
          mainHtmlTruncated: false,
          elements: []
        };
        destinationContext = (yield this.getDestinationContext(summary.href, pageUrl, sourceVersion)) ?? destinationContext;
        const analysisLinkText = this.removeDoormatLabels(summary.linkText, summary.labels);
        const analysisDescription = this.removeDoormatLabels(summary.description, summary.labels);
        return __spreadProps(__spreadValues(__spreadProps(__spreadValues({
          doormatIndex: summary.index,
          sectionIndex: summary.sectionIndex,
          sectionTitle: summary.sectionTitle,
          sectionItemIndex: summary.sectionItemIndex,
          sectionDoormatCount: summary.sectionDoormatCount,
          linkText: summary.linkText
        }, analysisLinkText !== summary.linkText ? { analysisLinkText } : {}), {
          href: summary.href,
          labels: summary.labels,
          description: summary.description
        }), analysisDescription !== summary.description ? { analysisDescription } : {}), {
          linkTextCharacterCount: summary.linkTextCharacterCount,
          descriptionCharacterCount: summary.descriptionCharacterCount,
          headingLevel: summary.headingLevel,
          itemLinkCount: summary.itemLinkCount,
          fieldflowLinkCount: summary.fieldflowLinkCount,
          fieldflowPrompt: summary.fieldflowPrompt,
          nonFieldflowLinkCount: Math.max(summary.itemLinkCount - summary.fieldflowLinkCount, 0),
          headingLinkCount: summary.headingLinkCount,
          descriptionLinkCount: summary.descriptionLinkCount,
          hasSplitHeadingLink: summary.hasSplitHeadingLink,
          hasFieldflow: summary.hasFieldflow,
          hasDescriptionLink: summary.hasDescriptionLink,
          hasDescriptionIconOrImage: summary.hasDescriptionIconOrImage,
          hasDescriptionSpecialFormatting: summary.hasDescriptionSpecialFormatting,
          destinationPageTitle: destinationContext.pageTitle,
          destinationPageHeading: destinationContext.pageHeading,
          destinationContext: includeRichDestinationContext ? destinationContext : this.toIssueDestinationContext(destinationContext, summary)
        });
      })));
      return {
        task: "Analyze topic doormat issues only. Do not rewrite the doormats.",
        pageLanguage: analysis.language,
        descriptionStylePrimaryIssueEnabled: false,
        sections: Array.from(new Set(analysis.summaries.map((summary) => summary.sectionIndex))).map((sectionIndex) => {
          const section = analysis.summaries.filter((summary) => summary.sectionIndex === sectionIndex);
          return {
            sectionIndex,
            sectionTitle: section[0]?.sectionTitle ?? "",
            doormatIndexes: section.map((summary) => summary.index),
            doormatCount: section.length
          };
        }),
        doormats
      };
    });
  }
  getDestinationContext(href, pageUrl, sourceVersion) {
    return __async(this, null, function* () {
      const resolvedUrl = this.resolveDestinationUrl(href, pageUrl);
      if (!resolvedUrl)
        return null;
      const projectPath = this.getProjectDestinationPath(resolvedUrl);
      if (sourceVersion && sourceVersion !== "live" && projectPath) {
        const project = this.projectState.getProject();
        const versionUrl = generateUrl(projectPath, sourceVersion, project.github.owner, project.github.repo);
        const cachedVersionContext = this.getCachedDestinationContext(versionUrl);
        if (cachedVersionContext)
          return cachedVersionContext;
        if (sourceVersion === "protoGH" || sourceVersion === "baseGH") {
          const versionContext = yield this.getFetchedDestinationContext(versionUrl);
          if (versionContext.status !== "failed" && (!versionContext.httpStatus || versionContext.httpStatus < 400))
            return versionContext;
        }
      }
      const livePath = projectPath || this.getLiveDestinationPath(resolvedUrl);
      const liveUrl = livePath ? generateUrl(livePath, "live") : resolvedUrl;
      return this.getCachedDestinationContext(liveUrl) ?? this.getFetchedDestinationContext(liveUrl);
    });
  }
  getLiveDestinationPath(url) {
    try {
      const parsedUrl = new URL(url);
      const hostname = parsedUrl.hostname.toLowerCase();
      const isVersionHost = hostname === "canada-preview.adobecqms.net" || hostname === "cra-ut.isvcs.net" || hostname === "cra-test-arc.canada.ca" || hostname === "test.canada.ca" || hostname.endsWith(".github.io");
      if (!isVersionHost)
        return "";
      const rawPath = parsedUrl.pathname.replace(/^\/+/, "");
      const candidates = /* @__PURE__ */ new Set([rawPath]);
      const repo = this.projectState.getProject().github.repo?.trim();
      if (repo) {
        for (const prefix of [`${repo}/`, `${repo}-baseline/`, `test/aida/${repo}/`, `test/aida/${repo}-baseline/`]) {
          if (rawPath.startsWith(prefix))
            candidates.add(rawPath.slice(prefix.length));
        }
      }
      return [...candidates].find((path) => /^(?:en|fr)\//.test(path)) ?? "";
    } catch (e) {
      return "";
    }
  }
  getProjectDestinationPath(url) {
    try {
      const parsedUrl = new URL(url);
      const hostname = parsedUrl.hostname.toLowerCase();
      const isKnownPageHost = hostname === "www.canada.ca" || hostname === "canada.ca" || hostname === "canada-preview.adobecqms.net" || hostname === "cra-ut.isvcs.net" || hostname === "cra-test-arc.canada.ca" || hostname === "test.canada.ca" || hostname.endsWith(".github.io");
      if (!isKnownPageHost)
        return "";
      const project = this.projectState.getProject();
      const rawPath = parsedUrl.pathname.replace(/^\/+/, "");
      const candidates = /* @__PURE__ */ new Set([generatePath(url), rawPath]);
      const repo = project.github.repo?.trim();
      if (repo) {
        for (const prefix of [`${repo}/`, `${repo}-baseline/`, `test/aida/${repo}/`, `test/aida/${repo}-baseline/`]) {
          if (rawPath.startsWith(prefix))
            candidates.add(rawPath.slice(prefix.length));
        }
      }
      for (const path of candidates) {
        if (path && this.projectState.getBothPaths(path))
          return path;
      }
      return "";
    } catch (e) {
      return "";
    }
  }
  getCachedDestinationContext(url) {
    const cached = this.projectCache.getCachedHtml(url);
    if (!cached?.html)
      return null;
    const doc = this.doormatService.parseHtmlDocument(cached.html);
    return doc ? this.buildDestinationContext(doc, url, url, 200) : null;
  }
  getFetchedDestinationContext(url) {
    let contextPromise = this.destinationContextCache.get(url);
    if (!contextPromise) {
      contextPromise = this.fetchDestinationContext(url);
      this.destinationContextCache.set(url, contextPromise);
    }
    return contextPromise;
  }
  fetchDestinationContext(url) {
    return __async(this, null, function* () {
      try {
        const hostname = new URL(url).hostname.toLowerCase();
        const isLegacyRedirect = hostname === "cra-arc.gc.ca" || hostname === "www.cra-arc.gc.ca";
        let response;
        if (isLegacyRedirect) {
          try {
            response = yield this.fetchService.fetchLegacyRedirectContentAndStatus(url, 1, "none");
          } catch (error) {
            const secureUrl = new URL(url);
            if (secureUrl.protocol !== "http:")
              throw error;
            secureUrl.protocol = "https:";
            response = yield this.fetchService.fetchLegacyRedirectContentAndStatus(secureUrl.toString(), 1, "none");
          }
        } else {
          response = yield this.fetchService.fetchContentAndStatus(url, "both", 1, "none", true);
        }
        return this.buildDestinationContext(response.doc, url, response.finalUrl, response.status);
      } catch (e) {
        return {
          status: "failed",
          requestedUrl: url,
          pageType: "content",
          pageTitle: "",
          pageHeading: "",
          introParagraphs: [],
          sectionHeadings: [],
          navigationItems: [],
          labelEvidence: [],
          mainHtml: "",
          mainHtmlTruncated: false,
          elements: []
        };
      }
    });
  }
  buildDestinationContext(doc, requestedUrl, finalUrl, httpStatus) {
    const main = doc.querySelector("main");
    const pageTitle = this.cleanText(doc.querySelector("title")?.textContent).replace(/\s*-\s*Canada\.ca\s*$/i, "");
    const pageHeading = this.cleanText((main ?? doc).querySelector("h1")?.textContent);
    const breadcrumbParentLink = Array.from(doc.querySelectorAll(".breadcrumb a[href]")).at(-1);
    const breadcrumbParentUrl = breadcrumbParentLink ? this.resolveDestinationUrl(breadcrumbParentLink.getAttribute("href") ?? "", finalUrl) ?? void 0 : void 0;
    const destinationLanguage = finalUrl.includes("/fr/") ? "fr" : finalUrl.includes("/en/") ? "en" : null;
    const oppositeLanguage = destinationLanguage === "fr" ? "en" : destinationLanguage === "en" ? "fr" : null;
    const alternateLanguageLink = oppositeLanguage ? doc.querySelector(`link[rel="alternate"][hreflang|="${oppositeLanguage}"][href]`) ?? doc.querySelector(`#wb-lng a[lang|="${oppositeLanguage}"][href]`) : null;
    const alternateLanguageUrl = alternateLanguageLink ? this.resolveDestinationUrl(alternateLanguageLink.getAttribute("href") ?? "", finalUrl) ?? void 0 : void 0;
    const destinationDoormats = this.doormatService.extractSummaries(doc);
    const navigationItems = destinationDoormats.length ? destinationDoormats.map((summary) => ({
      linkText: summary.linkText,
      description: summary.description,
      sectionTitle: summary.sectionTitle,
      source: "topic-doormat"
    })) : this.extractSubwayNavigationItems(doc);
    const pageType = destinationDoormats.length ? "topic" : navigationItems.length ? "subway" : "content";
    const sectionHeadingElements = main ? Array.from(main.querySelectorAll("h2")) : [];
    const heading = (main ?? doc).querySelector("h1");
    const introParagraphs = extractIntroductionParagraphs(doc).map((paragraph) => this.cleanText(paragraph.textContent)).filter(Boolean);
    const sectionHeadings = sectionHeadingElements.map((sectionHeading) => this.cleanText(sectionHeading.textContent)).filter(Boolean);
    const labelEvidence = this.extractDestinationLabelEvidence(doc, main, heading, introParagraphs);
    const mainHtml = this.extractDestinationMainHtml(main);
    const elements = this.buildDestinationContextElements(navigationItems, introParagraphs, sectionHeadings);
    return {
      status: navigationItems.length || introParagraphs.length || sectionHeadings.length ? "available" : "insufficient",
      requestedUrl,
      finalUrl,
      httpStatus,
      breadcrumbParentUrl,
      alternateLanguageUrl,
      pageType,
      pageTitle,
      pageHeading,
      introParagraphs,
      sectionHeadings,
      navigationItems,
      labelEvidence,
      mainHtml: mainHtml.html,
      mainHtmlTruncated: mainHtml.truncated,
      elements
    };
  }
  toIssueDestinationContext(context, summary) {
    return {
      status: context.status,
      requestedUrl: context.requestedUrl,
      finalUrl: context.finalUrl,
      httpStatus: context.httpStatus,
      breadcrumbParentUrl: context.breadcrumbParentUrl,
      pageType: context.pageType,
      pageTitle: context.pageTitle,
      pageHeading: context.pageHeading,
      labelEvidence: summary.labels.length ? context.labelEvidence : [],
      elements: context.elements
    };
  }
  extractSubwayNavigationItems(doc) {
    const items = [];
    for (const nav of Array.from(doc.querySelectorAll("nav.gc-subway"))) {
      for (const term of Array.from(nav.querySelectorAll("dl dt"))) {
        const link = term.querySelector("a[href]");
        if (!link)
          continue;
        let descriptionElement = term.nextElementSibling;
        while (descriptionElement && descriptionElement.tagName !== "DD") {
          if (descriptionElement.tagName === "DT") {
            descriptionElement = null;
            break;
          }
          descriptionElement = descriptionElement.nextElementSibling;
        }
        const description = this.cleanText(descriptionElement?.textContent);
        if (!description)
          continue;
        items.push({
          linkText: this.cleanText(link.textContent),
          description,
          source: "subway-doormat"
        });
      }
    }
    return items;
  }
  buildDestinationContextElements(navigationItems, introParagraphs, sectionHeadings) {
    const introElements = introParagraphs.slice(0, DESTINATION_INTRO_ELEMENT_LIMIT).map((text, index) => ({
      id: `intro-${index + 1}`,
      type: "intro",
      text
    }));
    const navigationElements = navigationItems.map((item, index) => ({
      id: `doormat-${index + 1}`,
      type: "doormat",
      text: this.cleanText(`${item.linkText}: ${item.description}`),
      source: item.source
    }));
    const sectionElements = sectionHeadings.map((text, index) => ({
      id: `h2-${index + 1}`,
      type: "h2",
      text
    }));
    const elements = navigationElements.length ? [...introElements, ...navigationElements.slice(0, DESTINATION_CONTEXT_ELEMENT_LIMIT - introElements.length)] : [...introElements, ...sectionElements];
    return elements.filter((element) => !!element.text).slice(0, DESTINATION_CONTEXT_ELEMENT_LIMIT).map((element) => __spreadProps(__spreadValues({}, element), { text: element.text.slice(0, DESTINATION_CONTEXT_TEXT_LIMIT) }));
  }
  extractDestinationLabelEvidence(doc, main, heading, introParagraphs) {
    const evidence = /* @__PURE__ */ new Set();
    const addEvidence = (value) => {
      const text = this.cleanText(value);
      if (!text)
        return;
      const hasStatus = /\b(?:new|updated|modified|changed|launched|added|closed|archived|inactive|expired|ended|replaced|no longer available|not available)\b/i.test(text);
      const hasDate = /\b(?:20\d{2}(?:[-/]\d{1,2}){0,2}|(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2},?\s+20\d{2}|(?:jan|feb|mar|apr|jun|jul|aug|sept?|oct|nov|dec)\.?\s+\d{1,2},?\s+20\d{2})\b/i.test(text);
      if (hasStatus || hasDate)
        evidence.add(text.slice(0, 240));
    };
    [doc.querySelector("title")?.textContent, heading?.textContent, ...introParagraphs].forEach(addEvidence);
    const root = main ?? doc.body;
    Array.from(root.querySelectorAll('.alert, [class*="alert"], .label, .badge, [class*="label"], [class*="badge"], time, [datetime]')).forEach((element) => addEvidence(element.getAttribute("datetime") || element.textContent));
    Array.from(doc.querySelectorAll('meta[name="dcterms.modified"], meta[name="dcterms.issued"], meta[property="dcterms:modified"], meta[property="article:modified_time"]')).forEach((meta) => addEvidence(meta.content));
    return Array.from(evidence).slice(0, 8);
  }
  extractDestinationMainHtml(main) {
    if (!main)
      return { html: "", truncated: false };
    const clone = main.cloneNode(true);
    clone.querySelectorAll([
      "script",
      "style",
      "noscript",
      "svg",
      "canvas",
      "iframe",
      "form",
      "nav",
      "aside",
      "[hidden]",
      '[aria-hidden="true"]',
      ".pagedetails",
      ".wb-share",
      ".wb-disable",
      ".gc-most-requested",
      ".gc-srvinfo",
      ".gc-followus",
      ".gc-contributors",
      ".gc-contextual",
      ".reportaproblem",
      '[class*="pagedetails"]',
      '[class*="feedback"]',
      '[class*="social"]'
    ].join(", ")).forEach((element) => element.remove());
    const html = clone.innerHTML.replace(/\s+/g, " ").trim();
    return html.length <= DESTINATION_MAIN_HTML_CHARACTER_LIMIT ? { html, truncated: false } : { html: html.slice(0, DESTINATION_MAIN_HTML_CHARACTER_LIMIT), truncated: true };
  }
  measurePairedDrafts(drafts, enAnalysis, frAnalysis) {
    return __async(this, null, function* () {
      if (!enAnalysis?.summaries.length || !frAnalysis?.summaries.length)
        return;
      const identify = (draft, analysis, oppositeLanguage) => __async(this, null, function* () {
        const baseUrl = draft.url ?? generateUrl(draft.path, "live");
        const plan = this.projectState.getTopicPagePlan(draft.path);
        const plannedItems = plan?.sections.flatMap((section) => section.items) ?? [];
        const byDestination = new Map(plannedItems.flatMap((item) => [item.url, item.finalUrl].filter(Boolean).map((url) => [this.destinationIdentity(url, baseUrl), item])));
        return Promise.all(analysis.summaries.map((summary) => __async(this, null, function* () {
          const url = this.resolveDestinationUrl(summary.href, baseUrl);
          const identity = this.destinationIdentity(url ?? void 0);
          const planned = byDestination.get(identity);
          const context = !planned?.alternateLanguageUrl && url ? yield this.getDestinationContext(url, baseUrl, draft.version) : null;
          const oppositePath = url ? this.projectState.getBothPaths(generatePath(url))?.[oppositeLanguage] : void 0;
          const projectAlternate = oppositePath ? generateUrl(oppositePath, "live") : void 0;
          return {
            summary,
            aliases: new Set([identity, this.destinationIdentity(planned?.url, baseUrl), this.destinationIdentity(planned?.finalUrl, baseUrl), this.destinationIdentity(context?.finalUrl)].filter(Boolean)),
            alternate: this.destinationIdentity(planned?.alternateLanguageUrl || context?.alternateLanguageUrl || projectAlternate, baseUrl)
          };
        })));
      });
      const [en, fr] = yield Promise.all([identify(drafts.en, enAnalysis, "fr"), identify(drafts.fr, frAnalysis, "en")]);
      const matches = (english, french) => french.aliases.has(english.alternate) || english.aliases.has(french.alternate);
      for (const english of en) {
        const candidates = fr.filter((french2) => matches(english, french2));
        if (candidates.length !== 1 || en.filter((item) => matches(item, candidates[0])).length !== 1)
          continue;
        const french = candidates[0].summary;
        const source = english.summary;
        source.oppositeLanguage = "fr";
        french.oppositeLanguage = "en";
        source.oppositeLanguageLinkTextCharacterCount = french.linkTextCharacterCount;
        french.oppositeLanguageLinkTextCharacterCount = source.linkTextCharacterCount;
        source.oppositeLanguageDescriptionCharacterCount = french.hasGeneratedDescriptionPlaceholder ? void 0 : french.descriptionCharacterCount;
        french.oppositeLanguageDescriptionCharacterCount = source.hasGeneratedDescriptionPlaceholder ? void 0 : source.descriptionCharacterCount;
      }
    });
  }
  enrichOppositeLanguageLengths(analysis, sourceHtml, pagePath, pageUrl, sourceVersion) {
    return __async(this, null, function* () {
      const sourceDocument = this.doormatService.parseHtmlDocument(sourceHtml);
      const oppositeLanguage = analysis.language === "fr" ? "en" : "fr";
      const metadataAlternate = sourceDocument?.querySelector(`link[rel="alternate"][hreflang^="${oppositeLanguage}"]`)?.getAttribute("href") ?? "";
      const pairedPath = this.projectState.getBothPaths(pagePath)?.[oppositeLanguage] ?? "";
      const languageSwapUrl = pageUrl?.includes("/en/") ? pageUrl.replace("/en/", "/fr/") : pageUrl?.includes("/fr/") ? pageUrl.replace("/fr/", "/en/") : "";
      const pairedUrl = this.resolveProjectPageUrl(pairedPath, pageUrl);
      let alternateUrl = "";
      let oppositeDocument = null;
      try {
        if (sourceVersion && sourceVersion !== "live") {
          if (!pairedPath)
            return;
          const project = this.projectState.getProject();
          alternateUrl = generateUrl(pairedPath, sourceVersion, project.github.owner, project.github.repo);
          const cached = this.projectCache.getCachedHtml(alternateUrl);
          oppositeDocument = cached?.html ? this.doormatService.parseHtmlDocument(cached.html) : null;
          if (!oppositeDocument && (sourceVersion === "protoGH" || sourceVersion === "baseGH")) {
            oppositeDocument = yield this.fetchService.fetchContent(alternateUrl, "both", 1, "none", true);
          }
          if (!oppositeDocument)
            return;
        } else {
          alternateUrl = this.resolveDestinationUrl(metadataAlternate || pairedUrl || languageSwapUrl, pageUrl) ?? "";
          if (!alternateUrl)
            return;
          const cached = this.projectCache.getCachedHtml(alternateUrl);
          oppositeDocument = cached?.html ? this.doormatService.parseHtmlDocument(cached.html) : null;
          oppositeDocument ??= yield this.fetchService.fetchContent(alternateUrl, "both", 1, "none", true);
        }
        const oppositeSummaries = this.doormatService.extractSummaries(oppositeDocument);
        if (!oppositeSummaries.length)
          return;
        const oppositeByDestination = new Map(oppositeSummaries.map((summary) => [this.destinationIdentity(summary.href, alternateUrl), summary]).filter((entry) => !!entry[0]));
        for (const summary of analysis.summaries) {
          const resolvedUrl = this.resolveDestinationUrl(summary.href, pageUrl);
          if (!resolvedUrl)
            continue;
          let contextPromise = this.destinationContextCache.get(resolvedUrl);
          if (!contextPromise) {
            contextPromise = this.fetchDestinationContext(resolvedUrl);
            this.destinationContextCache.set(resolvedUrl, contextPromise);
          }
          const destinationContext = yield contextPromise;
          const projectPairedPath = this.projectState.getBothPaths(generatePath(resolvedUrl))?.[oppositeLanguage] ?? "";
          const projectPairedUrl = this.resolveProjectPageUrl(projectPairedPath, resolvedUrl);
          const oppositeDestinationUrl = destinationContext.alternateLanguageUrl || projectPairedUrl;
          const opposite = oppositeByDestination.get(this.destinationIdentity(oppositeDestinationUrl));
          if (!opposite)
            continue;
          summary.oppositeLanguage = oppositeLanguage;
          summary.oppositeLanguageLinkTextCharacterCount = opposite.linkTextCharacterCount;
          summary.oppositeLanguageDescriptionCharacterCount = opposite.descriptionCharacterCount;
        }
      } catch (e) {
      }
    });
  }
  destinationIdentity(href, baseUrl) {
    if (!href)
      return "";
    const resolvedUrl = this.resolveDestinationUrl(href, baseUrl);
    if (!resolvedUrl)
      return "";
    try {
      const url = new URL(resolvedUrl);
      return `${url.hostname.toLowerCase().replace(/^www\./, "")}${url.pathname.replace(/\/+$/, "") || "/"}`;
    } catch (e) {
      return "";
    }
  }
  resolveProjectPageUrl(path, pageUrl) {
    if (!path || !pageUrl)
      return "";
    try {
      return new URL(path).toString();
    } catch (e) {
      try {
        const normalizedPath = path.replace(/\\/g, "/").replace(/^\/?content(?=\/)/, "");
        return new URL(`/${normalizedPath.replace(/^\/+/, "")}`, pageUrl).toString();
      } catch (e2) {
        return "";
      }
    }
  }
  buildTransportFindings(analysis, payload) {
    const findings = [];
    for (const rawDoormat of this.asArray(payload["doormats"])) {
      const doormat = this.asRecord(rawDoormat);
      const index = this.toPositiveInteger(doormat?.["doormatIndex"]);
      const summary = analysis.summaries.find((item) => item.index === index);
      if (!summary)
        continue;
      const context = this.asRecord(doormat?.["destinationContext"]);
      const status = Number(context?.["httpStatus"]);
      const requestedUrl = this.cleanString(context?.["requestedUrl"]);
      const finalUrl = this.cleanString(context?.["finalUrl"]);
      const invalidHref = !summary.href.startsWith("#") && (!this.resolveDestinationUrl(summary.href) || /[\s<>"]/.test(summary.href));
      if (!summary.href.trim() || Number.isFinite(status) && status >= 400 || invalidHref) {
        findings.push(this.localFinding(summary, "broken-link", "High", {
          href: summary.href || "(empty)",
          status: Number.isFinite(status) ? status : "invalid"
        }));
      }
      if (requestedUrl && finalUrl && this.isVerifiedRedirect(requestedUrl, finalUrl)) {
        findings.push(this.localFinding(summary, "redirected-link", "Low", { url: finalUrl }));
      }
    }
    return findings;
  }
  buildIaFindings(analysis, sourceHtml, pagePath, pageUrl) {
    const tree = this.projectState.getProjectTree();
    const node = this.projectState.findNodeByPath(tree, pagePath, analysis.language);
    if (!node?.data?.isCrawled || !node.children?.length)
      return [];
    const childByKey = /* @__PURE__ */ new Map();
    for (const child of node.children) {
      const childPath = child.data?.path?.[analysis.language] ?? "";
      const key = this.comparablePageKey(childPath, pageUrl);
      if (key)
        childByKey.set(key, { label: child.data?.["prototype"]?.[analysis.language]?.h1 || child.data?.["baseline"]?.[analysis.language]?.h1 || childPath, path: childPath });
    }
    if (!childByKey.size)
      return [];
    const doormatsByKey = /* @__PURE__ */ new Map();
    for (const summary of analysis.summaries) {
      const key = this.comparablePageKey(summary.href, pageUrl);
      if (key)
        doormatsByKey.set(key, summary);
    }
    const bodyLinkKeys = this.getBodyContentLinkKeys(sourceHtml, pageUrl);
    const findings = [];
    for (const [key, child] of childByKey) {
      if (doormatsByKey.has(key) || bodyLinkKeys.has(key))
        continue;
      const first = analysis.summaries[0];
      if (!first)
        continue;
      findings.push({
        issueId: "missing-needed-doormat",
        severity: "Medium",
        rowType: "section",
        affectedDoormatIndexes: [],
        sectionIndex: first.sectionIndex,
        sectionTitle: first.sectionTitle,
        source: "deterministic",
        include: true,
        evidenceParams: { page: child.label, path: child.path }
      });
    }
    const extrasBySection = /* @__PURE__ */ new Map();
    for (const summary of analysis.summaries) {
      const key = this.comparablePageKey(summary.href, pageUrl);
      if (!key || childByKey.has(key))
        continue;
      const extras = extrasBySection.get(summary.sectionIndex) ?? [];
      extras.push(summary);
      extrasBySection.set(summary.sectionIndex, extras);
    }
    for (const extras of extrasBySection.values()) {
      const first = extras[0];
      if (!first)
        continue;
      findings.push({
        issueId: "unnecessary-doormat",
        severity: "Low",
        rowType: "section",
        affectedDoormatIndexes: extras.map((summary) => summary.index),
        sectionIndex: first.sectionIndex,
        sectionTitle: first.sectionTitle,
        source: "deterministic",
        include: true,
        evidenceParams: { indexes: extras.map((summary) => summary.sectionItemIndex).join(", ") }
      });
    }
    return findings;
  }
  applyDestinationMetadata(findings, analysis, payload, pagePath, pageUrl) {
    return __async(this, null, function* () {
      const tree = this.projectState.getProjectTree();
      const node = this.projectState.findNodeByPath(tree, pagePath, analysis.language);
      const childKeys = new Set((node?.children ?? []).map((child) => this.comparablePageKey(child.data?.path?.[analysis.language] ?? "", pageUrl)).filter(Boolean));
      const currentPageKey = this.comparablePageKey(pageUrl || pagePath, pageUrl);
      const breadcrumbChildIndexes = /* @__PURE__ */ new Set();
      for (const rawDoormat of this.asArray(payload["doormats"])) {
        const doormat = this.asRecord(rawDoormat);
        const index = this.toPositiveInteger(doormat?.["doormatIndex"]);
        const context = this.asRecord(doormat?.["destinationContext"]);
        const breadcrumbParentKey = this.comparablePageKey(this.cleanString(context?.["breadcrumbParentUrl"]), pageUrl);
        if (index && currentPageKey && breadcrumbParentKey === currentPageKey)
          breadcrumbChildIndexes.add(index);
      }
      const visitsByKey = /* @__PURE__ */ new Map();
      const visitData = yield this.updService.fetchData();
      for (const entry of visitData) {
        const visitUrl = /^[a-z][a-z0-9+.-]*:\/\//i.test(entry.url) || entry.url.startsWith("/") ? entry.url : `https://${entry.url}`;
        const key = this.comparablePageKey(visitUrl, pageUrl);
        if (key && Number.isFinite(entry.visits) && entry.visits >= 0)
          visitsByKey.set(key, entry.visits);
      }
      const metadataByIndex = /* @__PURE__ */ new Map();
      for (const summary of analysis.summaries) {
        const key = this.comparablePageKey(summary.href, pageUrl);
        metadataByIndex.set(summary.index, {
          isChild: breadcrumbChildIndexes.has(summary.index) || !!key && childKeys.has(key),
          visits: key ? visitsByKey.get(key) : void 0
        });
      }
      return findings.map((finding) => {
        if (finding.rowType !== "doormat" || !finding.doormatIndex)
          return finding;
        const metadata = metadataByIndex.get(finding.doormatIndex);
        if (!metadata)
          return finding;
        return __spreadValues(__spreadProps(__spreadValues({}, finding), {
          sectionItemIndex: analysis.summaries.find((summary) => summary.index === finding.doormatIndex)?.sectionItemIndex,
          destinationIsChild: metadata.isChild
        }), metadata.visits !== void 0 ? { destinationVisits: metadata.visits } : {});
      });
    });
  }
  buildLinkStyleFindings(responseText, analysis) {
    const root = this.asRecord(this.parseJson(responseText));
    const styles = /* @__PURE__ */ new Map();
    const allowedStyles = /* @__PURE__ */ new Set(["topic", "product-or-service", "action", "audience-group", "mixed-or-unclear"]);
    for (const rawDoormat of this.asArray(root?.["doormats"])) {
      const doormat = this.asRecord(rawDoormat);
      const index = this.toPositiveInteger(doormat?.["doormat_index"]);
      let style = this.cleanString(doormat?.["detected_link_text_style"]).toLowerCase();
      if (style === "action" && this.isInformationalTaskLink(this.cleanString(doormat?.["link_text"])))
        style = "topic";
      if (index && allowedStyles.has(style))
        styles.set(index, style);
    }
    const findings = [];
    const sectionIndexes = [...new Set(analysis.summaries.map((summary) => summary.sectionIndex))];
    for (const sectionIndex of sectionIndexes) {
      const summaries = analysis.summaries.filter((summary) => summary.sectionIndex === sectionIndex);
      if (summaries.length < 3)
        continue;
      const classified = summaries.map((summary) => ({ summary, style: styles.get(summary.index) ?? "mixed-or-unclear" }));
      if (classified.some((item) => item.style === "mixed-or-unclear"))
        continue;
      const counts = /* @__PURE__ */ new Map();
      classified.forEach((item) => counts.set(item.style, (counts.get(item.style) ?? 0) + 1));
      const ranked = [...counts].sort((left, right) => right[1] - left[1]);
      if (ranked.length < 2)
        continue;
      const secondCount = ranked[1]?.[1] ?? 0;
      const first = summaries[0];
      if (!first)
        continue;
      if (secondCount >= 2 || summaries.length <= 4) {
        const groups = ranked.map(([style]) => `${style}: ${classified.filter((item) => item.style === style).map((item) => item.summary.sectionItemIndex).join(", ")}`).join("; ");
        findings.push({
          issueId: "mixed-link-name-styles-in-section",
          severity: "Low",
          rowType: "section",
          affectedDoormatIndexes: summaries.map((summary) => summary.index),
          sectionIndex,
          sectionTitle: first.sectionTitle,
          source: "deterministic",
          include: true,
          evidenceParams: { groups }
        });
        continue;
      }
      if (ranked[0]?.[1] === secondCount)
        continue;
      const dominantStyle = ranked[0]?.[0] ?? "";
      const outliers = classified.filter((item) => item.style !== dominantStyle);
      if (outliers.length > 2)
        continue;
      outliers.forEach(({ summary, style }) => findings.push(this.localFinding(summary, "inconsistent-link-name-style", "Low", { dominantStyle, style })));
    }
    return findings;
  }
  localFinding(summary, issueId, severity, evidenceParams) {
    return {
      issueId,
      severity,
      rowType: "doormat",
      doormatIndex: summary.index,
      affectedDoormatIndexes: [summary.index],
      sectionIndex: summary.sectionIndex,
      sectionTitle: summary.sectionTitle,
      source: "deterministic",
      include: true,
      evidenceParams
    };
  }
  isVerifiedRedirect(requestedUrl, finalUrl) {
    try {
      const requested = new URL(requestedUrl);
      const resolved = new URL(finalUrl);
      requested.hash = "";
      requested.search = "";
      resolved.hash = "";
      resolved.search = "";
      const approvedHost = resolved.hostname.toLowerCase() === "www.canada.ca";
      return resolved.protocol === "https:" && approvedHost && requested.toString() !== resolved.toString();
    } catch (e) {
      return false;
    }
  }
  comparablePageKey(rawPath, baseUrl) {
    if (!rawPath || rawPath.startsWith("#"))
      return "";
    try {
      const resolved = new URL(rawPath, baseUrl || "https://www.canada.ca");
      return resolved.pathname.replace(/^\/content(?=\/)/, "").replace(/\/index\.html$/i, "").replace(/\.html$/i, "").replace(/\/+$/, "").toLowerCase();
    } catch (e) {
      const normalized = rawPath.replace(/\\/g, "/").replace(/^\/?content(?=\/)/, "").replace(/\/index\.html$/i, "").replace(/\.html$/i, "").replace(/\/+$/, "");
      return normalized ? `/${normalized.replace(/^\/+/, "")}`.toLowerCase() : "";
    }
  }
  getBodyContentLinkKeys(sourceHtml, pageUrl) {
    const document = this.doormatService.parseHtmlDocument(sourceHtml);
    const root = document?.querySelector("main");
    if (!root)
      return /* @__PURE__ */ new Set();
    const clone = root.cloneNode(true);
    clone.querySelectorAll(".gc-srvinfo, .gc-drmt, .mwsdoormat-links-container, .breadcrumb, .pagedetails, #wb-info, #wb-bc, #wb-lng, #wb-srch, #wb-sm, #wb-sec, .gc-followus, .followus, .social-media, .social-links").forEach((element) => element.remove());
    return new Set(Array.from(clone.querySelectorAll("a[href]")).map((anchor) => this.comparablePageKey(anchor.getAttribute("href") ?? "", pageUrl)).filter(Boolean));
  }
  isInformationalTaskLink(text) {
    if (/^(?:how|who|what|when|where|why)\b/i.test(text) || /\bhow to\b/i.test(text))
      return true;
    const firstWord = text.match(/^[A-Za-z][A-Za-z'-]*/)?.[0] ?? "";
    return !!firstWord && /ing$/i.test(firstWord) && !(/* @__PURE__ */ new Set(["bring", "swing"])).has(firstWord.toLowerCase());
  }
  buildDestinationAssessmentFindings(responseText, analysis, payload) {
    const root = this.asRecord(this.parseJson(responseText));
    if (!root)
      return [];
    const modelDoormats = /* @__PURE__ */ new Map();
    for (const rawDoormat of this.asArray(root["doormats"])) {
      const doormat = this.asRecord(rawDoormat);
      const index = this.toPositiveInteger(doormat?.["doormat_index"]);
      if (doormat && index)
        modelDoormats.set(index, doormat);
    }
    const payloadDoormats = /* @__PURE__ */ new Map();
    for (const rawDoormat of this.asArray(payload["doormats"])) {
      const doormat = this.asRecord(rawDoormat);
      const index = this.toPositiveInteger(doormat?.["doormatIndex"]);
      if (doormat && index)
        payloadDoormats.set(index, doormat);
    }
    const findings = [];
    for (const summary of analysis.summaries) {
      const modelDoormat = modelDoormats.get(summary.index);
      const payloadDoormat = payloadDoormats.get(summary.index);
      const context = this.asRecord(payloadDoormat?.["destinationContext"]);
      if (!modelDoormat || !context)
        continue;
      const relationship = this.cleanString(modelDoormat["destination_link_relationship"]).toLowerCase();
      const relationshipBasis = this.cleanString(modelDoormat["destination_link_relationship_basis"]).toLowerCase();
      const relationshipReason = this.cleanString(modelDoormat["destination_link_relationship_reason"]);
      const destinationHeading = this.cleanString(context["pageHeading"]);
      const destinationTitle = this.cleanString(context["pageTitle"]);
      if (relationship === "materially-different" && relationshipBasis === "conflicting-core-concept" && relationshipReason && (destinationHeading || destinationTitle) && !this.hasEquivalentDestinationSurface(summary, destinationHeading, destinationTitle)) {
        findings.push(this.materializeModelDerivedFinding(this.localFinding(summary, "link-name-too-different-from-destination-title", "Medium", {
          linkText: summary.linkText,
          destination: destinationHeading || destinationTitle,
          reason: relationshipReason
        })));
      }
      if (context["status"] !== "available")
        continue;
      const assessment = this.asRecord(modelDoormat["destination_content_assessment"]);
      if (!assessment)
        continue;
      const elements = this.asArray(context["elements"]).map((value) => this.asRecord(value)).filter((value) => value !== null);
      const elementsById = /* @__PURE__ */ new Map();
      elements.forEach((element) => {
        const id = this.cleanString(element["id"]);
        if (id)
          elementsById.set(id, element);
      });
      const importantIds = new Set(this.asArray(assessment["important_element_ids"]).map((value) => this.cleanString(value)).filter((id) => elementsById.has(id)));
      const coveredIds = new Set(this.asArray(assessment["covered_element_ids"]).map((value) => this.cleanString(value)).filter((id) => elementsById.has(id)));
      const relevanceChecks = new Map(this.asArray(assessment["gap_relevance_checks"]).map((value) => this.asRecord(value)).filter((value) => value !== null).map((check) => [this.cleanString(check["element_id"]), check]).filter(([id]) => !!id));
      const missingElements = this.asArray(assessment["missing_important_element_ids"]).map((value) => this.cleanString(value)).filter((id, index, ids) => !!id && ids.indexOf(id) === index && importantIds.has(id) && !coveredIds.has(id) && this.passesContentGapRelevanceCheck(relevanceChecks.get(id))).map((id) => elementsById.get(id)).filter((element) => !!element).filter((element) => !this.isDestinationContentGapNoise(summary, element));
      if (!missingElements.length)
        continue;
      const evidence = missingElements.slice(0, 3).map((element) => {
        const id = this.cleanString(element["id"]);
        const text = this.cleanText(element["text"]);
        const excerpt = text.length > 140 ? `${text.slice(0, 137).trimEnd()}...` : text;
        return `${id}: ${excerpt}`;
      }).join("; ");
      findings.push(this.materializeModelDerivedFinding(this.localFinding(summary, "description-missing-needed-information", "Medium", { elements: evidence })));
    }
    return findings;
  }
  hasEquivalentDestinationSurface(summary, heading, title) {
    const linkText = this.normalizeDestinationText(this.removeDoormatLabels(summary.linkText, summary.labels));
    if (!linkText)
      return false;
    return [heading, title].map((value) => this.normalizeDestinationText(value)).filter(Boolean).some((destination) => this.hasSubstantiveDestinationMatch(linkText, destination));
  }
  hasSubstantiveDestinationMatch(linkText, destinationText) {
    if (linkText === destinationText || ` ${destinationText} `.includes(` ${linkText} `) || ` ${linkText} `.includes(` ${destinationText} `))
      return true;
    const linkTokens = this.meaningfulDestinationTokens(linkText);
    const destinationTokens = this.meaningfulDestinationTokens(destinationText);
    if (linkTokens.length < 2 || destinationTokens.length < 2)
      return false;
    const destinationSet = new Set(destinationTokens);
    const matchingCount = linkTokens.filter((token) => destinationSet.has(token)).length;
    return matchingCount >= 2 && matchingCount / Math.min(linkTokens.length, destinationTokens.length) >= 0.6;
  }
  isDestinationContentGapNoise(summary, element) {
    const type = this.cleanString(element["type"]);
    const text = this.cleanText(element["text"]);
    if (!text)
      return true;
    if (this.isLifecycleStatusAlreadyCovered(summary, text))
      return true;
    if (this.isDestinationElementCovered(summary, type, text))
      return true;
    if (type === "intro" && this.isLifecycleStatusElement(text) && !this.hasDecisionCriticalText(text))
      return true;
    if (type === "h2")
      return this.isLifecycleStatusElement(text) || !this.hasDecisionCriticalText(text);
    if (type === "doormat")
      return false;
    return false;
  }
  passesContentGapRelevanceCheck(check) {
    if (!check)
      return false;
    return CONTENT_GAP_ELIGIBLE_INFORMATION_ROLES.has(this.cleanString(check["information_role"])) && check["represented_by_doormat"] === false && check["required_before_navigation"] === true && check["changes_destination_choice"] === true && this.cleanString(check["decision"]) === "content-gap" && !!this.cleanString(check["reason"]);
  }
  isDestinationElementCovered(summary, type, text) {
    const doormatText = this.normalizeDestinationText([summary.linkText, summary.description, summary.rawItemText, ...summary.labels].join(" "));
    const elementText = this.normalizeDestinationText(text);
    if (!doormatText || !elementText)
      return false;
    if (type === "h2")
      return this.isConceptCovered(elementText, doormatText) || this.isGenericEligibilityCovered(elementText, doormatText);
    if (type === "doormat")
      return this.hasMeaningfulTokenCoverage(elementText, doormatText);
    return this.isIntroConceptCovered(elementText, doormatText) || this.hasMeaningfulTokenCoverage(elementText, doormatText);
  }
  isIntroConceptCovered(elementText, doormatText) {
    const coveredGroups = this.getCoveredConceptGroupCount(elementText, doormatText);
    return coveredGroups >= 2 || coveredGroups >= 1 && this.hasConcept(elementText, "program") && this.hasConcept(doormatText, "program");
  }
  isConceptCovered(elementText, doormatText) {
    return this.getCoveredConceptGroupCount(elementText, doormatText) > 0;
  }
  isGenericEligibilityCovered(elementText, doormatText) {
    if (!this.hasConcept(elementText, "eligibility"))
      return false;
    const criteria = ["audience", "age", "disability", "income", "family-status"];
    return criteria.filter((group) => this.hasConcept(doormatText, group)).length >= 2;
  }
  getCoveredConceptGroupCount(elementText, doormatText) {
    const groups = ["eligibility", "application", "payment", "amount", "deadline", "document", "audience", "program"];
    return groups.filter((group) => this.hasConcept(elementText, group) && this.hasConcept(doormatText, group)).length;
  }
  hasConcept(value, group) {
    return this.destinationConceptPatterns[group]?.test(value) ?? false;
  }
  isLifecycleStatusAlreadyCovered(summary, elementText) {
    return this.hasLifecycleStatusText(elementText) && this.hasLifecycleStatusText([summary.linkText, summary.description, summary.rawItemText, ...summary.labels].join(" "));
  }
  isLifecycleStatusElement(value) {
    const normalized = this.normalizeDestinationText(value);
    return this.lifecycleStatusElementPatterns.some((pattern) => pattern.test(normalized));
  }
  hasLifecycleStatusText(value) {
    const normalized = this.normalizeDestinationText(value);
    return this.lifecycleStatusTextPatterns.some((pattern) => pattern.test(normalized));
  }
  hasDecisionCriticalText(value) {
    const normalized = this.normalizeDestinationText(value);
    return /\b(?:eligibility|eligible|qualify|who can|who is eligible|apply|application|register|deadline|due date|required document|documents required|amount|payment amount|rates|before you start|admissibilite|admissible|qui peut|faire une demande|presenter une demande|demande|inscription|date limite|echeance|document requis|documents requis|montant|montant du paiement|taux|avant de commencer)\b/.test(normalized);
  }
  hasMeaningfulTokenCoverage(elementText, doormatText) {
    const elementTokens = this.meaningfulDestinationTokens(elementText);
    if (elementTokens.length < 4)
      return false;
    const doormatTokens = new Set(this.meaningfulDestinationTokens(doormatText));
    const covered = elementTokens.filter((token) => doormatTokens.has(token)).length;
    return covered >= 3 && covered / elementTokens.length >= 0.3;
  }
  meaningfulDestinationTokens(value) {
    return [...new Set(value.split(/\s+/).filter((token) => token.length > 2 && !this.destinationStopWords.has(token)))];
  }
  normalizeDestinationText(value) {
    return value.replace(/\s*(?:[-|]\s*)?canada\.ca\s*$/i, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[\u2018\u2019\u201b\u2032]/g, "'").replace(/[^a-z0-9]+/gi, " ").trim().toLowerCase();
  }
  removeDoormatLabels(value, labels) {
    let result = value;
    for (const label of labels) {
      const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      result = result.replace(new RegExp(escaped, "gi"), " ");
    }
    return result.replace(/\bstatus\s*:\s*[^.;|]+/gi, " ").replace(/\s+/g, " ").trim();
  }
  materializeModelDerivedFinding(finding) {
    const issueKey = getDoormatIssueI18nKey(finding.issueId);
    const evidenceKey = getDoormatEvidenceI18nKey(finding.issueId);
    const recommendationKey = getDoormatRecommendationI18nKey(finding.issueId);
    return __spreadProps(__spreadValues({}, finding), {
      issue: issueKey ? this.translate.instant(issueKey, void 0, "en") : finding.issue,
      evidence: evidenceKey ? this.translate.instant(evidenceKey, finding.evidenceParams, "en") : finding.evidence,
      recommendation: recommendationKey ? this.translate.instant(recommendationKey, void 0, "en") : finding.recommendation,
      source: "model-derived"
    });
  }
  parseModelFindings(responseText, analysis, taxonomy, payload, contentGapIndexes) {
    const parsed = this.parseJson(responseText);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
      return [];
    const root = parsed;
    const taxonomyById = new Map((taxonomy.issue_categories ?? []).map((category) => [this.cleanString(category.id), category]).filter(([id]) => !!id));
    const findings = [];
    const destinationElements = this.getDestinationElements(payload);
    const destinationSurfaces = this.getDestinationSurfaces(payload);
    for (const rawIssue of this.asArray(root["section_issues"])) {
      const issue = this.asRecord(rawIssue);
      if (!issue)
        continue;
      const sectionIndex = this.toPositiveInteger(issue["section_index"]);
      if (!sectionIndex)
        continue;
      const sectionSummaries = analysis.summaries.filter((summary) => summary.sectionIndex === sectionIndex);
      const finding = this.toFinding(issue, taxonomyById, sectionSummaries[0], void 0, sectionSummaries.map((summary) => summary.index), destinationElements, destinationSurfaces);
      if (finding)
        findings.push(finding);
    }
    for (const rawDoormat of this.asArray(root["doormats"])) {
      const doormat = this.asRecord(rawDoormat);
      if (!doormat)
        continue;
      const doormatIndex = this.toPositiveInteger(doormat["doormat_index"]);
      const summary = analysis.summaries.find((item) => item.index === doormatIndex);
      if (!summary)
        continue;
      for (const rawIssue of this.asArray(doormat["issues"])) {
        const issue = this.asRecord(rawIssue);
        if (!issue)
          continue;
        if (this.cleanString(issue["issue_category"]) === "description-lacks-clarity" && contentGapIndexes.has(summary.index))
          continue;
        const finding = this.toFinding(issue, taxonomyById, summary, summary.index, [summary.index], destinationElements, destinationSurfaces);
        if (finding)
          findings.push(finding);
      }
    }
    return findings;
  }
  validateModelResponse(responseText, analysis, taxonomy, payload) {
    const errors = [];
    const parsed = this.parseJson(responseText);
    const root = this.asRecord(parsed);
    if (!root)
      return { valid: false, errors: ["The response is not a JSON object."] };
    if (!Array.isArray(root["section_issues"]))
      errors.push("section_issues must be an array.");
    if (!Array.isArray(root["doormats"]))
      errors.push("doormats must be an array.");
    if (errors.length)
      return { valid: false, errors };
    const taxonomyIds = new Set((taxonomy.issue_categories ?? []).map((category) => this.cleanString(category.id)).filter(Boolean));
    const requiredDecisionIds = this.getRequiredDecisionIds(taxonomy);
    const allowedDecisionIds = /* @__PURE__ */ new Set([...requiredDecisionIds, "description-incorrect-style", "inconsistent-description-style"]);
    const allowedLinkStyles = /* @__PURE__ */ new Set(["topic", "product-or-service", "action", "audience-group", "mixed-or-unclear"]);
    const allowedRelationships = /* @__PURE__ */ new Set(["equivalent", "narrower-but-accurate", "broader-but-accurate", "materially-different", "unavailable"]);
    const allowedRelationshipBases = /* @__PURE__ */ new Set([
      "literal-match",
      "phrase-containment",
      "grammatical-variant",
      "synonym-or-paraphrase",
      "acronym-or-program-term",
      "compatible-scope",
      "conflicting-core-concept",
      "unavailable"
    ]);
    const genericAddedInformation = /* @__PURE__ */ new Set(["clarity", "detail", "details", "context", "information", "more information", "additional information"]);
    const expectedIndexes = new Set(analysis.summaries.map((summary) => summary.index));
    const payloadDoormatsByIndex = /* @__PURE__ */ new Map();
    for (const rawPayloadDoormat of this.asArray(payload["doormats"])) {
      const payloadDoormat = this.asRecord(rawPayloadDoormat);
      const payloadIndex = this.toPositiveInteger(payloadDoormat?.["doormatIndex"]);
      if (payloadDoormat && payloadIndex)
        payloadDoormatsByIndex.set(payloadIndex, payloadDoormat);
    }
    const seenIndexes = /* @__PURE__ */ new Set();
    for (const rawDoormat of this.asArray(root["doormats"])) {
      const doormat = this.asRecord(rawDoormat);
      if (!doormat) {
        errors.push("Every doormats item must be an object.");
        continue;
      }
      const doormatIndex = this.toPositiveInteger(doormat["doormat_index"]);
      if (!doormatIndex || !expectedIndexes.has(doormatIndex)) {
        errors.push(`Unexpected or missing doormat_index: ${String(doormat["doormat_index"] ?? "")}.`);
        continue;
      }
      if (seenIndexes.has(doormatIndex))
        errors.push(`Doormat ${doormatIndex} appears more than once.`);
      seenIndexes.add(doormatIndex);
      const expectedSummary = analysis.summaries.find((summary) => summary.index === doormatIndex);
      for (const field of [
        "link_text",
        "href",
        "description",
        "detected_link_text_style",
        "destination_link_relationship",
        "destination_link_relationship_basis",
        "destination_link_relationship_reason"
      ]) {
        if (typeof doormat[field] !== "string")
          errors.push(`Doormat ${doormatIndex} is missing ${field}.`);
      }
      if (expectedSummary) {
        if (doormat["link_text"] !== expectedSummary.linkText)
          errors.push(`Doormat ${doormatIndex} changed link_text.`);
        if (doormat["href"] !== expectedSummary.href)
          errors.push(`Doormat ${doormatIndex} changed href.`);
        if (doormat["description"] !== expectedSummary.description)
          errors.push(`Doormat ${doormatIndex} changed description.`);
      }
      if (!allowedLinkStyles.has(this.cleanString(doormat["detected_link_text_style"]).toLowerCase()))
        errors.push(`Doormat ${doormatIndex} has an invalid detected_link_text_style.`);
      if (!allowedRelationships.has(this.cleanString(doormat["destination_link_relationship"]).toLowerCase()))
        errors.push(`Doormat ${doormatIndex} has an invalid destination_link_relationship.`);
      if (!allowedRelationshipBases.has(this.cleanString(doormat["destination_link_relationship_basis"]).toLowerCase()))
        errors.push(`Doormat ${doormatIndex} has an invalid destination_link_relationship_basis.`);
      if (typeof doormat["description_rewrite_guidance"] !== "string" && typeof doormat["detected_description_style"] !== "string") {
        errors.push(`Doormat ${doormatIndex} is missing description rewrite guidance or description style.`);
      }
      const contentAssessment = this.asRecord(doormat["destination_content_assessment"]);
      if (!contentAssessment) {
        errors.push(`Doormat ${doormatIndex} is missing destination_content_assessment.`);
      } else {
        for (const field of ["important_element_ids", "covered_element_ids", "missing_important_element_ids", "gap_relevance_checks"]) {
          if (!Array.isArray(contentAssessment[field]))
            errors.push(`Doormat ${doormatIndex} destination_content_assessment is missing ${field}.`);
        }
        const importantIds = new Set(this.asArray(contentAssessment["important_element_ids"]).map((value) => this.cleanString(value)).filter(Boolean));
        const coveredIds = new Set(this.asArray(contentAssessment["covered_element_ids"]).map((value) => this.cleanString(value)).filter(Boolean));
        const payloadDoormat = payloadDoormatsByIndex.get(doormatIndex);
        const destinationContext = this.asRecord(payloadDoormat?.["destinationContext"]);
        const introIds = new Set(this.asArray(destinationContext?.["elements"]).map((value) => this.asRecord(value)).filter((value) => value !== null && this.cleanString(value["type"]) === "intro").map((value) => this.cleanString(value["id"])).filter(Boolean));
        if (introIds.size && ![...importantIds].some((id) => introIds.has(id))) {
          errors.push(`Doormat ${doormatIndex} must evaluate at least one representative destination intro element.`);
        }
        const missingIds = new Set(this.asArray(contentAssessment["missing_important_element_ids"]).map((value) => this.cleanString(value)).filter(Boolean));
        for (const id of missingIds) {
          if (!importantIds.has(id) || coveredIds.has(id))
            errors.push(`Doormat ${doormatIndex} has an invalid missing destination element: ${id}.`);
        }
        const checksByElementId = /* @__PURE__ */ new Map();
        for (const rawCheck of this.asArray(contentAssessment["gap_relevance_checks"])) {
          const check = this.asRecord(rawCheck);
          if (!check) {
            errors.push(`Doormat ${doormatIndex} contains an invalid content-gap relevance check.`);
            continue;
          }
          const elementId = this.cleanString(check["element_id"]);
          if (!elementId || !importantIds.has(elementId) || coveredIds.has(elementId)) {
            errors.push(`Doormat ${doormatIndex} contains a content-gap relevance check for an invalid element: ${elementId || "(empty)"}.`);
            continue;
          }
          if (checksByElementId.has(elementId))
            errors.push(`Doormat ${doormatIndex} contains duplicate content-gap relevance checks for ${elementId}.`);
          checksByElementId.set(elementId, check);
          if (!CONTENT_GAP_INFORMATION_ROLES.has(this.cleanString(check["information_role"]))) {
            errors.push(`Doormat ${doormatIndex} has an invalid information role for ${elementId}.`);
          }
          for (const field of ["represented_by_doormat", "required_before_navigation", "changes_destination_choice"]) {
            if (typeof check[field] !== "boolean")
              errors.push(`Doormat ${doormatIndex} content-gap relevance check for ${elementId} is missing ${field}.`);
          }
          if (!CONTENT_GAP_DECISIONS.has(this.cleanString(check["decision"]))) {
            errors.push(`Doormat ${doormatIndex} has an invalid content-gap decision for ${elementId}.`);
          }
          if (!this.cleanString(check["reason"]))
            errors.push(`Doormat ${doormatIndex} has no content-gap self-check reason for ${elementId}.`);
        }
        const candidateIds = [...importantIds].filter((id) => !coveredIds.has(id));
        for (const id of candidateIds) {
          if (!checksByElementId.has(id))
            errors.push(`Doormat ${doormatIndex} is missing the content-gap relevance check for ${id}.`);
        }
        for (const id of candidateIds) {
          const passes = this.passesContentGapRelevanceCheck(checksByElementId.get(id));
          if (missingIds.has(id) !== passes) {
            errors.push(`Doormat ${doormatIndex} missing destination element ${id} does not match its content-gap relevance check.`);
          }
        }
      }
      const decisions = this.asArray(doormat["issue_decisions"]);
      const decisionIds = /* @__PURE__ */ new Set();
      let repetitionDecision = "";
      for (const rawDecision of decisions) {
        const decision = this.asRecord(rawDecision);
        if (!decision) {
          errors.push(`Doormat ${doormatIndex} contains an invalid issue decision.`);
          continue;
        }
        const issueId = this.cleanString(decision["issue_id"]);
        if (!allowedDecisionIds.has(issueId))
          errors.push(`Doormat ${doormatIndex} contains an unknown issue decision: ${issueId || "(empty)"}.`);
        if (decisionIds.has(issueId))
          errors.push(`Doormat ${doormatIndex} contains duplicate ${issueId} issue decisions.`);
        decisionIds.add(issueId);
        const decisionValue = this.cleanString(decision["decision"]);
        if (!(/* @__PURE__ */ new Set(["applies", "does_not_apply", "not_applicable"])).has(decisionValue))
          errors.push(`Doormat ${doormatIndex} has an invalid ${issueId} decision value.`);
        if (issueId !== "description-repeats-link-text" && !this.cleanString(decision["reason"])) {
          errors.push(`Doormat ${doormatIndex} has no reason for the ${issueId} decision.`);
        }
        if (issueId === "description-repeats-link-text") {
          repetitionDecision = decisionValue;
          if (!expectedSummary?.description.trim()) {
            if (decisionValue !== "not_applicable")
              errors.push(`Doormat ${doormatIndex} must use not_applicable for description-repeats-link-text when its description is empty.`);
            continue;
          }
          if (!this.cleanString(decision["link_meaning"]))
            errors.push(`Doormat ${doormatIndex} description-repeats-link-text is missing link_meaning.`);
          if (!this.cleanString(decision["description_meaning"]))
            errors.push(`Doormat ${doormatIndex} description-repeats-link-text is missing description_meaning.`);
          if (!Array.isArray(decision["description_added_information"])) {
            errors.push(`Doormat ${doormatIndex} description-repeats-link-text is missing description_added_information.`);
          }
          if (typeof decision["adds_distinct_information"] !== "boolean") {
            errors.push(`Doormat ${doormatIndex} description-repeats-link-text is missing adds_distinct_information.`);
          }
          const addedInformation = this.asArray(decision["description_added_information"]).filter((value) => typeof value === "string").map((value) => value.trim()).filter(Boolean);
          if (addedInformation.some((value) => genericAddedInformation.has(value.toLowerCase()))) {
            errors.push(`Doormat ${doormatIndex} description-repeats-link-text uses generic added information.`);
          }
          if (decision["adds_distinct_information"] === true) {
            if (!addedInformation.length)
              errors.push(`Doormat ${doormatIndex} says its description adds distinct information but names none.`);
            if (decisionValue !== "does_not_apply")
              errors.push(`Doormat ${doormatIndex} adds distinct description information but its repetition decision is not does_not_apply.`);
          }
          if (decision["adds_distinct_information"] === false) {
            if (addedInformation.length)
              errors.push(`Doormat ${doormatIndex} says its description adds no distinct information but lists added information.`);
            if (decisionValue !== "applies")
              errors.push(`Doormat ${doormatIndex} adds no distinct description information but its repetition decision is not applies.`);
          }
        }
      }
      for (const requiredId of requiredDecisionIds) {
        if (!decisionIds.has(requiredId))
          errors.push(`Doormat ${doormatIndex} is missing the ${requiredId} issue decision.`);
      }
      if (!Array.isArray(doormat["issues"])) {
        errors.push(`Doormat ${doormatIndex} issues must be an array.`);
      } else {
        const doormatIssues = this.asArray(doormat["issues"]);
        const hasRepetitionIssue = doormatIssues.some((rawIssue) => this.cleanString(this.asRecord(rawIssue)?.["issue_category"]) === "description-repeats-link-text");
        if (repetitionDecision === "applies" && !hasRepetitionIssue)
          errors.push(`Doormat ${doormatIndex} has an applies repetition decision but no description-repeats-link-text issue.`);
        if (repetitionDecision && repetitionDecision !== "applies" && hasRepetitionIssue) {
          errors.push(`Doormat ${doormatIndex} has a description-repeats-link-text issue but its repetition decision is ${repetitionDecision}.`);
        }
        this.validateIssues(doormatIssues, taxonomyIds, `Doormat ${doormatIndex}`, errors);
      }
    }
    for (const expectedIndex of expectedIndexes) {
      if (!seenIndexes.has(expectedIndex))
        errors.push(`Doormat ${expectedIndex} is missing from the response.`);
    }
    for (const rawIssue of this.asArray(root["section_issues"])) {
      const issue = this.asRecord(rawIssue);
      if (!issue) {
        errors.push("Every section_issues item must be an object.");
        continue;
      }
      const sectionIndex = this.toPositiveInteger(issue["section_index"]);
      if (!sectionIndex || !analysis.summaries.some((summary) => summary.sectionIndex === sectionIndex))
        errors.push(`Invalid section_index: ${String(issue["section_index"] ?? "")}.`);
    }
    this.validateIssues(this.asArray(root["section_issues"]), taxonomyIds, "Section issue", errors);
    return { valid: errors.length === 0, errors: [...new Set(errors)].slice(0, 80) };
  }
  sanitizeLocallyOwnedIssues(responseText) {
    const root = this.asRecord(this.parseJson(responseText));
    if (!root)
      return responseText;
    const locallyOwnedAliases = /* @__PURE__ */ new Set();
    for (const issueId of LOCALLY_DERIVED_ISSUE_IDS)
      locallyOwnedAliases.add(this.normalizeIssueCategoryKey(issueId));
    for (const label of LOCALLY_DERIVED_ISSUE_LABELS)
      locallyOwnedAliases.add(this.normalizeIssueCategoryKey(label));
    let removedCount = 0;
    const retainModelOwnedIssues = (issues) => issues.filter((rawIssue) => {
      const issue = this.asRecord(rawIssue);
      if (!issue)
        return true;
      const categoryKey = this.normalizeIssueCategoryKey(issue["issue_category"]);
      const remove = !!categoryKey && locallyOwnedAliases.has(categoryKey);
      if (remove)
        removedCount += 1;
      return !remove;
    });
    if (Array.isArray(root["section_issues"])) {
      root["section_issues"] = retainModelOwnedIssues(root["section_issues"]);
    }
    if (Array.isArray(root["doormats"])) {
      for (const rawDoormat of root["doormats"]) {
        const doormat = this.asRecord(rawDoormat);
        if (doormat && Array.isArray(doormat["issues"])) {
          doormat["issues"] = retainModelOwnedIssues(doormat["issues"]);
        }
      }
    }
    if (!removedCount)
      return responseText;
    console.info("[Doormat analysis] Ignored model-returned issues owned by deterministic analysis.", { removedCount });
    return JSON.stringify(root);
  }
  repairIncompleteIssueFields(responseText, summaries, taxonomy, preferredModel) {
    return __async(this, null, function* () {
      const root = this.asRecord(this.parseJson(responseText));
      if (!root)
        return responseText;
      const taxonomyIds = new Set((taxonomy.issue_categories ?? []).map((category) => this.cleanString(category.id)).filter(Boolean));
      const summariesByIndex = new Map(summaries.map((summary) => [summary.index, summary]));
      const targets = [];
      const addTarget = (targetType, issue, sectionIndex, doormatIndex) => {
        const issueId = this.cleanString(issue["issue_category"]);
        if (!taxonomyIds.has(issueId) || LOCALLY_DERIVED_ISSUE_IDS.has(issueId) || !this.normalizeSeverity(issue["severity"]))
          return;
        const missingEvidence = !this.hasUsableIssueText(issue["evidence"]);
        const missingRecommendation = !this.hasUsableIssueText(issue["recommendation"]);
        if (!missingEvidence && !missingRecommendation)
          return;
        targets.push({
          targetType,
          issue,
          issueId,
          sectionIndex,
          doormatIndex,
          missingEvidence,
          missingRecommendation,
          summary: doormatIndex ? summariesByIndex.get(doormatIndex) : void 0
        });
      };
      for (const rawIssue of this.asArray(root["section_issues"])) {
        const issue = this.asRecord(rawIssue);
        if (issue)
          addTarget("section", issue, this.toPositiveInteger(issue["section_index"]) ?? void 0);
      }
      for (const rawDoormat of this.asArray(root["doormats"])) {
        const doormat = this.asRecord(rawDoormat);
        const doormatIndex = this.toPositiveInteger(doormat?.["doormat_index"]);
        if (!doormat || !doormatIndex)
          continue;
        const summary = summariesByIndex.get(doormatIndex);
        for (const rawIssue of this.asArray(doormat["issues"])) {
          const issue = this.asRecord(rawIssue);
          if (issue)
            addTarget("doormat", issue, summary?.sectionIndex, doormatIndex);
        }
      }
      if (!targets.length)
        return responseText;
      try {
        const repairResponse = yield this.openRouter.sendMessages([
          {
            role: "system",
            content: [
              "You repair incomplete topic doormat issue fields. Return JSON only.",
              "Fill only the missing evidence and/or recommendation fields.",
              "Do not add, remove, reclassify, reinterpret, or reorder issues.",
              "Do not use empty strings, dash-only placeholders, n/a, or generic filler.",
              "Write evidence and recommendations in English and ground them only in the supplied context."
            ].join("\n")
          },
          {
            role: "user",
            content: JSON.stringify({
              requiredShape: '{ "repairs": [{ "target_type": "doormat|section", "doormat_index": number, "section_index": number, "issue_category": string, "evidence": string, "recommendation": string }] }',
              incompleteIssues: targets.map((target) => ({
                target_type: target.targetType,
                doormat_index: target.doormatIndex,
                section_index: target.sectionIndex,
                issue_category: target.issueId,
                missing_evidence: target.missingEvidence,
                missing_recommendation: target.missingRecommendation,
                current_issue: target.issue,
                doormat_context: target.summary ? {
                  linkText: target.summary.linkText,
                  href: target.summary.href,
                  description: target.summary.description,
                  sectionTitle: target.summary.sectionTitle
                } : null
              }))
            })
          }
        ], preferredModel, 0, "paid", "doormat analysis issue-field repair");
        const repairRoot = this.asRecord(this.parseJson(repairResponse.choices?.[0]?.message?.content ?? ""));
        const repairs = this.asArray(repairRoot?.["repairs"]);
        for (const rawRepair of repairs) {
          const repair = this.asRecord(rawRepair);
          if (!repair)
            continue;
          const targetType = this.cleanString(repair["target_type"]) === "section" ? "section" : "doormat";
          const issueId = this.cleanString(repair["issue_category"]);
          const doormatIndex = this.toPositiveInteger(repair["doormat_index"]);
          const sectionIndex = this.toPositiveInteger(repair["section_index"]);
          const target = targets.find((candidate) => candidate.targetType === targetType && candidate.issueId === issueId && candidate.doormatIndex === doormatIndex && (targetType === "doormat" || candidate.sectionIndex === sectionIndex));
          if (!target)
            continue;
          if (target.missingEvidence && this.hasUsableIssueText(repair["evidence"]))
            target.issue["evidence"] = this.cleanString(repair["evidence"]);
          if (target.missingRecommendation && this.hasUsableIssueText(repair["recommendation"]))
            target.issue["recommendation"] = this.cleanString(repair["recommendation"]);
        }
      } catch (error) {
        console.warn("[Doormat analysis] Targeted issue-field repair failed.", error);
      }
      for (const target of targets) {
        if (!this.hasUsableIssueText(target.issue["evidence"]))
          target.issue["evidence"] = "No AI evidence was received.";
        if (!this.hasUsableIssueText(target.issue["recommendation"]))
          target.issue["recommendation"] = "No AI recommendation was received.";
      }
      return JSON.stringify(root);
    });
  }
  hasUsableIssueText(value) {
    const text = this.cleanString(value);
    return !!text && !/^(?:[-\u2013\u2014]+|n\/?a|not applicable|null|undefined)$/i.test(text);
  }
  normalizeIssueCategoryKey(value) {
    return this.cleanString(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "");
  }
  validateIssues(issues, taxonomyIds, location, errors) {
    for (const rawIssue of issues) {
      const issue = this.asRecord(rawIssue);
      if (!issue) {
        errors.push(`${location} contains a non-object issue.`);
        continue;
      }
      const issueId = this.cleanString(issue["issue_category"]);
      if (!issueId || !taxonomyIds.has(issueId))
        errors.push(`${location} uses an unknown issue category: ${issueId || "(empty)"}.`);
      if (!this.cleanString(issue["description"]))
        errors.push(`${location} ${issueId || "issue"} is missing a description.`);
      if (!this.cleanString(issue["evidence"]))
        errors.push(`${location} ${issueId || "issue"} is missing evidence.`);
      if (!this.cleanString(issue["recommendation"]))
        errors.push(`${location} ${issueId || "issue"} is missing a recommendation.`);
      if (!this.normalizeSeverity(issue["severity"]))
        errors.push(`${location} ${issueId || "issue"} has an invalid severity.`);
    }
  }
  getRequiredDecisionIds(taxonomy) {
    return this.asArray(taxonomy.required_per_doormat_issue_decisions?.issue_ids).map((value) => this.cleanString(value)).filter(Boolean);
  }
  toFinding(issue, taxonomyById, summary, doormatIndex, affectedDoormatIndexes, destinationElements, destinationSurfaces) {
    const issueId = this.cleanString(issue["issue_category"]);
    const taxonomy = taxonomyById.get(issueId);
    if (!issueId || !taxonomy || LOCALLY_DERIVED_ISSUE_IDS.has(issueId) || !this.isReportableModelIssue(issueId, issue, summary, destinationSurfaces.get(doormatIndex ?? 0)))
      return null;
    const severity = this.normalizeSeverity(issue["severity"] ?? taxonomy.severity);
    if (!severity)
      return null;
    return {
      issueId,
      severity,
      rowType: doormatIndex ? "doormat" : "section",
      doormatIndex,
      affectedDoormatIndexes,
      sectionIndex: summary?.sectionIndex ?? 0,
      sectionTitle: summary?.sectionTitle ?? "",
      issue: this.cleanString(taxonomy.label) || issueId,
      evidence: this.expandDestinationEvidence(this.cleanString(issue["evidence"]) || this.cleanString(issue["description"]), doormatIndex, destinationElements),
      recommendation: this.cleanString(issue["recommendation"]) || this.cleanString(taxonomy.recommendation),
      source: "model",
      include: typeof issue["include"] === "boolean" ? issue["include"] : true
    };
  }
  getDestinationElements(payload) {
    const result = /* @__PURE__ */ new Map();
    for (const rawDoormat of this.asArray(payload["doormats"])) {
      const doormat = this.asRecord(rawDoormat);
      const index = this.toPositiveInteger(doormat?.["doormatIndex"]);
      const context = this.asRecord(doormat?.["destinationContext"]);
      if (!index || !context)
        continue;
      const elements = /* @__PURE__ */ new Map();
      for (const rawElement of this.asArray(context["elements"])) {
        const element = this.asRecord(rawElement);
        const id = this.cleanString(element?.["id"]);
        const text = this.cleanString(element?.["text"]);
        if (id && text)
          elements.set(id, text);
      }
      result.set(index, elements);
    }
    return result;
  }
  getDestinationSurfaces(payload) {
    const result = /* @__PURE__ */ new Map();
    for (const rawDoormat of this.asArray(payload["doormats"])) {
      const doormat = this.asRecord(rawDoormat);
      const index = this.toPositiveInteger(doormat?.["doormatIndex"]);
      if (!index)
        continue;
      result.set(index, {
        title: this.cleanString(doormat?.["destinationPageTitle"]),
        heading: this.cleanString(doormat?.["destinationPageHeading"])
      });
    }
    return result;
  }
  isReportableModelIssue(issueId, issue, summary, destination) {
    const details = this.asRecord(issue["evidence_details"]);
    if (issueId === "description-lacks-clarity") {
      const phrase = this.cleanText(details?.["unclear_phrase"]);
      const explanation = this.cleanText(details?.["ambiguity_explanation"]);
      return !!summary?.description && !!phrase && !!explanation && summary.description.toLowerCase().includes(phrase.toLowerCase());
    }
    if (issueId === "description-list-punctuation-ambiguity") {
      const span = this.cleanText(details?.["ambiguous_span"]);
      const firstReading = this.cleanText(details?.["first_possible_reading"]);
      const secondReading = this.cleanText(details?.["second_possible_reading"]);
      return !!summary?.description && !!span && !!firstReading && !!secondReading && firstReading.toLowerCase() !== secondReading.toLowerCase() && summary.description.toLowerCase().includes(span.toLowerCase());
    }
    if (issueId === "misdirected-link" && summary && destination && this.hasEquivalentDestinationSurface(summary, destination.heading, destination.title))
      return false;
    if ((issueId === "enhancement-label-not-needed" || issueId === "description-lacks-clarity") && summary) {
      const visible = [summary.linkText, summary.description, summary.rawItemText, ...summary.labels].join(" ");
      const issueText = [issue["description"], issue["evidence"], issue["recommendation"], JSON.stringify(details ?? {})].join(" ");
      const lifecycle = /\b(?:closed|archived|inactive|expired|ended|replaced|formerly|no longer available|new|updated|ferme|archive|expire|termine|remplace|anciennement|plus disponible|nouveau|nouvelle|mis a jour)\b/i;
      if (lifecycle.test(visible) && lifecycle.test(issueText) && /\b(?:destination|title|h1|heading|label|status)\b/i.test(issueText))
        return false;
    }
    return true;
  }
  expandDestinationEvidence(evidence, doormatIndex, destinationElements) {
    if (!evidence || !doormatIndex)
      return evidence;
    const elements = destinationElements.get(doormatIndex);
    if (!elements?.size)
      return evidence;
    return evidence.replace(/\b(?:intro|h2|doormat)-[1-9][0-9]*\b/g, (id) => {
      const text = elements.get(id);
      if (!text)
        return id;
      const excerpt = text.length > 160 ? `${text.slice(0, 157)}\u2026` : text;
      return `${id} (\u201C${excerpt}\u201D)`;
    });
  }
  suppressGeneratedPlaceholderContentGaps(findings, summaries) {
    const placeholderIndexes = new Set(summaries.filter((summary) => summary.hasGeneratedDescriptionPlaceholder).map((summary) => summary.index));
    if (!placeholderIndexes.size)
      return findings;
    return findings.filter((finding) => finding.issueId !== "description-missing-needed-information" || !finding.doormatIndex || !placeholderIndexes.has(finding.doormatIndex));
  }
  mergeFindings(deterministic, model) {
    const merged = [...deterministic];
    const identities = new Set(merged.map((finding) => this.findingIdentity(finding)));
    for (const finding of model) {
      const identity = this.findingIdentity(finding);
      if (identities.has(identity))
        continue;
      identities.add(identity);
      merged.push(finding);
    }
    return merged;
  }
  findingIdentity(finding) {
    return `${finding.rowType}|${finding.sectionIndex}|${finding.doormatIndex ?? ""}|${finding.issueId}`;
  }
  resolveDestinationUrl(href, pageUrl) {
    if (!href || href.startsWith("#"))
      return null;
    try {
      const resolved = new URL(href, pageUrl || "https://www.canada.ca");
      return resolved.protocol === "https:" || resolved.protocol === "http:" ? resolved.toString() : null;
    } catch (e) {
      return null;
    }
  }
  buildReport(sourceHtml, issues, model, usedLocalFallback = false, failedModelSectionIndexes = [], counterpartHash, summaries = []) {
    return {
      usedLocalFallback,
      partialModelFallback: !usedLocalFallback && failedModelSectionIndexes.length > 0,
      failedModelSectionIndexes,
      analyzedHtmlHash: hashString(sourceHtml),
      analyzedCounterpartHtmlHash: counterpartHash,
      analyzedDoormats: summaries.map(({ href, index, sectionIndex, sectionItemIndex }) => ({ href, index, sectionIndex, sectionItemIndex })),
      analyzedAt: (/* @__PURE__ */ new Date()).toISOString(),
      model,
      issues: this.cloneFindings(issues).map((issue, index) => __spreadProps(__spreadValues({}, issue), { translationId: String(index + 1) }))
    };
  }
  beginAnalysisRun(path) {
    const runId = (this.translationRunIds.get(path) ?? 0) + 1;
    this.translationRunIds.set(path, runId);
    this.setFrenchTranslationStatus(path, runId, "idle");
    return runId;
  }
  publishReports(reports) {
    return __async(this, null, function* () {
      if (reports.some(({ path, runId }) => this.translationRunIds.get(path) !== runId)) {
        throw new Error(this.translate.instant("problems.doormats.analysisSuperseded"));
      }
      if (!this.projectState.setDoormatIssuesReports(reports))
        throw new Error(this.translate.instant("problems.doormats.saveError"));
      yield this.persistProject();
      for (const { path, report, runId } of reports) {
        if (this.translationRunIds.get(path) !== runId)
          continue;
        if (report.usedLocalFallback)
          this.setFrenchTranslationStatus(path, runId, "complete");
        else
          this.requestFrenchTranslation(path, report, runId);
      }
    });
  }
  persistProject() {
    return __async(this, null, function* () {
      if (!(yield this.projectState.saveProject())) {
        throw new Error(this.translate.instant("problems.doormats.saveError"));
      }
    });
  }
  requestFrenchTranslation(pagePath, report, translationRunId) {
    const items = report.issues.filter((issue) => issue.source !== "deterministic" && !!issue.translationId).map((issue) => ({
      translation_id: issue.translationId,
      issue: this.cleanString(issue.issue),
      evidence: this.cleanString(issue.evidence),
      recommendation: this.cleanString(issue.recommendation)
    }));
    if (!items.length) {
      this.setFrenchTranslationStatus(pagePath, translationRunId, "complete");
      return;
    }
    this.setFrenchTranslationStatus(pagePath, translationRunId, "pending");
    void this.translateFrenchIssues(pagePath, report, items, translationRunId).catch((error) => {
      console.warn("Unable to translate doormat issues into French.", error);
      this.setFrenchTranslationStatus(pagePath, translationRunId, "failed");
    });
  }
  translateFrenchIssues(pagePath, report, items, translationRunId) {
    return __async(this, null, function* () {
      const translationPrompt = [
        "Translate only the issue, evidence, and recommendation values in the supplied JSON from English into Canadian French.",
        'Return only valid JSON with this exact shape: {"items":[{"translation_id":"1","issue":"...","evidence":"...","recommendation":"..."}]}.',
        "Preserve every translation_id exactly. Do not add, remove, combine, split, or reorder items.",
        "Preserve HTML, URLs, code, placeholders, CSS classes, ARIA attributes, identifiers, and quoted source text exactly."
      ].join(" ");
      const response = yield this.openRouter.sendMessages(this.buildMessages(translationPrompt, JSON.stringify({ target_language: "fr-CA", items })), AI_ALERT_TRANSLATION_MODEL, 0, "paid", "doormat report translation / fr");
      const translatedIssues = this.parseFrenchTranslations(response.choices?.[0]?.message?.content ?? "", items);
      if (translatedIssues.length !== items.length || this.translationRunIds.get(pagePath) !== translationRunId) {
        this.setFrenchTranslationStatus(pagePath, translationRunId, "failed");
        return;
      }
      const current = this.projectState.getDoormatIssuesReport(pagePath);
      if (current?.analyzedAt !== report.analyzedAt || current?.analyzedHtmlHash !== report.analyzedHtmlHash) {
        this.setFrenchTranslationStatus(pagePath, translationRunId, "failed");
        return;
      }
      this.projectState.setDoormatIssuesReport(pagePath, __spreadProps(__spreadValues({}, current), {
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
    });
  }
  parseFrenchTranslations(responseText, expectedItems) {
    const root = this.asRecord(this.parseJson(responseText));
    const expectedById = new Map(expectedItems.map((item) => [item.translation_id, item]));
    const seen = /* @__PURE__ */ new Set();
    const translations = [];
    for (const rawItem of this.asArray(root?.["items"])) {
      const item = this.asRecord(rawItem);
      const translationId = this.cleanString(item?.["translation_id"]);
      const expected = expectedById.get(translationId);
      if (!item || !expected || seen.has(translationId))
        continue;
      const issue = this.cleanString(item["issue"]);
      const evidence = this.cleanString(item["evidence"]);
      const recommendation = this.cleanString(item["recommendation"]);
      if (!issue || !evidence || !recommendation)
        continue;
      if (!this.preservesProtectedTokens(expected.issue, issue) || !this.preservesProtectedTokens(expected.evidence, evidence) || !this.preservesProtectedTokens(expected.recommendation, recommendation))
        continue;
      seen.add(translationId);
      translations.push({ translationId, issue, evidence, recommendation });
    }
    return translations;
  }
  setFrenchTranslationStatus(pagePath, runId, status) {
    if (this.translationRunIds.get(pagePath) !== runId)
      return;
    this.frenchTranslationStates.update((states) => __spreadProps(__spreadValues({}, states), { [pagePath]: { runId, status } }));
  }
  preservesProtectedTokens(source, translation) {
    const protectedTokens = source.match(/<\/?[^>]+>|https?:\/\/[^\s"'<>]+|\{\{[^}]+\}\}|`[^`]+`|\b(?:aria|wb)-[a-z0-9_-]+\b|\b(?:intro|h2|doormat)-[1-9][0-9]*\b/gi) ?? [];
    return protectedTokens.every((token) => translation.includes(token));
  }
  parseJson(value) {
    const stripped = value.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    try {
      return JSON.parse(stripped);
    } catch (e) {
      const objectMatch = stripped.match(/\{[\s\S]*\}/);
      if (!objectMatch)
        return null;
      try {
        return JSON.parse(objectMatch[0]);
      } catch (e2) {
        return null;
      }
    }
  }
  normalizeSeverity(value) {
    const normalized = this.cleanString(value).toLowerCase();
    if (normalized === "high")
      return "High";
    if (normalized === "medium")
      return "Medium";
    if (normalized === "low")
      return "Low";
    return null;
  }
  asRecord(value) {
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  }
  asArray(value) {
    return Array.isArray(value) ? value : [];
  }
  toPositiveInteger(value) {
    const number = Number(value);
    return Number.isInteger(number) && number > 0 ? number : null;
  }
  cleanString(value) {
    return typeof value === "string" ? value.trim() : "";
  }
  cleanText(value) {
    return this.cleanString(value).replace(/\s+/g, " ");
  }
  cloneFindings(findings) {
    return findings.map((finding) => __spreadProps(__spreadValues({}, finding), {
      affectedDoormatIndexes: [...finding.affectedDoormatIndexes],
      evidenceItems: finding.evidenceItems?.map((item) => __spreadProps(__spreadValues({}, item), { metricParts: item.metricParts.map((part) => __spreadValues({}, part)) }))
    }));
  }
  static \u0275fac = function DoormatAnalysisService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DoormatAnalysisService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DoormatAnalysisService, factory: _DoormatAnalysisService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoormatAnalysisService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/common/prompts/examples-alert-rewrite.ts
var AlertRewriteExamples = [
  {
    id: "ex-001",
    tags: ["housing", "gst", "rebate", "legislation", "policy-update", "missing-heading"],
    purposeTags: ["policy-caveat", "legislative-update", "missing-heading", "remove-boilerplate"],
    criteria: ["C2_too_wordy", "C4_missing_heading", "C7_too_vague"],
    egHeading: "Rebate details may change",
    egText: "The details provided on this rebate are based on proposed legislation and may change.",
    egHtml: '<section class="alert alert-info"><h2 class="h3">Rebate details may change</h2><p>The details provided on this rebate are based on proposed legislation and may change.</p></section>',
    notes: "Adds a descriptive heading, removes update/link boilerplate, and keeps the core policy caveat short and clear."
  },
  {
    id: "ex-002",
    tags: ["tax", "slips", "filing", "cra-account", "action-required"],
    purposeTags: ["action-required", "account-service", "remove-process-detail", "replace-vague-heading"],
    criteria: ["C1_missing_next_step", "C2_too_wordy"],
    egHeading: "Finding your tax slips",
    egText: "If you do not see a tax slip in your CRA account when you file your 2024 tax return, use the slip provided by your issuer (such as your employer or financial institution).",
    egHtml: '<section class="alert alert-info"><h2 class="h3">Finding your tax slips</h2><p>If you do not see a tax slip in your CRA account when you file your 2024 tax return, use the slip provided by your issuer (such as your employer or financial institution).</p></section>',
    notes: "Replaces a vague process heading with a descriptive one, removes process detail, and gives a direct next step."
  },
  {
    id: "ex-003",
    tags: ["wildfire", "disaster-support", "benefits", "tax-affairs"],
    purposeTags: ["support-info", "keep-support-link"],
    criteria: [],
    egHeading: "Support for Canadians affected by wildfires",
    egText: "If you've been impacted by wildfires, visit our disaster support page for information on managing your taxes and accessing benefit and credit payments during and after a disaster.",
    egHtml: `<section class="alert alert-info"><h2 class="h3">Support for Canadians affected by wildfires</h2><p>If you've been impacted by wildfires, visit our <a href="https://www.canada.ca/en/revenue-agency/corporate/about-canada-revenue-agency-cra/managing-tax-affairs-during-after-disaster.html">disaster support page</a> for information on managing your taxes and accessing benefit and credit payments during and after a disaster.</p></section>`,
    egLinks: [
      {
        id: "L1",
        text: "disaster support page",
        href: "https://www.canada.ca/en/revenue-agency/corporate/about-canada-revenue-agency-cra/managing-tax-affairs-during-after-disaster.html"
      }
    ],
    notes: "Shows a complete support alert with a descriptive heading, visible content, and one clear service link."
  },
  {
    id: "ex-004",
    tags: ["business", "tariffs", "tax-relief", "support"],
    purposeTags: ["support-info", "missing-source-context", "standalone-action-link"],
    criteria: ["C4_missing_heading", "C7_too_vague"],
    egHeading: "Support for businesses in response to tariffs",
    egText: "Find the CRA's latest tariff-related tax relief measures and support for businesses.",
    egHtml: `<section class="alert alert-info"><h2 class="h3">Support for businesses in response to tariffs</h2><p>Find the CRA's latest tariff-related <a href="https://www.canada.ca/en/revenue-agency/services/support-difficult-situations/tax-relief-businesses-tariffs.html">tax relief measures and support for businesses</a>.</p></section>`,
    egLinks: [
      {
        id: "L1",
        text: "tax relief measures and support for businesses",
        href: "https://www.canada.ca/en/revenue-agency/services/support-difficult-situations/tax-relief-businesses-tariffs.html"
      }
    ],
    notes: "Original source text is unavailable. Shows a complete support alert with a descriptive heading and one service link."
  },
  {
    id: "ex-005",
    tags: ["luxury-tax", "aircraft", "vessels", "legislation", "date-sensitive"],
    purposeTags: ["legislative-update", "date-sensitive", "remove-secondary-link", "reference-link"],
    criteria: ["C2_too_wordy", "C7_too_vague"],
    egHeading: "Removal of the luxury tax on sales of aircraft and vessels",
    egText: "The Government of Canada has proposed legislation to remove the luxury tax on sales of aircraft and vessels as of November 5, 2025. For more information: Notice LTN5, Luxury tax not payable on subject aircraft and subject vessels",
    egHtml: '<section class="alert alert-info"><h2 class="h3">Removal of the luxury tax on sales of aircraft and vessels</h2><p>The Government of Canada has proposed legislation to remove the luxury tax on sales of aircraft and vessels as of November 5, 2025.</p><p>For more information: <a href="https://www.canada.ca/content/canadasite/en/revenue-agency/services/forms-publications/publications/ltn5/ltn5-luxury-tax-not-payable-subject-aircraft-and-vessels.html">Notice LTN5, Luxury tax not payable on subject aircraft and subject vessels</a></p></section>',
    egLinks: [
      {
        id: "L2",
        text: "Notice LTN5, Luxury tax not payable on subject aircraft and subject vessels",
        href: "https://www.canada.ca/content/canadasite/en/revenue-agency/services/forms-publications/publications/ltn5/ltn5-luxury-tax-not-payable-subject-aircraft-and-vessels.html"
      }
    ],
    notes: "Shortens a legislative update, explains the current impact, removes a secondary background link, and keeps one primary reference link."
  },
  {
    id: "ex-006",
    tags: ["business", "gst", "hst", "access-code", "cra-account", "filing"],
    purposeTags: ["account-service", "action-required", "standalone-action-link", "missing-heading"],
    criteria: ["C1_missing_next_step", "C4_missing_heading"],
    egHeading: "Get your access code in your CRA account",
    egText: "Business owners can get their GST/HST access code in their CRA account (My Business Account). How to get an access code",
    egHtml: '<section class="alert alert-info"><h2 class="h3">Get your access code in your CRA account</h2><p>Business owners can get their GST/HST access code in their CRA account (My Business Account).</p><p><a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/file-gst-hst-return/how-file/get-gst-hst-access-code.html#hw_gt">How to get an access code</a></p></section>',
    egLinks: [
      {
        id: "L1",
        text: "How to get an access code",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/file-gst-hst-return/how-file/get-gst-hst-access-code.html#hw_gt"
      }
    ],
    notes: "Adds a task-oriented heading and uses a standalone action-link paragraph without extra lead-in text."
  },
  {
    id: "ex-007",
    tags: ["postal-service", "labour-disruption", "service-update", "mail-service"],
    purposeTags: ["service-update", "status-change", "remove-secondary-link", "shorten-alert"],
    criteria: ["C2_too_wordy", "C7_too_vague"],
    egHeading: "Canada Post strike paused",
    egText: "Canada Post has reached tentative agreements with its union. Mail service has resumed.",
    egHtml: '<section class="alert alert-warning"><h2 class="h3">Canada Post strike paused</h2><p>Canada Post has reached tentative agreements with its union. Mail service has resumed.</p></section>',
    egLinks: [],
    notes: "Shortens a resolved labour-disruption status update and removes a secondary background link because the current service status is stated directly."
  },
  {
    id: "ex-008",
    tags: ["dtc", "disability-tax-credit", "processing-delay", "form-t2201", "service-standard"],
    purposeTags: ["service-delay", "action-required", "standalone-action-link", "remove-secondary-link"],
    criteria: ["C1_missing_next_step", "C4_missing_heading"],
    egHeading: "DTC processing delay",
    egText: "The CRA is experiencing delays in processing Form T2201 Disability Tax Credit Certificate. Check CRA processing times",
    egHtml: '<section class="alert alert-warning"><h2 class="h3">DTC processing delay</h2><p>The CRA is experiencing delays in processing Form T2201 Disability Tax Credit Certificate.</p><p><a href="https://www.canada.ca/en/revenue-agency/corporate/contact-information/check-cra-processing-times.html">Check CRA processing times</a>.</p></section>',
    egLinks: [
      {
        id: "L1",
        text: "Check CRA processing times",
        href: "https://www.canada.ca/en/revenue-agency/corporate/contact-information/check-cra-processing-times.html"
      }
    ],
    notes: "Uses a warning alert for a service delay and provides one clear standalone action link while removing secondary account-status detail."
  },
  {
    id: "ex-009",
    tags: ["benefits", "gst", "hst", "groceries", "essentials", "payment", "date-sensitive"],
    purposeTags: ["benefit-change", "date-sensitive", "multiple-detail-links", "new-program"],
    criteria: ["C1_missing_next_step", "C2_too_wordy"],
    egHeading: "New Canada Groceries and Essentials Benefit",
    egText: "The Canada Groceries and Essentials Benefit will replace the GST/HST credit in July 2026. An additional one-time GST/HST credit top-up payment will be issued starting on June 5, 2026 to recipients who qualify. For details: Groceries and Essentials benefit One-time GST/HST payment",
    egHtml: '<section class="alert alert-info"><h2 class="h3">New Canada Groceries and Essentials Benefit</h2><p>The Canada Groceries and Essentials Benefit will replace the GST/HST credit in July 2026. An additional one-time GST/HST credit top-up payment will be issued starting on June 5, 2026 to recipients who qualify.</p><p>For details:</p><ul class="list-unstyled"><li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html">Groceries and Essentials benefit</a></li><li><a href="https://www.canada.ca/en/revenue-agency/services/child-family-benefits/gst-hst-credit/how-much/one-time-top-up.html">One-time GST/HST payment</a></li></ul></section>',
    egLinks: [
      {
        id: "L1",
        text: "Groceries and Essentials benefit",
        href: "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html"
      },
      {
        id: "L2",
        text: "One-time GST/HST payment",
        href: "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/gst-hst-credit/how-much/one-time-top-up.html"
      }
    ],
    notes: "Keeps the alert short while using an unstyled list for two necessary final detail links after one lead-in paragraph."
  },
  {
    id: "ex-010",
    tags: ["benefits", "disinformation", "fraud-awareness", "payments", "official-sources"],
    purposeTags: ["fraud-warning", "correction", "official-source-warning", "missing-heading"],
    criteria: ["C4_missing_heading", "C7_too_vague"],
    egHeading: "Beware of false information online",
    egText: "There is false information online about a new one-time payment of $680 from the Government of Canada. This payment does not exist. To avoid disinformation about any benefits or payments, always check official government web pages.",
    egHtml: '<section class="alert alert-warning"><h2 class="h3">Beware of false information online</h2><p>There is false information online about a new one-time payment of $680 from the Government of Canada. This payment does not exist. To avoid disinformation about any benefits or payments, always check official government web pages.</p></section>',
    egLinks: [],
    notes: "Uses a warning alert for disinformation, adds a descriptive heading, and states the correction directly."
  },
  {
    id: "ex-011",
    tags: ["business", "registration", "business-number", "program-account", "service-change", "date-sensitive"],
    purposeTags: ["service-change", "date-sensitive", "action-required", "standalone-action-link"],
    criteria: ["C1_missing_next_step", "C4_missing_heading"],
    egHeading: "Business registration by phone is ending",
    egText: "As of November 5, 2026, you can no longer register a business number (BN) or CRA program account by phone. You must register using Business Registration Online (BRO). Learn more: Business registration online",
    egHtml: '<section class="alert alert-warning"><h2 class="h3">Business registration by phone is ending</h2><p>As of November 5, 2026, you can no longer register a business number (BN) or CRA program account by phone. You must register using Business Registration Online (BRO).</p><p>Learn more: <a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/business-registration/business-number-program-account/how-register/resident.html">Business registration online</a></p></section>',
    egLinks: [
      {
        id: "L1",
        text: "Business registration online",
        href: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/business-registration/business-number-program-account/how-register/resident.html"
      }
    ],
    notes: "Uses a warning alert for a service-channel change and gives the required online next step with one primary link."
  },
  {
    id: "ex-012",
    tags: ["excise-tax", "fuel", "legislation", "rates", "technical-information"],
    purposeTags: ["legislative-update", "technical-notice", "remove-secondary-link", "standalone-action-link"],
    criteria: ["C1_missing_next_step", "C4_missing_heading"],
    egText: "The Government of Canada intends to reduce the excise tax rates on some types of fuel. Review the proposed excise tax rates",
    egHtml: '<section class="alert alert-info"><p>The Government of Canada intends to reduce the excise tax rates on some types of fuel.</p><p><a href="https://www.canada.ca/content/canadasite/en/revenue-agency/services/tax/technical-information/excise-taxes-special-levies/excise-taxes-special-levies-notices/etsl82-proposed-temporary-rate-reductions-excise-tax-on-certain-types-fuel.html">Review the proposed excise tax rates</a></p></section>',
    egLinks: [
      {
        id: "L2",
        text: "Review the proposed excise tax rates",
        href: "https://www.canada.ca/content/canadasite/en/revenue-agency/services/tax/technical-information/excise-taxes-special-levies/excise-taxes-special-levies-notices/etsl82-proposed-temporary-rate-reductions-excise-tax-on-certain-types-fuel.html"
      }
    ],
    notes: "Uses concise legislative-update wording, removes a secondary announcement link, and keeps a separate action-link paragraph for the technical notice."
  },
  {
    id: "ex-013",
    tags: ["tax-return", "filing", "cra-account", "online-services", "action-required"],
    purposeTags: ["online-service", "action-required", "duplicate-link-cleanup", "standalone-action-link"],
    criteria: ["C1_missing_next_step", "C4_missing_heading"],
    egHeading: "File your return online with your CRA Account",
    egText: "You can file your tax return online using your CRA account. Sign in or register for a CRA Account",
    egHtml: '<section class="alert alert-info"><h2 class="h3">File your return online with your CRA Account</h2><p>You can file your tax return online using your CRA account.</p><p>Sign in or register for a <a href="https://www.canada.ca/content/canadasite/en/revenue-agency/services/e-services/represent-a-client.html">CRA Account</a>.</p></section>',
    egLinks: [
      {
        id: "L1",
        text: "CRA Account",
        href: "https://www.canada.ca/content/canadasite/en/revenue-agency/services/e-services/represent-a-client.html"
      }
    ],
    notes: "Gives a direct filing action and consolidates repeated sign-in links into one standalone account action link."
  }
];

export {
  removeAlertRewritePlacementReviewNotices,
  getExpectedAlertHeadingTag,
  countStructurallyStandaloneLinks,
  getReportableAlerts,
  getReportableAlertsFromHtml,
  coerceInteractiveResultLeadIns,
  AlertContextService,
  MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_KEY,
  MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_ATTRIBUTE,
  MISSING_DOORMAT_DESCRIPTION_PLACEHOLDER_VALUE,
  MISSING_FEATURE_DESCRIPTION_PLACEHOLDER_VALUE,
  DOORMAT_SEVERITY_RANK,
  getDoormatIssueI18nKey,
  getDoormatEvidenceI18nKey,
  getDoormatRecommendationI18nKey,
  computeDoormatMaxSeverity,
  DoormatService,
  extractIntroductionParagraphs,
  DoormatAnalysisService,
  AlertRewriteExamples
};
//# sourceMappingURL=chunk-AEDZD6TH.js.map
