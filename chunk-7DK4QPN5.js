import {
  OutputKey,
  PagePromptKey,
  ProblemsPromptKey,
  RoleKey,
  RubricKey
} from "./chunk-UAXKWPIG.js";

// src/app/common/prompts/problems.prompts.ts
var ProblemPrompts = {
  [ProblemsPromptKey.AlertsProblems]: {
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
  [ProblemsPromptKey.DoormatIssues]: {
    role: RoleKey.ContentDesigner,
    task: {
      sections: [
        {
          key: "purpose",
          label: "dev.prompts.doormatIssues.purpose",
          content: `# Topic doormat issue analysis
Analyze every supplied doormat in the current H2 section.`
        },
        {
          key: "analysisInstructions",
          label: "dev.prompts.doormatIssues.analysisInstructions",
          content: `- Evaluate every doormat independently using the same reporting threshold.
- Treat caller-provided indexes, section metadata, character counts, link
  text, descriptions, destination context, and opposite-language data as
  authoritative.
- Keep evidence concise and grounded in supplied content.`
        },
        {
          key: "precedence",
          label: "dev.prompts.doormatIssues.precedence",
          content: `If this task conflicts with the issue contract or output schema, follow the
contract or schema.`
        }
      ]
    },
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
              "required": ["issue_id", "decision"],
              "allOf": [
                {
                  "if": {
                    "properties": {
                      "issue_id": { "not": { "const": "description-repeats-link-text" } }
                    },
                    "required": ["issue_id"]
                  },
                  "then": {
                    "required": ["reason"],
                    "properties": {
                      "reason": { "type": "string", "minLength": 1 }
                    }
                  }
                },
                {
                  "if": {
                    "properties": {
                      "issue_id": { "const": "description-repeats-link-text" },
                      "decision": { "enum": ["applies", "does_not_apply"] }
                    },
                    "required": ["issue_id", "decision"]
                  },
                  "then": {
                    "required": [
                      "link_meaning",
                      "description_meaning",
                      "description_added_information",
                      "adds_distinct_information"
                    ]
                  }
                }
              ],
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
                },
                "link_meaning": {
                  "type": "string",
                  "description": "Required for description-repeats-link-text when the description is non-empty. Summarize the meaning of the link name."
                },
                "description_meaning": {
                  "type": "string",
                  "description": "Required for description-repeats-link-text when the description is non-empty. Summarize the meaning of the description."
                },
                "description_added_information": {
                  "type": "array",
                  "description": "Required for description-repeats-link-text. Concrete information not already communicated or clearly implied by the link name.",
                  "items": {
                    "type": "string"
                  }
                },
                "adds_distinct_information": {
                  "type": "boolean",
                  "description": "Required for description-repeats-link-text. True only when description_added_information contains concrete added meaning."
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
    available: false,
    pipeline: {
      compactCategoryKeys: ["id", "label", "group", "severity", "condition", "recommendation", "reporting", "evidence_required", "severity_override"],
      modelContract: {
        evidence_style: {
          instruction: "Keep evidence concise. Do not quote full doormat descriptions unless the exact wording is needed to prove the issue.",
          section_level_issues: "Aim for under 180 characters. Summarize the pattern and include only representative doormat numbers. Do not list every doormat.",
          doormat_level_issues: "Keep evidence concise. State the concrete fact and avoid repeating full link text or description text unless needed.",
          url_evidence: "Do not include doormat_href, most_requested_href, destination URLs, or 'Most requested: n/a' in evidence unless the issue depends on broken links, misdirected links, duplicate links, destination-title comparison, or destination context.",
          mixed_description_style: "Unless runtime instructions say the description-style primary issue flag is enabled, do not report mixed-description-style-in-section. Description style is secondary rewrite guidance, not a primary issue driver by default.",
          runtime_missing_field_guardrail: "AIDA treats empty strings and dash-only placeholders as missing evidence or recommendation for model-owned issues. It sends only the incomplete issue fields back to the model for repair. If repair still returns unusable text, AIDA keeps the issue visible and displays 'No AI evidence was received.' or 'No AI recommendation was received.' for the missing field."
        },
        runtime_editorial_evidence_overrides: {
          "description-lacks-clarity": "Report only genuinely ambiguous wording. evidence_details.unclear_phrase must quote an exact phrase from the description and evidence_details.ambiguity_explanation must explain competing interpretations. Generic wording, missing detail, repetition, and incomplete destination coverage are not clarity issues.",
          "description-list-punctuation-ambiguity": "Report only when list punctuation creates at least two materially different plausible readings. evidence_details.ambiguous_span must quote an exact span from the description, and first_possible_reading and second_possible_reading must state the two different interpretations. The presence or absence of 'and', 'et', or an Oxford comma alone is not evidence of ambiguity.",
          "link-name-not-unique": "Compare every doormat link name with every other link name in the same H2 section. For different destinations, report identical or near-identical names and names that do not clearly communicate the different information or tasks users can find or do on those pages. Use destination title, H1, and destination context to confirm the intended distinction. Do not flag shared keywords or a consistent grammatical pattern when each name still provides a distinct choice. Matching text for the same destination is not a uniqueness issue. Report the issue on the affected doormat and identify the compared link name and missing destination distinction in the evidence.",
          "misdirected-link": "Do not infer misdirection from URL path structure, site hierarchy, section placement, labels, or closed/archived/replaced destination states. Doormat labels are acceptable when the substantive link text still matches the destination title or H1 in meaning. Do not require exact wording. Section suitability is handled by AIDA's IA checks."
        },
        required_per_doormat_issue_decisions: {
          instruction: "For every doormat, return issue_decisions with exactly one decision for each listed model-owned per-doormat check. Complete these decisions before writing the issues array. Do not let the presence or absence of severe issues on one doormat change the threshold for another doormat. For description-repeats-link-text on a non-empty description, also return link_meaning, description_meaning, description_added_information, and adds_distinct_information. Judge meaning, not word overlap. Apply an information-loss test: list only concrete information users would lose if the description were removed that is not already communicated or clearly implied by the link name. Synonyms, grammatical expansion, and already-implied concepts are not added information. When adds_distinct_information is false, description_added_information must be empty and the decision must be applies. When true, description_added_information must contain at least one concrete item and the decision must be does_not_apply. Example: for the link 'What's new and updated for payroll', 'Recent developments and announcements' adds no distinct information, while 'Legislative changes, CRA administrative policies, consultations and upcoming webinars' adds concrete scope. For an empty description, use not_applicable.",
          decision_values: ["applies", "does_not_apply", "not_applicable"],
          issue_ids: [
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
            "description-repeats-link-text",
            "duplicate-or-near-duplicate-description",
            "enhancement-label-not-needed",
            "enhancement-label-wrong-type"
          ]
        },
        style_detection: {
          required: true,
          link_text_styles: ["topic", "product-or-service", "action", "audience-group", "mixed-or-unclear"],
          link_text_style_definitions: {
            topic: "A broad subject area or information category that names what the destination is about, such as Arts and media, History and heritage, Cultural trade and investment, or Sport.",
            "product-or-service": "A named product, program, plan, benefit, credit, form, tool, service, or account, such as Registered retirement savings plan, Tax-free savings accounts, Registered education savings plan, Registered disability savings plan, or First home savings account.",
            action: "A link name framed as an imperative action the user can take or a task they can complete, such as Notify the CRA of the date of death, Apply for the CPP/QPP death benefit, Represent someone who died, or Apply for a clearance certificate. Classify gerund link names such as Filing a trust return or Submitting documents online as topic when they frame the destination as how to or instructions for a task. Do not classify a gerund as action only because the underlying subject is a task, unless destination evidence clearly shows the gerund link is being used as a direct transactional entry point.",
            "audience-group": "A link name framed as an audience or user group, such as Individuals, Businesses, Charitable organizations, Non-Canadians, or Tax professionals.",
            "mixed-or-unclear": "Use only when the link name genuinely cannot be assigned one of the other styles."
          },
          instruction: "Return exactly one allowed detected_link_text_style for every doormat. Link text style is the primary style consistency contract. Unless runtime instructions say the description-style primary issue flag is enabled, return description_rewrite_guidance for descriptions and do not use description style as a primary consistency issue. AIDA aggregates link style classifications into section mixes and individual outliers. Do not return mixed-link-name-styles-in-section or inconsistent-link-name-style directly."
        },
        destination_content_assessment: {
          required: true,
          instruction: "For every doormat, assess the supplied destinationContext before reporting issues. Select important_element_ids only from supplied destinationContext.elements IDs. For topic and subway destinations, AIDA supplies both introductory paragraph candidates and destination navigation choices. Select only a small, representative set of primary reasons someone might choose the destination; do not require the source doormat to reproduce every destination section or navigation choice. Whenever intro elements are supplied, important_element_ids must include at least one intro ID. Choose the intro candidate that best explains the broad destination subject or purpose; do not choose an alert, deadline, former name, lifecycle notice, or administrative paragraph when a more representative purpose paragraph is available. This forces evaluation of the best intro candidate but does not mean it must be missing from the source doormat. For ordinary content pages, AIDA supplies intro and H2 element IDs instead; do not select every H2 automatically. Mark an element important only when users need it to decide whether this destination is relevant. Compare analysisLinkText and analysisDescription when present, otherwise compare link text and description, when determining coverage. Treat the complete visible source doormat as coverage evidence: link text, description, labels, and fieldflowPrompt. The existence of a Fieldflow dropdown does not automatically mean destination information is covered. Judge whether the visible doormat and dropdown prompt together give enough at-a-scan information to decide whether to use the doormat and its dropdown. Judge representative information scent rather than requiring a fixed formula: the link name can contribute destination context, while the description can focus its limited characters on important things people can do or learn. Do not require both a definition and a task summary when the combined doormat already supports an informed choice. Doormat labels may carry lifecycle or status information such as Closed, No longer available, Formerly, Replaced, New, or Updated. Do not require the doormat description to repeat lifecycle/status information when it is already exposed in the doormat label or visible doormat text. When the link text is a program, benefit, credit, rebate, payment, allowance, or relief name, do not automatically treat the name as either sufficient or insufficient. A description focused on status, timing, eligibility, or residual filing context is acceptable when that focus still represents a primary reason to choose the destination; report a gap only when the combined doormat is materially too narrow to represent the destination. For every important element that is not covered, return exactly one gap_relevance_checks item. A content gap requires information_role destination-purpose, audience-or-eligibility, or scope-or-precondition; represented_by_doormat false; required_before_navigation true; changes_destination_choice true; decision content-gap; and a non-empty reason. Administrative context, supporting details, and procedures learned after clicking are not content gaps. missing_important_element_ids must contain exactly the element IDs whose relevance checks pass all of those gates. When destinationContext.status is not available, return empty arrays, including gap_relevance_checks.",
          model_must_not_report: "Do not return description-missing-needed-information as an issue. AIDA validates the assessment IDs against the extracted destination context and creates the issue locally.",
          important_element_examples: [
            "A primary audience or eligibility condition needed to know whether the destination applies.",
            "A major task, service, option, deadline, document, or outcome needed to distinguish the destination.",
            "A destination section that materially changes what users should expect after following the link."
          ],
          not_important_by_default: [
            "Every H2 merely because it exists.",
            "Secondary navigation, contact information, related links, or supporting details.",
            "Information users can reasonably discover after they have correctly chosen the destination."
          ]
        },
        destination_link_relationship: {
          required: true,
          allowed_values: ["equivalent", "narrower-but-accurate", "broader-but-accurate", "materially-different", "unavailable"],
          allowed_bases: [
            "literal-match",
            "phrase-containment",
            "grammatical-variant",
            "synonym-or-paraphrase",
            "acronym-or-program-term",
            "compatible-scope",
            "conflicting-core-concept",
            "unavailable"
          ],
          instruction: "Compare link meaning and information scent with the supplied destination title and H1. Use analysisLinkText and analysisDescription for this comparison when present; those fields remove doormat labels from the doormat text. Added action wording, shortened wording, grammatical inflection, synonyms, paraphrases, acronyms, and program terminology remain accurate when they preserve meaning. Return the relationship basis separately. Use materially-different with conflicting-core-concept only for a different topic, product/service, action, audience, or scope and explain the conflict in destination_link_relationship_reason. AIDA creates link-name-too-different-from-destination-title only from that grounded pair."
        },
        style_inconsistency_reporting: {
          minimum_standard: "Do not report a style inconsistency just because descriptions are not identical. Unless runtime instructions say the description-style primary issue flag is enabled, description style is secondary rewrite guidance. Use description_rewrite_guidance to recommend the smallest useful edit and preserve clear phrases. Link text style remains the primary consistency contract.",
          dominant_style_required: true,
          outlier_only_reporting: true,
          mixed_section_reporting_allowed: "Only when runtime instructions say the description-style primary issue flag is enabled and the mix materially reduces scannability or comparison.",
          different_style_required: true,
          same_style_is_not_inconsistent: "If dominant_style and outlier_style are the same link style label, do not report inconsistent-link-name-style.",
          description_style_issue_ids: "Return description-incorrect-style, mixed-description-style-in-section, or inconsistent-description-style only when runtime instructions say the description-style primary issue flag is enabled.",
          forbidden_style_evidence_terms: ["verbose", "longer", "more detailed", "more complex", "length", "too long", "long"],
          do_not_report_when: [
            "Most or all doormats would receive the same style inconsistency issue.",
            "The issue depends only on description style classification.",
            "The only evidence is that descriptions have different topics, lengths, or wording.",
            "The only evidence is that one description is longer, more detailed, or more complex than descriptions in the same style category.",
            "The doormat has description-too-long and the style concern depends on the description being long, verbose, detailed, or complex.",
            "The style difference does not reduce clarity, scannability, or the user's ability to compare choices."
          ],
          use_other_issue_instead: [
            "Use description-too-long for length issues.",
            "Use description-lacks-clarity for unclear descriptions. For incomplete descriptions, return a grounded destination_content_assessment so AIDA can determine whether a content-gap issue applies.",
            "Use description_rewrite_guidance when a description would benefit from phrase retention, tightening, specificity, or conversion to a list."
          ],
          evidence_required: ["dominant_style", "outlier_style", "why_this_doormat_is_an_outlier"],
          evidence_format: "Evidence for link style outlier inconsistency must explicitly state dominant_style and outlier_style using two different values from the allowed link style list. Keep evidence concise. Do not use length, verbosity, detail level, or complexity as the reason.",
          severity_default: "Low",
          severity_escalation: "Use Medium only when the outlier style makes the doormat harder to compare with the rest of the set."
        },
        link_name_style_reporting: {
          minimum_standard: "Return detected_link_text_style for every doormat using the CRA link name style options: topic, product-or-service, action, audience-group, or mixed-or-unclear. AIDA uses mixed-link-name-styles-in-section when an H2 section has multiple represented styles and inconsistent-link-name-style only for one or two outliers from a dominant style.",
          reporting: "Do not return mixed-link-name-styles-in-section or inconsistent-link-name-style directly. AIDA derives them from the classifications and does not report individual outliers when the section is mixed.",
          do_not_report_when: [
            "Most or all doormats in the section would receive the same link-name style issue.",
            "The section is internally consistent even if another section uses a different style.",
            "The only issue is that the link text is too long."
          ]
        }
      },
      modelIssueCategories: [
        {
          id: "misdirected-link",
          group: "Link code issue",
          label: "Misdirected link",
          severity: "High",
          condition: "The doormat link points to the wrong page or wrong anchored location for the substantive, non-label meaning of the link text and description.",
          recommendation: "Update the href so the doormat points to the intended destination page or anchor.",
          reporting: "Report only when the non-label portion of the doormat points to a different destination topic, product/service, action, audience, or scope than the destination title or H1. Do not report because a destination is closed, archived, replaced, inactive, no longer available, or carries a visible label. Do not require exact title/H1 wording when the meaning and information scent match."
        },
        {
          id: "link-name-lacks-clarity",
          group: "Link name",
          label: "Link name lacks clarity",
          severity: "High",
          condition: "The link text does not provide a clear choice or does not help users decide whether the destination is relevant.",
          recommendation: "Rewrite the link text so it clearly identifies the destination information, service, task, or audience."
        },
        {
          id: "link-name-not-unique",
          group: "Link name",
          label: "Link name is not distinct enough",
          severity: "High",
          condition: "Compared with other doormat links in the same H2 section, links to different destinations are identical, nearly identical, or do not clearly communicate the different information or tasks users can find or do on those pages. Shared keywords and consistent grammatical patterns are acceptable when each link still provides a distinct choice. Matching link text for the same destination is not a uniqueness issue.",
          recommendation: "Revise each link name so it clearly identifies the distinct information or task available at its destination. Use the destination title, H1, and purpose context to add the shortest meaningful distinguishing words. The link does not need to exactly match the destination page title or be unique across Canada.ca.",
          reporting: "Report this issue on an affected doormat. In the evidence, identify the other doormat link name being compared and state which destination distinction the link texts fail to communicate."
        },
        {
          id: "description-lacks-clarity",
          group: "Description clarity",
          label: "Description lacks clarity",
          severity: "High",
          condition: "The description contains an exact phrase with at least two materially different plausible interpretations. Generic wording, missing detail, repetition, and incomplete destination coverage are not clarity issues.",
          recommendation: "Rewrite or repunctuate the ambiguous phrase with the smallest change that makes the intended meaning clear."
        },
        {
          id: "description-incorrect-style",
          group: "Description clarity",
          label: "Description has an unsuitable style",
          severity: "Medium",
          condition: "Use only when runtime instructions say the description-style primary issue flag is enabled and the description form materially reduces clarity or scanning for this destination.",
          recommendation: "Use the description form that best communicates the destination intent. Do not force a clear phrase into a keyword list solely for consistency."
        },
        {
          id: "description-repeats-link-text",
          group: "Description clarity",
          label: "Description repeats link text",
          severity: "Medium",
          condition: "The description substantially restates the link text without adding useful decision-making information.",
          recommendation: "Add useful information beyond the link text. Keep necessary repetition when it preserves scope or makes the added information clear."
        },
        {
          id: "duplicate-or-near-duplicate-description",
          group: "Description clarity",
          label: "Duplicate description",
          severity: "High",
          condition: "Two or more doormats have identical or nearly identical descriptions.",
          recommendation: "Rewrite each description so users can tell the doormats apart."
        },
        {
          id: "mixed-description-style-in-section",
          group: "Description clarity",
          label: "Mixed description styles in section",
          severity: "Low",
          condition: "Use only when runtime instructions say the description-style primary issue flag is enabled and the section mixes description styles in a way that materially reduces scannability or comparison.",
          recommendation: "Align descriptions only where the style mix reduces clarity or comparison; preserve clear phrasing that suits the destination intent.",
          reporting: "When the feature flag is disabled, return description_rewrite_guidance instead and do not return this issue.",
          evidence_required: ["section_description_styles", "representative_doormat_indexes", "why_the_mix_reduces_scannability"]
        },
        {
          id: "inconsistent-description-style",
          group: "Description clarity",
          label: "Inconsistent description style",
          severity: "Low",
          condition: "Use only when runtime instructions say the description-style primary issue flag is enabled and one or two descriptions are clear outliers from a dominant section style in a way that reduces comparison.",
          recommendation: "Align the outlier with the section where that improves comparison, without forcing a clear phrase into a keyword list solely for consistency.",
          evidence_required: ["dominant_style", "outlier_style", "why_this_doormat_is_an_outlier"]
        },
        {
          id: "description-list-punctuation-ambiguity",
          group: "Description clarity",
          label: "List punctuation creates ambiguity",
          severity: "Medium",
          condition: "List punctuation permits at least two materially different plausible readings of which words belong together or which concepts are separate list items. Do not report merely because a clear list includes or omits 'and', 'et', or an Oxford comma.",
          recommendation: "Rewrite or repunctuate the list with the smallest change that makes the intended grouping unambiguous while preserving meaning.",
          reporting: "Report only when the supplied description supports two concrete interpretations. Fixed expressions, names, combined concepts, natural task phrases, and clear serial lists are not issues.",
          evidence_required: ["ambiguous_span", "first_possible_reading", "second_possible_reading"]
        },
        {
          id: "description-uses-icons-or-images",
          group: "Description formatting",
          label: "Description uses icons or images",
          severity: "Medium",
          condition: "The description contains icons, images, or image-like decorative content.",
          recommendation: "Use plain text only in the description."
        },
        {
          id: "description-special-formatting",
          group: "Description formatting",
          label: "Description uses special formatting",
          severity: "Medium",
          condition: "The description contains bold, italics, bullets, or other special formatting.",
          recommendation: "Keep the description as plain text in a single paragraph."
        },
        {
          id: "description-capitalization",
          group: "Description formatting",
          label: "Description capitalization issue",
          severity: "Low",
          condition: "The first word of the description is not capitalized when it should be.",
          recommendation: "Capitalize the first word of the description and any proper nouns."
        },
        {
          id: "description-list-separators",
          group: "Description formatting",
          label: "Description list separators issue",
          severity: "Low",
          condition: "A list-style description does not use commas to separate listed items or phrases.",
          recommendation: "Use commas to separate listed items or phrases."
        },
        {
          id: "enhancement-label-not-needed",
          group: "Enhancement label",
          label: "Enhancement label is not needed",
          severity: "Medium",
          condition: "A doormat uses an enhancement/status label such as New or Closed when there is no recent change or temporary status to justify it.",
          recommendation: "Remove the label unless it identifies a recent change or valid temporary status.",
          reporting: "Do not report this issue merely because the same lifecycle/status information appears in the destination title, H1, or destination context. A label may be useful when it exposes destination status before the user follows the link."
        },
        {
          id: "enhancement-label-wrong-type",
          group: "Enhancement label",
          label: "Enhancement label type is wrong",
          severity: "Medium",
          condition: "A doormat uses the wrong enhancement label type for the status, such as an info label where a danger label is needed.",
          recommendation: "Use the correct label type for the actual status, such as New for recent additions or Closed for ended programs."
        }
      ],
      contractInstruction: "This compact runtime contract is authoritative. Report only allowed_issue_categories. Complete the required per-doormat classification fields before reporting issues.",
      contractHeading: "## Compact model-owned issue contract",
      outputSchemaHeading: "## Required output schema",
      issueOwnershipHeading: "## Runtime issue ownership",
      issueOwnershipInstruction: "These issues are calculated locally. Do not return them in section_issues or doormat issues: {{issueIds}}. Continue returning all required classifications and assessments used to derive them.",
      reportLanguageHeading: "## Report language",
      reportLanguageInstruction: "Return model-authored issue descriptions, evidence, recommendations, classification reasons, and assessment explanations in English. The Canadian French report is created and stored separately.",
      jsonOnlyInstructions: [
        "## Required JSON response",
        "Return one valid JSON object and nothing else.",
        "The first non-whitespace character must be { and the last non-whitespace character must be }.",
        "Do not return Markdown, code fences, comments, explanations, or a schema description.",
        "Use double-quoted JSON strings and no trailing commas.",
        "Root keys required: section_issues and doormats.",
        "Return section_issues: [] when there are no section-level issues.",
        "Return exactly one doormats[] object for each input doormat index, even when that doormat has no issues.",
        "Return issues: [] on a doormat when no model-owned issues apply to that doormat."
      ]
    }
  }
};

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
          `Avoid wordy constructions such as "Pour plus d'informations, consultez la page".`,
          'Do not add a lead-in before standalone action links such as "View CRA processing times", "Check CRA processing times", "Get an access code", "Sign up for direct deposit", "Create an account", "Cancel a payment", "Send documents", "Confirm your information", "Review the proposed rates", "Register a business", "Sign in or register for a CRA account", "Find out how to get an access code", or "How to get an access code".',
          'Use "Learn about" without a colon when the linked text naturally completes the phrase, especially for explainer or topic pages.',
          'Keep "Learn about" and any required article outside the anchor; keep only the destination name inside the anchor, for example "Learn about the <a>Canada Groceries and Essentials Benefit</a>".',
          "Do not put a period or other punctuation after the closing anchor in a standalone link sentence or paragraph."
        ]
      }
    }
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
      "id": "description-repetition",
      "text": "Judge repetition by meaning, not word overlap. Repeating important terms from the link name is acceptable when it clarifies the destination's purpose, scope, audience, task, or outcome. Avoid descriptions that merely restate, paraphrase, or list subtopics already clear from the link name without adding useful information for choosing the destination. Do not assume that a subtopic obvious to a subject-matter expert is obvious to users. For example, the link name 'What's new and updated for payroll' with the description 'Recent developments and announcements' is redundant, while 'Legislative changes, CRA administrative policies, consultations and upcoming webinars' adds useful scope. Keep repeated terms needed for clarity, and use the remaining description space to explain what users can find or do or what distinguishes the destination."
    },
    {
      "id": "description-intent",
      "text": "Choose description wording based on destination intent. Use direct task phrasing when the destination is where users can complete, start, or continue the task, such as open an account, apply for a benefit, file a return, make a payment, or update information. When the destination explains how something works, who it applies to, what rules or requirements apply, what users need, or when something happens, begin directly with useful how/who/what/when framing or concise keywords and keyword phrases. Do not add an introductory phrase such as Learn about or Find out. Do not rewrite a guidance destination such as how to open an account as the task open an account unless the destination actually lets users open the account or clearly starts that transaction. Do not add how to to a direct task link when the destination is primarily transactional. Avoid unnecessary repetition of the link text inside the description when using how/who/what/when phrasing; prefer the acronym or the specific concept after the link has already named the full product, service, program, or plan."
    },
    {
      "id": "action-grammar",
      "text": "When an action phrase is the clearest form, use the infinitive for link text and the imperative for descriptions, especially in French. Do not add a verb or convert concise keywords, keyword phrases, or explanatory framing into an action phrase solely to apply this grammar pattern. Apply this as a grammatical preference only when it fits the destination intent and the applicable content and styling guidance."
    },
    {
      "id": "preserve-explanatory-framing",
      "text": "Preserve useful explanatory framing. If the current description uses how, who, what, when, or concise keywords and keyword phrases to signal a guidance page, keep that framing unless a selected issue requires changing it. Remove unnecessary introductory filler rather than preserving it as part of the framing. Do not convert explanatory wording into direct task wording just to make it shorter or more active."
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
      "text": "Description style is secondary to destination intent. Prefer concise keywords or keyword phrases separated by commas when they clearly describe what users can find or do on the destination page. Use a short task phrase or direct how/who/what/when framing when a keyword list would be less clear, less natural, or would obscure the destination intent. Do not turn keywords or explanatory framing into a full sentence merely for grammatical consistency. Do not rewrite a whole section into one description style just to make descriptions look consistent. Keep descriptions compatible in length, tone, and specificity across the section without forcing every description into the same grammatical shape."
    },
    {
      "id": "optional-final-list-connector",
      "text": "Only when a description is already being rewritten to fix another selected description issue, and the revised description is a plain comma-separated list of at least three parallel items, you may omit 'and' or 'et' before the final item to save space and avoid an Oxford-comma decision. This is an optional tip, not an issue or an independent reason to rewrite. Keep the connector when it belongs to a natural task phrase, fixed expression, name, combined concept, or when it improves clarity. Do not apply this tip during a link-text-only change or to an otherwise unrelated doormat."
    },
    {
      "id": "description-quality",
      "text": "Do not merely restate the link text, reuse identical or near-identical descriptions, use promotional language, or start with introductory filler such as Includes, Information on, Guidance on, Learn more about, Learn about, Find out, or Find information about, or equivalent French wording such as Comprend, Renseignements sur, Conseils sur, En savoir plus sur, Apprenez-en davantage sur, Apprenez comment, D\xE9couvrez comment, or Comprenez. When possible, begin directly with the useful content, such as How, Who, What, When, Comment, Qui, Quoi, Quand, or concise keywords and keyword phrases. Descriptions must be plain text only: no links, bold text, bullets, or markup."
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
    available: true,
    pipeline: {
      canadaCaStyleHeading: "## Canada.ca style rules",
      protectedTerminologyInstruction: "If retained, keep these source expressions complete and unchanged; they may be removed with the ideas they name, but do not shorten or replace them: {{terms}}."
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
  },
  [PagePromptKey.User]: {
    role: RoleKey.HTMLeditor,
    task: ``,
    rubric: [RubricKey.NoCommentary, RubricKey.PreserveHtmlStructure],
    output: OutputKey.Html,
    available: true
  }
};

export {
  ProblemPrompts,
  PagePrompts
};
//# sourceMappingURL=chunk-7DK4QPN5.js.map
