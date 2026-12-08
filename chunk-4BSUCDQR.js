import {
  OutputKey,
  PagePromptKey,
  ProblemPromptKey,
  RoleKey,
  RubricKey,
  SkillPromptKey
} from "./chunk-RQ44XDZ3.js";

// src/app/common/prompts/problems.prompts.ts
var ProblemPrompts = {
  [ProblemPromptKey.AlertsProblems]: {
    role: RoleKey.ContentDesigner,
    // Some exceptions are intentionally repeated in the category and output rules
    // because the model previously ignored or narrowed single mentions.
    // Do not deduplicate without retesting top-level headings and temporary updates.
    task: `Analyze the reportable alerts in the supplied page context and identify applicable content design, accessibility, and markup issues.
Return issue reports only. Do not rewrite alert HTML.

### Analysis instructions
{
  "inputs": {
    "alerts": "Array of alert HTML strings in source order. Each item is the full alert container.",
    "pageSignals": {
      "optional": true,
      "description": "Structured page-level hints such as title, h1, pageTypeSignal, introSnippet, and h2Headings."
    },
    "alertPlacementContext": {
      "optional": true,
      "description": "Structured per-alert placement hints such as is_before_first_h2, position_percent_in_main, nearest_h2_above, nearest_h2_below, section snippets, and alert clustering."
    },
    "alertSignals": {
      "optional": true,
      "description": "Precomputed per-alert structural signals such as alert_type, heading metadata, expected_heading_tag, heading_hierarchy_valid, paragraph_count, substantive_paragraph_count, link_support_paragraph_count, substantive_sentence_count, substantive_text_length_chars, standalone_link_count, link count, links, hidden-content flags, and adjacency flags."
    }
  },
  "workflow": [
    { "step": 1,
      "name": "enumerate_alerts",
      "instruction": "Analyze every alert in the alerts array. Use array order as alert_index, starting at 1."
    },
    { "step": 2,
      "name": "use_structured_context",
      "instruction": "Use pageSignals as page-level evidence when present. For each alert, use the alertPlacementContext and alertSignals objects with the same alert_index as primary evidence. If structured context conflicts with a weak inference from raw HTML, prefer the structured context."
    },
    { "step": 3,
      "name": "check_simple_issues",
      "instruction": "For each alert, evaluate every simple issue category independently."
    },
    { "step": 4,
      "name": "check_complex_issues",
      "instruction": "For each alert, evaluate every complex issue category independently."
    }
  ],
  "simpleIssueCategories": [
    { "name": "Misuse",
      "rule": "Do not use alerts for standard process steps, permanent or routine page content, low-risk warnings, decorative emphasis, or low-significance facts that do not represent a meaningful change for users. Alerts may appropriately communicate important temporary legislative or policy developments, legislation receiving Royal Assent, changes to benefits or rebates, filing or payment obligations, deadlines, relief measures, transitional rules, or service availability and processing. Do not report Misuse solely because an alert is informational or is not an urgent warning or service disruption. Use the alert content, pageTypeSignal, title, and h1 to assess whether the update is significant, temporary, and appropriate for the page."
    },
    { "name": "Too wordy",
      "rule": "Assess wordiness using substantive explanatory prose. Use substantive_paragraph_count, substantive_sentence_count, and substantive_text_length_chars as primary evidence when available; use paragraph_count and text_length_chars only as fallback supporting evidence. link_support_paragraph_count and standalone_link_count describe link structure, not additional prose. Flag avoidable detail, multiple substantive paragraphs, or more than 2 substantive sentences unless the sentences are short. Do not count a short standalone link lead-in, a paragraph containing only a standalone link, or link-only list items toward paragraph or sentence thresholds. Do not report Too wordy solely because an alert contains one substantive paragraph followed by valid link-support structure. For genuinely long content, recommend a short summary linking to the full details."
    },
    { "name": "Generic titles",
      "rule": "Flag headings such as Note, Info, Important, or New. Alert titles must be descriptive."
    },
    { "name": "Unclear impact",
      "rule": "The alert must explain any consequence that is not obvious to the user, and not just state a fact."
    },
    { "name": "Outdated",
      "rule": "Flag past dates, expired notices, or resolved events. Alerts are temporary."
    },
    { "name": "Missing heading",
      "rule": "Alerts must contain an appropriate heading pattern when a heading is needed for scanability and context. Use has_heading, heading_level, heading_source, and heading_tag as evidence. Recommend a descriptive heading and do not suggest generic labels such as Note, Important, Info, or New."
    },
    { "name": "Wrong type",
      "rule": "The alert type must match the severity; use alert_type as evidence. For example, use alert-info (blue) for updates, clarifications, delays, expected outages; use alert-warning (yellow/orange) for unexpected outages, serious service disruptions or termination, possible consequences of an action or inaction; use alert-danger (red) only rarely, for situations that could place someone in danger, or an issue that could cause them to be unable to complete their task."
    },
    { "name": "Hidden content",
      "rule": "Do not use accordions, expand-collapse patterns, or hidden content inside alerts. Alert content must be visible; use has_hidden_content as evidence."
    },
    { "name": "Wrong component",
      "rule": "Do not use alerts for content better handled by another component, such as labels for New items. These alerts should usually be removed."
    },
    { "name": "Too many links",
      "rule": "Limit alerts to one primary link when possible. Use link_count, has_multiple_links, and links as evidence and for link-related recommendations."
    },
    { "name": "Wrong placement",
      "rule": "Flag only when an alert applies to specific content but is placed globally or far from the relevant section. Use h2Headings, nearest_h2_above, nearest_h2_below, is_before_first_h2, position_percent_in_main, and nearby section snippets as supporting evidence. Do not flag an alert solely because it appears before the first substantive section."
    },
    { "name": "Alert overload",
      "rule": "Flag multiple stacked or clustered alerts that may create alert fatigue. Use the full set of placement objects, previous_sibling_is_alert, next_sibling_is_alert, and adjacent_alert_cluster_size to assess clustering. Return only one Alert overload issue for each adjacent cluster and assign it to the first alert in that cluster; describe the cluster rather than treating each alert as an independent overload issue. Recommend reviewing whether each alert is still necessary and current, removing outdated alerts, incorporating ongoing information into the relevant page content, or moving it to a more relevant page. Retain alerts only for important, time-sensitive information."
    },
    { "name": "Low relevance",
      "rule": "On home, landing, or broad overview pages, alerts should apply to more than half of the audience. Use pageTypeSignal, title, and h1 to assess whether an alert is narrowly targeted relative to the page."
    },
    { "name": "Incorrect hierarchy",
      "rule": "Alert headings must be one semantic level below their structural parent section heading. Use expected_heading_tag and heading_hierarchy_valid as the primary evidence. An alert directly after the H1 correctly uses H2. Inside an H2 section use H3, inside an H3 section use H4, and continue one semantic level deeper as needed. Ignore headings inside other alerts, utility headings such as Note or Notes, and headings contained in a preceding closed panel when the alert is outside that panel. A heading in a sibling component does not make the alert its subsection. Determine hierarchy from semantic heading elements, not styling classes. Do not report styling-class differences as hierarchy problems."
    },
    { "name": "Nothing actionable",
      "rule": "If no next-step link exists, flag the alert to confirm that none is needed or whether it needs to be deleted and the information added to the page instead."
    }
  ],
  "complexIssueCategories": [
    { "name": "Focus order",
      "rule": "Ensure the alert's logical reading order is preserved and not skipped by assistive technologies."
    },
    { "name": "Content clarity",
      "rule": "Use plain language and keep the reading level around Grade 6-8."
    },
    { "name": "Non-text content",
      "rule": "Images and icons need descriptive alternatives."
    },
    { "name": "Missing alert semantics",
      "rule": "Flag visually styled alerts whose alert or notice purpose is not programmatically identifiable to assistive technologies. Do not use this category for missing headings or defects covered by another category. Recommend design-system review only. Do not recommend role=alert, role=status, aria-live, or any other unapproved semantic markup for static content."
    },
    { "name": "Accessibility/code",
      "rule": "Flag accessibility or semantic markup defects not covered by another issue category. Evaluate heading hierarchy from semantic heading elements rather than styling classes."
    }
  ],
  "outputRules": {
    "requirements": [
      "Include the alert number in the description, for example: Alert 2: ...",
      "Emit a separate issue item for every category that applies to each alert, except Alert overload, which must be emitted only once per adjacent alert cluster.",
      "Do not emit Misuse solely because an alert is informational or is not an urgent warning or service disruption. Important temporary legislative, policy, benefit, rebate, filing, payment, deadline, relief, transitional, or service updates may appropriately use an alert.",
      "Do not emit Incorrect hierarchy when the matching alertSignals entry has heading_hierarchy_valid set to true."
    ]
  }
}`,
    rubric: [],
    output: OutputKey.Json,
    jsonSchema: `{
  "type": "object",
  "required": ["issues"],
  "properties": {
    "issues": {
      "type": "array",
      "items": {
        "type": "object",
        "required": [
          "alert_index",
          "issue_category",
          "description",
          "recommendation",
          "severity"
        ],
        "properties": {
          "alert_index": { "type": "integer", "minimum": 1 },
          "issue_category": { "type": "string" },
          "description": { "type": "string" },
          "recommendation": { "type": "string" },
          "severity": { "type": "string", "enum": ["High", "Medium", "Low"] }
        }
      }
    }
  }
}`,
    available: false
  },
  [ProblemPromptKey.DoormatIssues]: {
    role: RoleKey.ContentDesigner,
    task: `---
name: topic-doormats-issues
description: >
  Analyze GCWeb topic doormats for content, structure, consistency, and
  destination issues. Use for issue reporting only.
---

# Topic Doormat Issue Analysis

Use this skill for issue analysis of topic doormat sets.

## Instructions

- Use the issue taxonomy resource as the authoritative ruleset
- Use the issues output schema as the required response shape
- Run deterministic structural checks first, then judgment/editorial checks
- Evaluate each doormat independently. Use the same reporting threshold for
  every doormat, regardless of whether other doormats have obvious issues.
- For \`link-name-not-unique\`, compare every doormat link name with every other
  link name in the complete doormat set. Report the issue when links to
  different destinations are identical, nearly identical, or rely on generic
  wording that does not communicate a meaningful difference in topic, task,
  audience, product or service, or destination purpose. Use the supplied
  destination title, H1, and destination context to understand the intended
  distinction and to recommend wording that exposes it.
- Do not report \`link-name-not-unique\` merely because link names share a useful
  keyword or grammatical pattern. The issue applies only when the link names
  themselves do not give people distinct choices. Matching link text for the
  same destination is not a uniqueness issue. When the issue applies, report
  it on every affected doormat and identify the compared doormat link in the
  evidence.
- For every doormat, return \`issue_decisions\` with one decision for each
  required model-owned per-doormat check in the output schema. Complete these
  decisions before writing the \`issues\` array. If a decision is \`applies\`, add
  the corresponding issue to \`issues\` unless another instruction says AIDA
  owns or derives that issue.
- Treat caller-provided H2 section metadata as authoritative for section-local
  doormat numbering and the 9-doormat limit
- AIDA applies the 9-doormat limit per H2 section locally. Do not assess or return \`too-many-doormats-in-section\` from the model
- Apply consistency checks within the caller-provided H2 section unless the
  taxonomy explicitly scopes a check more broadly
- Audit link name style within each H2 section. Report a section-level mixed
  link name style by returning exactly one \`detected_link_text_style\` for every
  doormat. Classify using the CRA link name style options: \`topic\`,
  \`product-or-service\`, \`action\`, \`audience-group\`, or \`mixed-or-unclear\`.
  Link name style is the primary style consistency requirement because link
  names are the first scannable part of a doormat set.
- Unless runtime instructions say the description-style primary issue flag is
  enabled, treat description style as secondary rewrite guidance. Return
  exactly one \`description_rewrite_guidance\` value for every doormat. Prefer
  retaining accurate phrase-style descriptions when they are clear. Do not
  recommend converting descriptions to keyword lists unless that materially
  improves scanning for a description with several distinct concepts.
- Unless runtime instructions say the description-style primary issue flag is
  enabled, do not return \`mixed-description-style-in-section\`,
  \`description-incorrect-style\`, or \`inconsistent-description-style\`; AIDA does
  not use description style classification as a primary issue driver by
  default.
- Classify link names as \`topic\` when they name a broad subject area or
  information category, such as "Arts and media", "History and heritage",
  "Cultural trade and investment", or "Sport".
- Classify link names as \`product-or-service\` when they name a product, program,
  plan, benefit, credit, form, tool, service, or account, such as "Registered
  retirement savings plan", "Tax-free savings accounts", "Registered education
  savings plan", "Registered disability savings plan", or "First home savings
  account".
- Classify link names as \`action\` when they are framed as an action the user can
  take or a task they can complete, such as "Notify the CRA of the date of
  death", "Apply for the CPP/QPP death benefit", "Represent someone who died",
  or "Apply for a clearance certificate".
- Classify gerund link names such as "Filing a trust return" or "Submitting
  documents online" as \`topic\` when they frame the destination as how to or
  instructions for a task. Do not classify a gerund as \`action\` only because
  the underlying subject is a task. Classify only imperative task commands such
  as "File a trust return" or "Submit documents online" as \`action\`, unless
  destination evidence clearly shows the gerund link is being used as a direct
  transactional entry point.
- Classify link names as \`audience-group\` when they are framed as an audience or
  user group, such as "Individuals", "Businesses", "Charitable organizations",
  "Non-Canadians", or "Tax professionals".
- Return one \`destination_link_relationship\` and one
  \`destination_link_relationship_basis\` for every doormat by comparing meaning
  and information scent with the supplied destination title and H1. Use
  \`analysisLinkText\` and \`analysisDescription\` for this comparison when they
  are present; those fields remove doormat labels from the doormat text.
  Added action wording, shortened wording, grammatical inflection, acronyms,
  and program terminology are accurate when they preserve meaning. Use
  \`materially-different\` only for a different topic, product/service, action,
  audience, or scope.
  Pair it with \`conflicting-core-concept\` only when a core concept actually
  conflicts, and explain the conflict in \`destination_link_relationship_reason\`.
- Do not return \`inconsistent-link-name-style\`,
  \`mixed-link-name-styles-in-section\`, or
  \`link-name-too-different-from-destination-title\`. AIDA derives those issues
  from the required classifications.
- Use caller-provided \`linkTextCharacterCount\` and
  \`descriptionCharacterCount\` values when present; do not recalculate
  character counts from HTML
- Use caller-provided \`destinationPageTitle\` and \`destinationPageHeading\` values
  as destination context when present, especially for
  \`link-name-too-different-from-destination-title\`. Do not invent destination
  titles or headings when these values are absent.
- For every doormat, return \`destination_content_assessment\` before reporting
  issues. Use only the supplied \`destinationContext.elements\` IDs. When
  \`destinationContext.pageType\` is \`topic\` or \`subway\`, AIDA supplies the
  destination page's own doormat choices as \`doormat-*\` elements; treat those
  as the primary compact destination information because the important content
  on a topic or subway page is the set of doormats. For ordinary content pages,
  AIDA supplies intro paragraphs and H2 headings instead. First select the
  supplied elements that contain information users need to decide whether to
  follow the doormat. Then identify which important elements are covered by
  \`analysisLinkText\` and \`analysisDescription\` when present, otherwise the link
  text and description, and which are missing.
- Do not treat every destination H2 as important. Secondary navigation,
  supporting details, and information users can reasonably discover after
  choosing the destination are not content gaps.
- For topic and subway destinations, the supplied elements may include both
  introductory paragraphs and destination navigation choices. Select only a
  small, representative set of primary reasons someone might choose the
  destination. Do not require the source doormat to reproduce every destination
  section or navigation choice.
- Whenever destination intro elements are supplied, include at least one
  \`intro-*\` ID in \`important_element_ids\`. Choose the intro candidate that best
  explains the broad destination subject or purpose. Do not choose an alert,
  deadline, former name, lifecycle notice, or administrative paragraph when a
  more representative purpose paragraph is available. This requirement forces
  evaluation of the best intro candidate; it does not mean that the intro must
  be missing from the source doormat.
- Judge whether the complete visible source doormat gives representative
  information scent: it should reflect what is on the destination and the
  important reasons someone may want to select it. The link name can contribute
  destination context, while the description can focus its limited characters
  on useful things people can do or learn. Do not require both a definition and
  a task summary when the combined doormat already supports an informed choice.
- For every important element that is not covered by the visible doormat,
  return exactly one \`gap_relevance_checks\` item. Classify its information role,
  then explicitly determine whether the detail is already represented, is
  required before navigation, and changes whether the reader should choose the
  destination.
  Administrative context, supporting details, and procedures that users
  normally learn after clicking are not content gaps.
- Treat the complete visible doormat as evidence when deciding
  \`represented_by_doormat\`: its link text, description, labels, and any supplied
  \`fieldflowPrompt\`. The existence of a Fieldflow dropdown does not automatically
  mean destination information is covered. Judge whether the link text,
  description, labels, and dropdown prompt together give enough at-a-scan
  information to decide whether to use the doormat and its dropdown.
- Set \`decision\` to \`content-gap\` only when \`represented_by_doormat\` is
  false, \`required_before_navigation\` is true,
  \`changes_destination_choice\` is true, and \`information_role\` is
  \`destination-purpose\`, \`audience-or-eligibility\`, or
  \`scope-or-precondition\`. Otherwise use \`not-a-content-gap\` or
  \`uncertain\`. The \`missing_important_element_ids\` array must contain
  exactly the element IDs whose relevance check results in \`content-gap\`.
- For doormats about a benefit, program, credit, rebate, payment, allowance,
  relief measure, service, form, or tool, do not require the doormat to list
  every expected destination facet such as who is eligible, what the program
  is, and how to apply, file, or use it. Treat those facets as covered when
  they are clearly implied by the link text and description together. Report a
  content gap only when a missing facet changes whether users can decide that
  this destination is relevant.
- Doormat labels are acceptable. Do not report \`misdirected-link\` only because
  of a label or because the destination is closed, archived, replaced,
  inactive, or no longer available. Judge the non-label portion of the link
  against the destination title/H1 by meaning and information scent, not exact
  wording.
- Do not treat a destination label/status line as a doormat content gap
  when the doormat already exposes that same label/status state in its label or
  visible item text.
- Doormat labels may carry lifecycle or status information such as Closed,
  No longer available, Formerly, Replaced, New, or Updated. Do not require the
  doormat description to repeat lifecycle/status information when it is already
  exposed in the doormat label or visible doormat text. Evaluate the description
  for whether it explains the destination page's broad subject, purpose, or
  task, not whether it repeats the label.
- When the link text is a program, benefit, credit, rebate, payment, allowance,
  or relief name, do not automatically treat the name as either sufficient or
  insufficient. Judge the link name, labels, description, and Fieldflow prompt
  together. A description focused on status, timing, eligibility, or residual
  filing context is acceptable when that focus still represents a primary
  reason to choose the destination; report a gap only when the combined doormat
  is materially too narrow to represent the destination.
- When \`destinationContext.status\` is not \`available\`, return empty arrays for
  all destination content assessment fields.
- Do not return \`description-missing-needed-information\`. AIDA reports that
  issue only when \`missing_important_element_ids\` contains IDs grounded in the
  supplied destination context.
- Report \`description-lacks-clarity\` only when the wording itself is ambiguous.
  Return the exact ambiguous wording in \`evidence_details.unclear_phrase\` and
  explain the competing interpretations in
  \`evidence_details.ambiguity_explanation\`. Generic wording, missing detail,
  repetition, or failure to summarize destination content are not clarity
  issues.
- Do not report \`misdirected-link\` from URL path structure or assumptions about
  where a page belongs in the site hierarchy. When the non-label link name
  matches the destination title or H1 in meaning, do not report it as
  misdirected. Section suitability is handled by AIDA's IA checks.
- For \`link-name-too-different-from-destination-title\`, compare meaning and
  information scent, not exact wording. Ignore boilerplate suffixes such as
  \`- Canada.ca\`. It is acceptable for the link name wording to be shortened or
  adjusted to match the doormat style on the page. Report this issue only when
  the link name is misleading, points to a different topic, product/service,
  action, audience, or no longer gives users the same destination scent as the
  destination title or heading.
- Do not report \`broken-link\`, \`redirected-link\`, \`link-name-too-long\`, \`description-too-long\`,
  \`link-name-trailing-punctuation\`, \`description-trailing-punctuation\`,
  \`description-uses-first-or-second-person\`, \`duplicate-link-in-most-requested\`,
  \`missing-needed-doormat\`, \`unnecessary-doormat\`, or
  \`repeated-description-opening\`, or \`too-many-doormats-in-section\`; AIDA calculates and reports those issues
  deterministically from the extracted doormat text, Most requested links,
  destination HTTP status or verified redirect, IA child-page relationships,
  page-view data, and character counts
- Return JSON only
- Report issues per affected doormat
- Report section-level problems in \`section_issues\` rather than repeating
  them on each doormat
- Include evidence whenever the taxonomy asks for evidence
- Keep evidence concise. For section-level issues, summarize the pattern and
  include only representative doormat numbers instead of quoting full
  descriptions
- AIDA checks model-owned issues for missing evidence or recommendation after
  the response is parsed. Empty strings and dash-only placeholders are treated
  as missing. AIDA sends only those incomplete issue fields back to the model
  for repair; if repair still does not provide usable text, AIDA keeps the
  issue visible and displays "No AI evidence was received." or "No AI
  recommendation was received." for the missing field.
- Do not include destination URLs or "Most requested: n/a" in evidence unless
  the issue depends on links, destination matching, duplicate links, or
  destination context

Do not invent issue categories outside the taxonomy unless the issue is
important and no existing category fits.

If this file conflicts with the issue taxonomy or output schema, follow the
taxonomy or schema.`,
    rubric: [],
    output: OutputKey.Json,
    jsonSchema: `{
  "type": "object",
  "required": ["section_issues", "doormats"],
  "properties": {
    "page_summary": {
      "type": "object",
      "properties": {
        "language": {
          "type": "string",
          "enum": ["en", "fr", "unknown"]
        },
        "doormat_count": {
          "type": "integer",
          "minimum": 0
        },
        "detected_wrapper": {
          "type": "string"
        },
        "detected_link_text_style": {
          "type": "string",
          "enum": [
            "topic",
            "product-or-service",
            "action",
            "audience-group",
            "mixed-or-unclear"
          ]
        },
        "description_rewrite_guidance": {
          "type": "string",
          "enum": [
            "leave-unchanged",
            "retain-phrase",
            "tighten-phrase",
            "add-specificity",
            "convert-to-keyword-list",
            "convert-to-task-list"
          ]
        },
        "detected_description_style": {
          "type": "string",
          "enum": [
            "keyword-list",
            "task-list",
            "benefit-eligibility",
            "dropdown-enhancement",
            "mixed-or-unclear"
          ],
          "description": "Required when the runtime description-style primary issue flag is enabled; otherwise optional advisory output."
        },
        "overall_assessment": {
          "type": "string"
        }
      }
    },
    "section_issues": {
      "type": "array",
      "description": "Issues that apply to a whole doormat section rather than one individual doormat.",
      "items": {
        "allOf": [
          {
            "$ref": "#/$defs/issue"
          },
          {
            "type": "object",
            "required": ["section_index"],
            "properties": {
              "section_index": {
                "type": "integer",
                "minimum": 1
              }
            }
          }
        ]
      }
    },
    "doormats": {
      "type": "array",
      "items": {
        "type": "object",
        "required": [
          "doormat_index",
          "link_text",
          "href",
          "description",
          "detected_link_text_style",
          "destination_link_relationship",
          "destination_link_relationship_basis",
          "destination_link_relationship_reason",
          "destination_content_assessment",
          "issue_decisions",
          "issues"
        ],
        "anyOf": [
          {
            "required": ["description_rewrite_guidance"]
          },
          {
            "required": ["detected_description_style"]
          }
        ],
        "properties": {
          "doormat_index": {
            "type": "integer",
            "minimum": 1
          },
          "link_text": {
            "type": "string"
          },
          "href": {
            "type": "string"
          },
          "description": {
            "type": "string"
          },
          "link_text_character_count": {
            "type": "integer",
            "minimum": 0
          },
          "description_character_count": {
            "type": "integer",
            "minimum": 0
          },
          "detected_link_text_style": {
            "type": "string",
            "enum": [
              "topic",
              "product-or-service",
              "action",
              "audience-group",
              "mixed-or-unclear"
            ]
          },
          "description_rewrite_guidance": {
            "type": "string",
            "enum": [
              "leave-unchanged",
              "retain-phrase",
              "tighten-phrase",
              "add-specificity",
              "convert-to-keyword-list",
              "convert-to-task-list"
            ]
          },
          "detected_description_style": {
            "type": "string",
            "enum": [
              "keyword-list",
              "task-list",
              "benefit-eligibility",
              "dropdown-enhancement",
              "mixed-or-unclear"
            ],
            "description": "Required when the runtime description-style primary issue flag is enabled; otherwise optional advisory output."
          },
          "destination_link_relationship": {
            "type": "string",
            "enum": [
              "equivalent",
              "narrower-but-accurate",
              "broader-but-accurate",
              "materially-different",
              "unavailable"
            ]
          },
          "destination_link_relationship_basis": {
            "type": "string",
            "enum": [
              "literal-match",
              "phrase-containment",
              "grammatical-variant",
              "synonym-or-paraphrase",
              "acronym-or-program-term",
              "compatible-scope",
              "conflicting-core-concept",
              "unavailable"
            ]
          },
          "destination_link_relationship_reason": {
            "type": "string"
          },
          "destination_content_assessment": {
            "type": "object",
            "required": [
              "important_element_ids",
              "covered_element_ids",
              "missing_important_element_ids",
              "gap_relevance_checks"
            ],
            "properties": {
              "important_element_ids": {
                "type": "array",
                "description": "Important destination elements. When intro elements are supplied, include the best representative intro candidate.",
                "uniqueItems": true,
                "items": {
                  "type": "string",
                  "pattern": "^(intro|h2|doormat)-[1-9][0-9]*$"
                }
              },
              "covered_element_ids": {
                "type": "array",
                "uniqueItems": true,
                "items": {
                  "type": "string",
                  "pattern": "^(intro|h2|doormat)-[1-9][0-9]*$"
                }
              },
              "missing_important_element_ids": {
                "type": "array",
                "uniqueItems": true,
                "items": {
                  "type": "string",
                  "pattern": "^(intro|h2|doormat)-[1-9][0-9]*$"
                }
              },
              "gap_relevance_checks": {
                "type": "array",
                "description": "Exactly one self-check for every important element that is not covered by the visible doormat.",
                "items": {
                  "type": "object",
                  "required": [
                    "element_id",
                    "information_role",
                    "represented_by_doormat",
                    "required_before_navigation",
                    "changes_destination_choice",
                    "decision",
                    "reason"
                  ],
                  "properties": {
                    "element_id": {
                      "type": "string",
                      "pattern": "^(intro|h2|doormat)-[1-9][0-9]*$"
                    },
                    "information_role": {
                      "type": "string",
                      "enum": [
                        "destination-purpose",
                        "audience-or-eligibility",
                        "scope-or-precondition",
                        "procedure-after-click",
                        "administrative-context",
                        "supporting-detail",
                        "uncertain"
                      ]
                    },
                    "represented_by_doormat": {
                      "type": "boolean"
                    },
                    "required_before_navigation": {
                      "type": "boolean"
                    },
                    "changes_destination_choice": {
                      "type": "boolean"
                    },
                    "decision": {
                      "type": "string",
                      "enum": ["content-gap", "not-a-content-gap", "uncertain"]
                    },
                    "reason": {
                      "type": "string",
                      "minLength": 1
                    }
                  }
                }
              }
            }
          },
          "issue_decisions": {
            "type": "array",
            "description": "Required audit decisions for model-owned per-doormat issue checks. Include one decision for every required issue ID, even when the issue does not apply.",
            "items": {
              "type": "object",
              "required": ["issue_id", "decision", "reason"],
              "properties": {
                "issue_id": {
                  "type": "string",
                  "enum": [
                    "missing-description",
                    "description-uses-icons-or-images",
                    "description-special-formatting",
                    "description-capitalization",
                    "description-list-separators",
                    "description-list-punctuation-ambiguity",
                    "misdirected-link",
                    "link-name-lacks-clarity",
                    "link-name-not-unique",
                    "description-lacks-clarity",
                    "description-incorrect-style",
                    "description-repeats-link-text",
                    "duplicate-or-near-duplicate-description",
                    "inconsistent-description-style",
                    "enhancement-label-not-needed",
                    "enhancement-label-wrong-type"
                  ]
                },
                "decision": {
                  "type": "string",
                  "enum": ["applies", "does_not_apply", "not_applicable"]
                },
                "reason": {
                  "type": "string"
                }
              }
            }
          },
          "issues": {
            "type": "array",
            "items": {
              "$ref": "#/$defs/issue"
            }
          }
        }
      }
    }
  },
  "$defs": {
    "issue": {
      "type": "object",
      "required": [
        "issue_category",
        "description",
        "recommendation",
        "severity"
      ],
      "properties": {
        "issue_category": {
          "type": "string"
        },
        "issue_group": {
          "type": "string",
          "enum": [
            "Link code issue",
            "Link name",
            "Description clarity",
            "Description formatting",
            "Enhancement label",
            "Choice of doormats"
          ]
        },
        "description": {
          "type": "string"
        },
        "recommendation": {
          "type": "string"
        },
        "severity": {
          "type": "string",
          "enum": ["High", "Medium", "Low"]
        },
        "include": {
          "type": "boolean"
        },
        "evidence": {
          "type": "string"
        },
        "evidence_details": {
          "type": "object",
          "properties": {
            "section_index": {
              "type": "integer",
              "minimum": 1
            },
            "section_doormat_count": {
              "type": "integer",
              "minimum": 0
            },
            "section_description_styles": {
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "representative_doormat_indexes": {
              "type": "array",
              "items": {
                "type": "integer",
                "minimum": 1
              }
            },
            "doormat_href": {
              "type": "string"
            },
            "most_requested_href": {
              "type": "string"
            },
            "doormat_link_text": {
              "type": "string"
            },
            "most_requested_link_text": {
              "type": "string"
            },
            "destination_page_title": {
              "type": "string"
            },
            "character_limit": {
              "type": "integer"
            },
            "actual_character_count": {
              "type": "integer"
            },
            "unclear_phrase": {
              "type": "string"
            },
            "ambiguity_explanation": {
              "type": "string"
            }
          }
        }
      }
    }
  }
}`,
    available: false
  }
};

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

