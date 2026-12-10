import {
  StyleTreeNodeService
} from "./chunk-KH2ALFNE.js";
import {
  hashString
} from "./chunk-PM4WAUL3.js";
import {
  UserSettingsService
} from "./chunk-I7SXN4PH.js";
import {
  Injectable,
  TranslateService,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-MB4XCYRB.js";

// src/app/services/table-metadata.service.ts
var TableMetadataService = class _TableMetadataService {
  translate = inject(TranslateService);
  styleTreeNodeService = inject(StyleTreeNodeService);
  settingsService = inject(UserSettingsService);
  flattenMetadata(tree) {
    const flatNodes = [];
    const titleEN = this.translate.instant("inventory.header.titleEN");
    const descriptionEN = this.translate.instant("inventory.header.descriptionEN");
    const keywordsEN = this.translate.instant("inventory.header.keywordsEN");
    const titleFR = this.translate.instant("inventory.header.titleFR");
    const descriptionFR = this.translate.instant("inventory.header.descriptionFR");
    const keywordsFR = this.translate.instant("inventory.header.keywordsFR");
    const baseline = this.translate.instant("common.version.baseline");
    const live = this.translate.instant("common.version.live");
    const ai = this.translate.instant("common.version.ai");
    const prototype = this.translate.instant("common.version.prototype");
    const noChange = "noChange";
    const walk = (nodes) => {
      for (const node of nodes) {
        const data = node.data;
        const allColours = this.styleTreeNodeService.contextStyles;
        if (!data)
          continue;
        const style = !this.settingsService.colorMode() ? void 0 : data.status.isNew ? allColours.new : data.status.isROT ? allColours.rot : data.status.isMoved ? allColours.move : void 0;
        const statusList = [];
        if (data.status.isNew)
          statusList.push("inventory.header.isNew");
        if (data.status.isROT)
          statusList.push("inventory.header.isROT");
        if (data.status.isMoved)
          statusList.push("inventory.header.isMoved");
        if (data.prototype?.en.isArchived || data.prototype?.fr.isArchived)
          statusList.push("inventory.header.isArchived");
        if (data.prototype?.en.noindex || data.prototype?.fr.noindex)
          statusList.push("inventory.header.noindex");
        const approved = this.approvalStatus(data);
        if (data.status?.inScope !== false) {
          flatNodes.push({
            label: {
              en: {
                h1: data.prototype?.en.h1 ?? "",
                doubleH1: data.prototype?.en.doubleH1 ?? "",
                path: data.path.en
              },
              fr: {
                h1: data.prototype?.fr.h1 ?? "",
                doubleH1: data.prototype?.fr.doubleH1 ?? "",
                path: data.path.fr
              }
            },
            style,
            status: statusList,
            approved,
            // English title
            titleEnBase: {
              group: titleEN,
              version: baseline,
              content: data.baseline?.en.title ?? ""
            },
            titleEnProto: {
              group: titleEN,
              version: prototype,
              content: data.prototype?.en.title === data.live?.en.title ? noChange : data.prototype?.en.title ?? ""
            },
            titleEnLive: {
              group: titleEN,
              version: live,
              content: data.live?.en.title === data.baseline?.en.title ? noChange : data.live?.en.title ?? ""
            },
            // English description
            descriptionEnBase: {
              group: descriptionEN,
              version: baseline,
              content: data.baseline?.en.description ?? ""
            },
            descriptionEnAi: {
              group: descriptionEN,
              version: ai,
              content: data.metadataReview?.en.description.status === "pending" || data.metadataReview?.en.description.status === "edited" ? data.metadataReview?.en.description.edited ?? data.metadataReview?.en.description.ai : noChange
            },
            descriptionEnProto: {
              group: descriptionEN,
              version: prototype,
              content: data.prototype?.en.description === data.live?.en.description ? noChange : data.prototype?.en.description ?? ""
            },
            descriptionEnLive: {
              group: descriptionEN,
              version: live,
              content: data.live?.en.description === data.baseline?.en.description ? noChange : data.live?.en.description ?? ""
            },
            // English keywords
            keywordsEnBase: {
              group: keywordsEN,
              version: baseline,
              content: data.baseline?.en.keywords ?? ""
            },
            keywordsEnAi: {
              group: keywordsEN,
              version: ai,
              content: data.metadataReview?.en.keywords.status === "pending" || data.metadataReview?.en.keywords.status === "edited" ? data.metadataReview?.en.keywords.edited ?? data.metadataReview?.en.keywords.ai : noChange
            },
            keywordsEnProto: {
              group: keywordsEN,
              version: prototype,
              content: data.prototype?.en.keywords === data.live?.en.keywords ? noChange : data.prototype?.en.keywords ?? ""
            },
            keywordsEnLive: {
              group: keywordsEN,
              version: live,
              content: data.live?.en.keywords === data.baseline?.en.keywords ? noChange : data.live?.en.keywords ?? ""
            },
            // French title
            titleFrBase: {
              group: titleFR,
              version: baseline,
              content: data.baseline?.fr.title ?? ""
            },
            titleFrProto: {
              group: titleFR,
              version: prototype,
              content: data.prototype?.fr.title === data.live?.fr.title ? noChange : data.prototype?.fr.title ?? ""
            },
            titleFrLive: {
              group: titleFR,
              version: live,
              content: data.live?.fr.title === data.baseline?.fr.title ? noChange : data.live?.fr.title ?? ""
            },
            // French description
            descriptionFrBase: {
              group: descriptionFR,
              version: baseline,
              content: data.baseline?.fr.description ?? ""
            },
            descriptionFrAi: {
              group: descriptionFR,
              version: ai,
              content: data.metadataReview?.fr.description.status === "pending" || data.metadataReview?.fr.description.status === "edited" ? data.metadataReview?.fr.description.edited ?? data.metadataReview?.fr.description.ai : noChange
            },
            descriptionFrProto: {
              group: descriptionFR,
              version: prototype,
              content: data.prototype?.fr.description === data.live?.fr.description ? noChange : data.prototype?.fr.description ?? ""
            },
            descriptionFrLive: {
              group: descriptionFR,
              version: live,
              content: data.live?.fr.description === data.baseline?.fr.description ? noChange : data.live?.fr.description ?? ""
            },
            // French keywords
            keywordsFrBase: {
              group: keywordsFR,
              version: baseline,
              content: data.baseline?.fr.keywords ?? ""
            },
            keywordsFrAi: {
              group: keywordsFR,
              version: ai,
              content: data.metadataReview?.fr.keywords.status === "pending" || data.metadataReview?.fr.keywords.status === "edited" ? data.metadataReview?.fr.keywords.edited ?? data.metadataReview?.fr.keywords.ai : noChange
            },
            keywordsFrProto: {
              group: keywordsFR,
              version: prototype,
              content: data.prototype?.fr.keywords === data.live?.fr.keywords ? noChange : data.prototype?.fr.keywords ?? ""
            },
            keywordsFrLive: {
              group: keywordsFR,
              version: live,
              content: data.live?.fr.keywords === data.baseline?.fr.keywords ? noChange : data.live?.fr.keywords ?? ""
            }
          });
        }
        if (node.children?.length) {
          walk(node.children);
        }
      }
    };
    walk(tree);
    return flatNodes;
  }
  approvalStatus(nodeData) {
    const storedApproval = nodeData.approved?.metadata;
    return !!storedApproval && storedApproval === this.hashMetadata(nodeData);
  }
  hashMetadata(nodeData) {
    if (!nodeData.prototype)
      return void 0;
    const allMeta = [
      nodeData.prototype.en.title,
      nodeData.prototype.fr.title,
      nodeData.prototype.en.description,
      nodeData.prototype.fr.description,
      nodeData.prototype.en.keywords,
      nodeData.prototype.fr.keywords
    ];
    const jsonMeta = JSON.stringify(allMeta);
    return hashString(jsonMeta);
  }
  static \u0275fac = function TableMetadataService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TableMetadataService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TableMetadataService, factory: _TableMetadataService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TableMetadataService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  TableMetadataService
};
//# sourceMappingURL=chunk-IJI4TXI2.js.map
