import {
  environment
} from "./chunk-CZGD6J2G.js";
import {
  HttpClient,
  HttpParams
} from "./chunk-BVFCPHZM.js";
import {
  Injectable,
  firstValueFrom,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-GGRYNGAQ.js";
import {
  __async,
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-YCXP4XZS.js";

// src/app/services/data-sources/links.service.ts
function splitByAnchor(row) {
  const byHash = /* @__PURE__ */ new Map();
  for (const { text, hash } of row.links) {
    const key = hash ?? "";
    byHash.set(key, (byHash.get(key) ?? /* @__PURE__ */ new Set()).add(text));
  }
  return [...byHash].map(([hash, texts]) => __spreadProps(__spreadValues({}, row), { hash: hash || void 0, texts: [...texts] }));
}
var BATCH_SIZE = 100;
var LinksService = class _LinksService {
  http = inject(HttpClient);
  FUNCTION_URL = environment.linksFunctionUrl;
  /** Builds query string for various link lookups */
  get(lookup, path, extra = {}) {
    let params = new HttpParams({ fromObject: { lookup } });
    if (path !== void 0)
      params = params.set("path", path);
    for (const [key, value] of Object.entries(extra)) {
      if (value !== void 0)
        params = params.set(key, value);
    }
    return firstValueFrom(this.http.get(this.FUNCTION_URL, { params }));
  }
  /** All pages are fetched consecutively using cursor from the previous response */
  loadAll(getPage, cursor) {
    return __async(this, null, function* () {
      const items = [];
      do {
        const page = yield getPage(cursor);
        items.push(...page.items);
        cursor = page.nextCursor;
      } while (cursor);
      return items;
    });
  }
  /** Returns the opposite-language path, or null if the page or its pair isn't indexed */
  getPair(path) {
    return __async(this, null, function* () {
      const result = yield this.get("pair", path);
      return result.oppPath;
    });
  }
  /** Returns all child pages under the path, including unpublished ones since they impact move references */
  getChildren(path, cursor) {
    return this.get("children", path, { cursor });
  }
  /** Returns all referring links for the path. Defaults to <main> links only but can include breadcrumb or both */
  getReferrers(path, kinds = ["main"], cursor) {
    return this.get("referrers", path, { kinds: kinds.join(","), cursor });
  }
  /** <main> and breadcrumb links on the page, each tagged with its target's state (published, unpublished, notFound, redirected, unexpected, notInSitemap) */
  getOutgoing(path, cursor) {
    return this.get("outgoing", path, { cursor });
  }
  /** Counts only, for one page */
  getCounts(path) {
    return this.get("counts", path);
  }
  /** Counts for many pages, sent in batches of 100. Invalid paths are returned in `invalid`. */
  getCountsBatch(paths) {
    return __async(this, null, function* () {
      const result = { items: [], invalid: [] };
      for (let i = 0; i < paths.length; i += BATCH_SIZE) {
        const batch = yield firstValueFrom(this.http.post(this.FUNCTION_URL, { paths: paths.slice(i, i + BATCH_SIZE) }));
        result.items.push(...batch.items);
        result.invalid.push(...batch.invalid);
      }
      return result;
    });
  }
  /** Returns opposite-language paths for many links (paths or full URLs). */
  getPairs(links) {
    return __async(this, null, function* () {
      const unique = [...new Set(links)];
      const batches = [];
      for (let i = 0; i < unique.length; i += BATCH_SIZE)
        batches.push(unique.slice(i, i + BATCH_SIZE));
      const responses = yield Promise.all(batches.map((paths) => firstValueFrom(this.http.post(this.FUNCTION_URL, { lookup: "pairs", paths }))));
      const pairs = /* @__PURE__ */ new Map();
      for (const { items } of responses) {
        for (const _a of items) {
          const _b = _a, { input } = _b, pair = __objRest(_b, ["input"]);
          pairs.set(input, pair);
        }
      }
      return pairs;
    });
  }
  /** Pages that dropped out of the sitemap, oldest first */
  getUnpublished(cursor) {
    return this.get("unpublished", void 0, { cursor });
  }
  /** Checked link targets (notFound, redirected, unexpected), most referrers first */
  getProblems(cursor) {
    return this.get("problems", void 0, { cursor });
  }
  /** The getAll functions send one request per 2000 items.
   *  Avoid using these until the data is actually needed. Load time will be much slower for top level pages.
   */
  /** All remaining referring links, from `cursor` onward (or from the start). */
  getAllReferrers(path, kinds = ["main"], cursor) {
    return this.loadAll((next) => this.getReferrers(path, kinds, next), cursor);
  }
  /** All remaining outgoing links, from `cursor` onward (or from the start) */
  getAllOutgoing(path, cursor) {
    return this.loadAll((next) => this.getOutgoing(path, next), cursor);
  }
  /** All remaining child pages, from `cursor` onward (or from the start) */
  getAllChildren(path, cursor) {
    return this.loadAll((next) => this.getChildren(path, next), cursor);
  }
  /** All remaining unpublished pages, from `cursor` onward (or from the start) */
  getAllUnpublished(cursor) {
    return this.loadAll((next) => this.getUnpublished(next), cursor);
  }
  /** All remaining problem pages, from `cursor` onward (or from the start) */
  getAllProblems(cursor) {
    return this.loadAll((next) => this.getProblems(next), cursor);
  }
  static \u0275fac = function LinksService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LinksService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LinksService, factory: _LinksService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LinksService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  splitByAnchor,
  LinksService
};
//# sourceMappingURL=chunk-SYWQZNPR.js.map
