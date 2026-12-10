import {
  Injectable,
  TranslateService,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-MB4XCYRB.js";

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
  if (!block || block.querySelectorAll("a").length !== 1)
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

// src/app/common/prompts/alert-rewrite.examples.ts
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
  AlertRewriteExamples
};
//# sourceMappingURL=chunk-2KR33MXO.js.map