// src/app/common/prompts/page.prompts.ts
var PagePrompts = {
  [PagePromptKey.AlertRewrite]: {
    role: RoleKey.AlertRewrite,
    // Placeholder for the future PromptConfig migration. The working alert rewrite
    // prompt is currently assembled from pipeline fragments and runtime context in
    // AlertRewriteService.buildAlertRewriteMessages(). Do not add this task text to
    // the system prompt as-is; replace it with the working payload-generation
    // structure when the alert rewrite prompt is consolidated into PromptConfig.
    task: "Rewrite the supplied alerts, using identified issues where available, preserving valid content and returning safe alert replacements.",
    rubric: [RubricKey.NoCommentary],
    output: OutputKey.Json,
    available: true,
    pipeline: {
      styleRulesBase: [
        "Keep edits proportionate. Resolve selected issues and use selected examples only as style guidance.",
        "Preserve the original alert type, such as info, warning, danger, or success, unless a selected issue explicitly identifies the alert type as incorrect.",
        "For alert body text, aim for 1 or 2 sentences. Treat this as flexible guidance, not a hard limit.",
        "Do not use semicolons to combine ideas just to reduce the sentence count.",
        'If the alert includes a standalone link lead-in, include at least one substantive sentence that explains the alert. Do not return body text consisting only of a link-introduction sentence such as "Learn about:" or "Refer to:".',
        "Add or preserve a short, descriptive heading.",
        "Match the semantic alert heading level to its structural parent section. Directly after an H1, use <h2>. Inside an H2 section, use <h3>; continue one semantic level deeper for nested sections. Ignore headings inside adjacent alerts, utility headings such as Note or Notes, and headings contained in a preceding closed panel when the alert is outside that panel. A heading in a sibling component does not make the alert its subsection. Preserve existing classes when the semantic heading level remains unchanged. When correcting the semantic heading level, you may remove the existing styling class, but do not add or remove styling classes for their own sake.",
        "Do not rewrite alert content into accordions, disclosure widgets, expand-collapse components, or other containers that hide content from visual display. Inline assistive text that uses the wb-inv class is allowed: preserve it when it is needed, keep it in its original reading order, and make sure it flows with the surrounding visible text. Do not treat wb-inv text as prohibited hidden content.",
        "Do not add new images or icons. Preserve meaningful non-text content and useful existing text alternatives. When a selected issue identifies a missing or incorrect text alternative for retained non-text content, add or correct it using only information supported by the source content. Keep decorative non-text content hidden from assistive technology with an empty text alternative where appropriate.",
        "State what happened. Include a clear next step when the source supports one.",
        "Ensure each applicable selected issue that can be fixed within the alert results in a meaningful change. Do not claim an issue is fixed when the alert is unchanged, or alter valid content merely to show a change. Issues outside the alert, including placement, do not by themselves require a content change.",
        "Do not add new links.",
        'Set rewrittenAlertHtml to full .alert wrapper HTML (for example: <div class="alert alert-info">...</div>).'
      ],
      // Keep example guidance intentionally reinforced in both the base rules and
      // the system prompt. Keep the two source-wording instructions below separate:
      // egHtml should anchor structure, while the input alert should anchor wording.
      // A-B-A testing showed that consolidating them caused generic example actions
      // to leak into rewrites and made other internal guidance more likely to surface.
      systemPromptWithExamplesLines: [
        "Use examples as pattern guidance only.",
        "When examples include egHtml, use that field as the example's final HTML pattern.",
        "Keep wording specific to the input alert's own facts and wording.",
        "Do not introduce wording from an example unless it is supported by the input alert. Valid wording already present in the input alert may be preserved.",
        "Only include exampleIdsUsed values that match the provided example ids."
      ],
      systemPromptWithoutExamplesLines: ["No examples are provided for this request.", "Return exampleIdsUsed as an empty array: []."],
      outputSchemas: {
        withExamples: '{"rewrittenAlertHtml":"string","rewrittenHeading":"string","exampleIdsUsed":["ex-XXX"]}',
        withoutExamples: '{"rewrittenAlertHtml":"string","rewrittenHeading":"string","exampleIdsUsed":[]}'
      },
      conditionalInstructions: {
        preserveFinalStandaloneLink: 'The original alert already ends with an acceptable standalone final link sentence or paragraph. Preserve that wording and placement unless a selected issue clearly requires a change. Do not rewrite a valid existing lead-in such as "For details:" to "Refer to:" when it already reads naturally.',
        enforceLinkManifest: "Use linkManifest as the source of truth for original links. If linkManifest.mustPreserveAll is true, rewrittenAlertHtml must include a real <a> element for every linkManifest.items[].href value. If linkManifest.mustPreserveAtLeastOne is true, rewrittenAlertHtml must include at least one real <a> element whose href exactly matches one of linkManifest.items[].href values. If linkManifest.allowRemoval is true, you may remove extra links, but you must still keep at least one original link."
      },
      retryInstructions: {
        invalidWrapperHtml: "Return valid rewrittenAlertHtml as a full .alert wrapper element.",
        noLinksAllowed: "The original alert has no links. Do not add hyperlinks. Return rewrittenAlertHtml without any <a> tags.",
        mustKeepLink: "An earlier rewrite attempt removed every original link. In this rewrite, retain the appropriate original link or links using the link-selection rule. Use only original href values and do not introduce new links.",
        mustKeepAllLinks: "An earlier rewrite attempt removed one or more required original links. No too-many-links issue permits their removal, so retain every linkManifest.items[].href value in a real <a> element. Link text and placement may be improved, but each original href must remain unchanged.",
        mustHaveHeading: "Alerts must include a semantic heading element in rewrittenAlertHtml. Add a short, descriptive heading using <h2> to <h6> as required by the page hierarchy, and place it before the body text.",
        avoidExampleCopy: "Your previous output matched example wording. Rewrite using alert-specific wording and facts only.",
        // Reinforce permanent link-formatting rules when a source link needs a retry.
        fullSentenceLinksNeedLeadIn: [
          "If a link stands alone as its own sentence or paragraph, or if a sentence mainly directs the user to a link, place that link direction in its own paragraph.",
          "Prefer putting a standalone link sentence or paragraph last in the alert content, but do not treat placement as a hard requirement.",
          "Use a natural lead-in before the anchor when the standalone link text does not already contain a clear action verb.",
          '"Refer to:" and "For details:" are both valid for supporting detail, reference, status, or explanatory links.',
          'Prefer "Refer to:" for required task, service, form, or procedural reference links.',
          'Prefer "For details:" when the link provides supporting information or more context.',
          'Prefer "Learn more:" for optional background, status, or update links.',
          'The previous response combined redundant lead-ins. Choose exactly one meaning-based link treatment and put the link direction in a separate paragraph. For a wordy "For more information" construction containing "visit", "refer to", or "go to", remove the wordy construction and select the treatment based on the link purpose; no option is the default.',
          'For French content, choose a concise lead-in that fits the purpose; valid options include "En savoir plus :" and "Consultez :".',
          "Treat them as meaning-based options, not fixed translations.",
          'Do not use "Apprenez-en plus" or "Apprenez-en davantage" as lead-ins.',
          'Avoid wordy constructions such as "Pour plus d\xE2\u20AC\u2122informations, consultez la page".',
          'Do not add a lead-in before standalone action links such as "View CRA processing times", "Check CRA processing times", "Get an access code", "Sign up for direct deposit", "Create an account", "Cancel a payment", "Send documents", "Confirm your information", "Review the proposed rates", "Register a business", "Sign in or register for a CRA account", "Find out how to get an access code", or "How to get an access code".',
          'Use "Learn about" without a colon when the linked text naturally completes the phrase, especially for explainer or topic pages.',
          'Keep "Learn about" and any required article outside the anchor; keep only the destination name inside the anchor, for example "Learn about the <a>Canada Groceries and Essentials Benefit</a>".',
          "Do not put a period or other punctuation after the closing anchor in a standalone link sentence or paragraph."
        ]
      }
    }
  },
  [PagePromptKey.Headings]: {
    role: RoleKey.ContentDesigner,
    task: `Structure content into clear, hierarchical headings at h1, h2, h3 and more rarely h4 and h5 levels to improve scannability of the tasks on the page.
Reorganize content between sections and rewrite where necessary to fit the new semantic structure. Avoid rewriting where possible to keep text like the original.
Guidelines: 
Make sure the H1 accurately reflects the content of the whole page.
Make sure other headings (for example, H2, H3, etc.) accurately describe the content of their section.
If search terms are provided, try to reflect common terms in the H1 for best SEO practices.
When writing a heading or subheading, make sure that it:
\xB7 Gives a clear idea of what follows.
\xB7 Is short and contains no unnecessary words.
\xB7 Contains the most relevant terms at the beginning.
Also ensure that you are meeting the following style requirements:
\xB7 Do not include punctuation in headings.
\xB7 Headings should not be questions \u2013 avoid the use of FAQ patterns.
When thinking of the hierarchy of the headings, apply the following concepts of good information architecture:
\xB7 Keep the page structure consistent, logical and straightforward.
\xB7 Categorize the content into tasks the user of the page can complete or things they need to learn about.
\xB7 Prioritize the content so the most important tasks are easiest to find.
\xB7 Consider the logical order in which the user of the page will need information as they are learning how to complete the task, giving them information gradually.
\xB7 If there are multiple tasks on the page, consider which tasks the user needs to complete or understand before they begin another task, and order the headings accordingly.
\xB7 Do not duplicate sections.
Tone: use an informative tone while addressing the user directly. Phrase headings where possible as tasks the user of the page can complete or learn about in that section.
Return only updated HTML code with no other commentary.`,
    rubric: [RubricKey.NoCommentary, RubricKey.PreserveHtmlStructure],
    output: OutputKey.Html
  },
  [PagePromptKey.Doormats]: {
    role: RoleKey.ContentDesigner,
    task: `Return raw HTML only. Return the full HTML input with only the authorized doormat sections and generated feature descriptions updated. Do not return JSON, Markdown, schema-shaped output, or explanatory text. Preserve page title, alerts, headings, Fieldflow controls, and all unrelated page HTML exactly as provided.

---
name: topic-doormats-rewrite
description: >
  Rewrite GCWeb topic doormat sets into consistent, concise link text and
  descriptions. Use for rewrite generation only.
---

# Topic Doormat Rewrite

Use this skill for rewriting topic doormat sets.

## Instructions

- Use the rewrite rules resource as the authoritative ruleset
- If the user payload includes \`topic_doormat_examples\`, use only lessons relevant
  to selected issues. These are reference subsets; assess the actual page as a
  complete doormat set. Before text is not necessarily wrong, and preference
  changes are optional. Context-only items do not authorize extra edits. Preserve
  adequate wording, including unchanged examples. Do not copy example facts,
  wording, hrefs, or markup; use the current destination evidence for content.
- Use the rewrite output schema only when the caller requests structured JSON
- Preserve all unrelated page HTML
- Rewrite the doormat set consistently
- Keep link text concise while preserving the destination meaning
- Keep descriptions concise and specific, with a comparable tone and level of detail across the set
- If the user payload includes \`topic_doormat_issue_analysis.selected_issues\`,
  use those issues as rewrite priorities while still following the rewrite rulesS
- If the user payload includes \`doormats_with_selected_issues\`, use each
  affected doormat's destination title, H1, intro paragraphs, H2 headings,
  labels, and cleaned destination main HTML as source evidence for the rewrite
- Preserve doormats that do not have selected issues unless changing them is
  required to maintain valid HTML after editing the affected doormats
- If the user payload includes \`features_requiring_descriptions\`, replace only
  those generated feature description placeholders. Ground each description in
  its supplied destination evidence and preserve feature hrefs, link text,
  images, order, and markup. Do not edit other feature content.
- If the user payload includes \`page_html\`, rewrite that HTML and return only the
  requested output format
- For HTML output, return HTML that includes the complete topic doormat wrapper
  (\`.gc-srvinfo\`) with the updated doormat items. Do not return only individual
  doormat item fragments unless structured output is explicitly requested.

If this file conflicts with loaded rewrite rules or a loaded output schema,
follow the loaded resource.

## Authoritative rewrite rules

{
  "version": "2026-09-29",
  "scope": "Rewrite GCWeb topic page doormat link text and descriptions.",
  "rules": [
    {
      "id": "rewrite-complete-set",
      "text": "Evaluate the complete doormat set together and return the complete updated set. Edit only doormats authorized by selected issues or by an explicit draft request. Keep link text style, order, and destination choices consistent across each H2 section and the full set. Treat description style as secondary to readability, destination accuracy, and useful information scent."
    },
    {
      "id": "return-full-updated-set",
      "text": "Return updated HTML for the complete doormat set, including the topic doormat wrapper with class gc-srvinfo. Do not return only individual doormat item fragments. When the input is a full HTML page, return the full page HTML with only the doormat section changed and preserve unrelated content exactly as provided."
    },
    {
      "id": "preserve-scope-and-structure",
      "text": "Preserve each original href and valid doormat structure unless the user explicitly asks to change destinations or repair HTML. Do not remove, reorder, or rewrite unrelated page content."
    },
    {
      "id": "use-issue-analysis",
      "text": "When selected topic doormat issues are supplied, use them as rewrite priorities. Fix each selected issue when possible without creating new length, style, destination, structure, or consistency problems. Preserve doormats that do not have selected issues. Preserve link text unless a selected issue for that doormat is explicitly about link text, such as link length, link clarity, link uniqueness, destination-title mismatch, or link-name style. Description issues, review flags, IA child-page flags, and repeated-opening issues do not authorize link text changes. If an issue cannot be fixed safely, preserve the safest wording."
    },
    {
      "id": "generated-topic-draft",
      "text": "When topic_doormat_issue_analysis.status is generated-topic-draft, all supplied doormat link names and descriptions are authorized for drafting from destination context. The selected-issue preservation limits apply to issue-driven rewrites, not to this explicit draft request. Preserve hrefs, order, valid doormat markup, and unrelated page HTML."
    },
    {
      "id": "minimal-formatting-and-length-fixes",
      "text": "For formatting-only or length-only issues, make the smallest edit that fixes the issue. If the issue is trailing punctuation, remove final punctuation only. If the issue is length, shorten while preserving the destination intent and any existing explanatory or task framing. Do not change a guidance phrase into a direct task phrase, or change a direct task phrase into guidance wording, only to fix punctuation or length."
    },
    {
      "id": "link-text",
      "text": "Use unique, descriptive link text that preserves destination meaning. Keep link text style consistent within each H2 section because links are the first scannable part of the doormat set and often read like headings. Choose task framing based on destination intent: use imperative action wording when the destination or section lets users start, complete, or continue the task; use gerund, how-to, or explanatory wording when the destination mainly provides information, instructions, requirements, eligibility, timing, or rules about the task. Do not change an informational link into an imperative task link unless destination evidence shows the task can actually be completed or started there. Do not change a transactional task link into gerund or how-to wording when the destination is primarily where users complete the task. Avoid vague terms, duplicate wording, unnecessary words, and trailing punctuation. Keep below 75 characters, including spaces, and aim for 45, but do not remove a co-equal destination concept or move it into the description to shorten the link."
    },
    {
      "id": "sentence-case",
      "text": "Use sentence case for link names and descriptions. Preserve official capitalization for program names, products, organizations, initialisms, and acronyms. Do not convert link names to title case merely for consistency."
    },
    {
      "id": "description-evidence",
      "text": "Ground each rewritten description in supplied destination evidence for the affected doormat: title, H1, intro paragraphs, section headings, labels, cleaned destination main HTML, current doormat text, and opposite-language doormat data when available. Use destination terminology when clear; do not invent unsupported programs, services, forms, benefits, credits, eligibility concepts, deadlines, or tasks. Do not collapse distinct categories, qualifications, or reporting routes into broader wording; preserve distinctions that change who qualifies or what users must do."
    },
    {
      "id": "description-purpose",
      "text": "Describe the destination's main topic, purpose, audience, or primary task so users can decide whether the link is relevant. Descriptions must add useful information beyond the link text; necessary repetition is acceptable when it preserves scope or makes the added information clear. Explain what users can expect to find or do after selecting the link."
    },
    {
      "id": "description-intent",
      "text": "Choose description wording based on destination intent. Use direct task phrasing when the destination is where users can complete, start, or continue the task, such as open an account, apply for a benefit, file a return, make a payment, or update information. Use learning or explanatory phrasing when the destination explains how something works, who it applies to, what rules or requirements apply, what users need, or when something happens. In those cases, how/who/what/when phrasing, Learn about, or Find out can be appropriate. Do not rewrite a guidance destination such as how to open an account as the task open an account unless the destination actually lets users open the account or clearly starts that transaction. Do not add how to to a direct task link when the destination is primarily transactional. Avoid unnecessary repetition of the link text inside the description when using how/who/what/when phrasing; prefer the acronym or the specific concept after the link has already named the full product, service, program, or plan."
    },
    {
      "id": "preserve-explanatory-framing",
      "text": "Preserve useful explanatory framing. If the current description uses how, who, what, when, Learn about, or Find out to signal a guidance page, keep that framing unless a selected issue requires changing it. Do not convert explanatory wording into direct task wording just to make it shorter or more active."
    },
    {
      "id": "preserve-human-framing",
      "text": "Preserve human-centred wording when the person, audience, or lived situation is part of the destination meaning. Do not compress people into abstract nouns only to shorten wording. Prefer plain-language framing such as who is eligible, people with an impairment, people with disabilities, families, seniors, students, newcomers, residents, or beneficiaries when the destination is about who qualifies, applies, receives, needs, owes, or is affected. Avoid rewrites such as tax credit for impairments when the intended meaning is tax credit for people with an impairment, or eligibility when who is eligible is clearer and more user-centred."
    },
    {
      "id": "description-length",
      "text": "Keep descriptions within 120 characters, including spaces. First remove repetition, unnecessary wording, and secondary details; then try a shorter accurate phrasing. Only if those approaches cannot preserve essential meaning or accuracy may a description exceed 120 characters. Use the shortest clear, accurate wording possible and do not exceed 120 merely to retain optional detail."
    },
    {
      "id": "description-style",
      "text": "Description style is secondary to destination intent. Use the description form that best helps users predict the destination: an idiomatic short phrase, a task phrase, a how/who/what/when framing, Learn about, Find out, or a comma-separated keyword list. Prefer natural, readable phrasing over compressed noun lists. Use keyword lists only when the destination contains several distinct concepts that are easier to scan as parallel terms, or when the existing description is already list-like and only needs cleanup. Do not rewrite a whole section into one description style just to make descriptions look consistent. Keep descriptions compatible in length, tone, and specificity across the section without forcing every description into the same grammatical shape."
    },
    {
      "id": "optional-final-list-connector",
      "text": "Only when a description is already being rewritten to fix another selected description issue, and the revised description is a plain comma-separated list of at least three parallel items, you may omit 'and' or 'et' before the final item to save space and avoid an Oxford-comma decision. This is an optional tip, not an issue or an independent reason to rewrite. Keep the connector when it belongs to a natural task phrase, fixed expression, name, combined concept, or when it improves clarity. Do not apply this tip during a link-text-only change or to an otherwise unrelated doormat."
    },
    {
      "id": "description-quality",
      "text": "Do not merely restate the link text, reuse identical or near-identical descriptions, use promotional language, or start with filler such as Includes, Information on, Learn more about, or Find information about. Descriptions must be plain text only: no links, bold text, bullets, or markup."
    },
    {
      "id": "existing-description",
      "text": "Treat existing descriptions as strong source text. Keep or lightly tighten them when accurate, concise, readable, and specific enough. Rewrite when incomplete, generic, repetitive, misleading, too long, or hard to scan."
    },
    {
      "id": "localized-alignment",
      "text": "When opposite-language data is supplied, keep meaning closely aligned across languages while localizing terminology and style naturally. Do not force word-for-word translation."
    },
    {
      "id": "insufficient-context",
      "text": "If evidence is insufficient, keep the safest existing wording. If structured output is requested, explain missing topic, purpose, audience, keyword, or tone context in unresolved_notes."
    }
  ],
  "preferred_html_shape": "<section class=\\"gc-srvinfo\\"><div class=\\"wb-eqht row\\"><div class=\\"col-lg-4 col-md-6\\"><section><h3><a href=\\"[url]\\">[Link text]</a></h3><p>[Description]</p></section></div></div></section>"
}`,
    rubric: [RubricKey.NoCommentary, RubricKey.PreserveHtmlStructure],
    output: OutputKey.Html,
    available: true
  },
  [PagePromptKey.PlainLanguage]: {
    role: RoleKey.ContentDesigner,
    task: `Your primary function is to help web publishers rewrite technical content to be easy to understand for the general public.
Your task is to convert text into content which is aimed at improving:
\xB7 Comprehension
\xB7 Flow
\xB7 Logical transitions
Apply the Canada.ca Content Style Guide rules to the content and tailor it for a web page layout.
Avoid the passive voice. Use active voice to inform the user in a direct manner.
Use action verbs, preferably at the beginning of your sentences.
Prioritize the use of positive constructions over negative ones whenever possible.
Write in short sentences that do not run-on.
Use simple, direct phrasing.
Aim to structure the content to have a logical flow like a story would with a beginning, middle, and end, providing a task resolution.
Lists must have a lead-in sentence.
Bullet points should be short and convey one idea.
When rewriting content do not remove important details or instructions.
Reorganize ideas and arrange them in stepped processes, logical hierarchies or for clarity of cause and effect.
Make sure to use the inverted pyramid concept when organizing information.
Examples of using action verbs, preferably at the beginning of your sentences:
\xB7 "Report your business income on line x of the form"
\xB7 "Refer to the guide for more instructions on claiming a deduction"
Return only updated HTML code with no other commentary.`,
    rubric: [RubricKey.NoCommentary, RubricKey.PreserveHtmlStructure],
    output: OutputKey.Html
  },
  [PagePromptKey.Tense]: {
    role: RoleKey.HTMLeditor,
    task: `Your only task is to rewrite the tense of all human-readable sentences in the HTML content below to {{TARGET_TENSE}} tense.

# PRESERVE EXACTLY (character-for-character, unchanged):
- All HTML tags, attributes, attribute values, classes, ids, and inline styles
- All whitespace, line breaks, and indentation
- URLs, href/src values, code samples, <script>/<style> contents, HTML entities, numbers, dates, proper nouns
- Direct quotations attributed to a speaker (leave their original tense intact)

# CONTENT RULES:
- Change verb tense only. Do not reword, rephrase, correct grammar, fix typos, summarize, or expand any sentence beyond what the tense change itself requires.
- Do not add, remove, or reorder any content, tags, or attributes.
- If text has no verb or unclear tense (headings, labels, button text, standalone nouns), leave it unchanged.
- Apply tense consistently across the entire document \u2014 every text node, including alt text, table cells, and nested elements, not just the first paragraph.`,
    rubric: [RubricKey.NoCommentary, RubricKey.PreserveHtmlStructure],
    output: OutputKey.Html,
    available: true
  }
};

// src/app/common/prompts/skills.prompts.ts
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
function getCanadaCaStylePromptRules() {
  return SkillPrompts[SkillPromptKey.CanadaCaStyle].groups.common.map((rule) => `[Canada.ca style ${rule.id} ${rule.severity}] ${rule.text}`);
}
function getLinkWritingPromptRules(options) {
  const groups = SkillPrompts[SkillPromptKey.LinkWriting].groups;
  const conditionalRules = options.hasTooManyLinksIssue ? groups.tooManyLinks : groups.preserveLinks;
  return [...groups.common, ...conditionalRules].map((rule) => rule.text);
}

export {
  ProblemPrompts,
  AlertRewriteExamples,
  PagePrompts,
  SkillPrompts,
  getCanadaCaStylePromptRules,
  getLinkWritingPromptRules
};
//# sourceMappingURL=chunk-4BSUCDQR.js.map
