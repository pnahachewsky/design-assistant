// src/app/common/data.model.ts
var ProjectPhase;
(function(ProjectPhase2) {
  ProjectPhase2["Draft"] = "project.phase.draft";
  ProjectPhase2["Discover"] = "project.phase.discover";
  ProjectPhase2["Assess"] = "project.phase.assess";
  ProjectPhase2["Design"] = "project.phase.design";
  ProjectPhase2["Approve"] = "project.phase.approve";
  ProjectPhase2["Complete"] = "project.phase.complete";
})(ProjectPhase || (ProjectPhase = {}));
var PhaseStatus;
(function(PhaseStatus2) {
  PhaseStatus2["Complete"] = "project.phase.status.complete";
  PhaseStatus2["Current"] = "project.phase.status.current";
  PhaseStatus2["Pending"] = "project.phase.status.pending";
})(PhaseStatus || (PhaseStatus = {}));
var PageTemplate;
(function(PageTemplate2) {
  PageTemplate2["Content"] = "template.content";
  PageTemplate2["Subway"] = "template.subway";
  PageTemplate2["OldSubway"] = "template.oldSubway";
  PageTemplate2["Newsroom"] = "template.newsroom";
  PageTemplate2["VideoTranscript"] = "template.videoTranscript";
  PageTemplate2["Campaign"] = "template.campaign";
  PageTemplate2["ReadmeForm"] = "template.readmeForm";
  PageTemplate2["ReadmeGuide"] = "template.readmeGuide";
  PageTemplate2["Guide"] = "template.guide";
  PageTemplate2["GuideT1"] = "template.guideT1";
  PageTemplate2["ReadmeT1"] = "template.readmeT1";
  PageTemplate2["ReadmeTD1"] = "template.readmeTD1";
  PageTemplate2["ReadmePayroll"] = "template.readmePayroll";
  PageTemplate2["Contact"] = "template.contact";
  PageTemplate2["Topic"] = "template.topic";
  PageTemplate2["OldTopic"] = "template.oldTopic";
  PageTemplate2["Navigation"] = "template.navigation";
  PageTemplate2["Brochure"] = "template.brochure";
  PageTemplate2["PdfDownload"] = "template.pdfDownload";
  PageTemplate2["MultimediaGallery"] = "template.multimediaGallery";
  PageTemplate2["Taxtip"] = "template.taxtip";
  PageTemplate2["TaxFilingSeasonMediaKit"] = "template.taxFilingSeasonMediaKit";
  PageTemplate2["EnforcementNotice"] = "template.enforcementNotice";
  PageTemplate2["Freestyle"] = "template.freestyle";
})(PageTemplate || (PageTemplate = {}));
var ALL_SOURCES = ["live", "preview", "protoGH", "baseGH", "protoUT", "baseUT"];

// src/app/utilities/html/normalizer.util.ts
var SPACES = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g;
function normalizeText(text) {
  return text.replace(/[\u00AD\u200B-\u200D\uFEFF]/g, "").replace(SPACES, " ").replace(/\s+/g, " ").trim();
}

export {
  SPACES,
  normalizeText,
  ProjectPhase,
  PhaseStatus,
  PageTemplate,
  ALL_SOURCES
};
//# sourceMappingURL=chunk-X72ADOG5.js.map
