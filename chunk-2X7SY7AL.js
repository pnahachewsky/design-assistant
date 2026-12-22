import {
  TasksService
} from "./chunk-QLZSET65.js";
import {
  ORIGIN,
  generatePath,
  normalizeUrl
} from "./chunk-BYRBR5IJ.js";
import {
  Injectable,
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

// src/app/services/table-tasks.service.ts
var pageKey = (path) => normalizeUrl(`${ORIGIN}/${path.replace(/^\/+/, "")}`);
var TableTasksService = class _TableTasksService {
  tasksService = inject(TasksService);
  tasksWithFewMissing = signal(null, ...ngDevMode ? [{ debugName: "tasksWithFewMissing" }] : (
    /* istanbul ignore next */
    []
  ));
  flattenTasks(tree) {
    const byTask = /* @__PURE__ */ new Map();
    const outOfScope = [];
    const toPage = (data) => ({
      en: { h1: data.prototype?.en.h1 ?? "", doubleH1: data.prototype?.en.doubleH1 ?? "", path: data.path.en },
      fr: { h1: data.prototype?.fr.h1 ?? "", doubleH1: data.prototype?.fr.doubleH1 ?? "", path: data.path.fr }
    });
    const walk = (nodes) => {
      for (const node of nodes) {
        const data = node.data;
        if (!data)
          continue;
        if (data.tasks?.length) {
          const page = toPage(data);
          if (data.status?.inScope === false) {
            outOfScope.push({ taskIds: data.tasks.map((task) => task.taskId), page });
          } else {
            for (const task of data.tasks) {
              let entry = byTask.get(task.taskId);
              if (!entry) {
                entry = { taskId: task.taskId, label: { en: task.nameEN, fr: task.nameFR }, includedPages: [] };
                byTask.set(task.taskId, entry);
              }
              entry.includedPages.push(page);
            }
          }
        }
        if (node.children?.length)
          walk(node.children);
      }
    };
    walk(tree);
    for (const { taskIds, page } of outOfScope) {
      for (const id of taskIds)
        byTask.get(id)?.includedPages.push(page);
    }
    return [...byTask.values()];
  }
  /** Merge missing pages into the table with labels */
  mergeMissingPages(rows) {
    return __async(this, null, function* () {
      const merged = [];
      for (let i = 0; i < rows.length; i += 10) {
        merged.push(...yield Promise.all(rows.slice(i, i + 10).map((row) => this.mergeRow(row))));
      }
      this.tasksWithFewMissing.set(merged.filter((r) => {
        const ratio = r.ratio ?? 0;
        return ratio >= 0.9 && ratio < 1;
      }).length);
      return merged;
    });
  }
  /** Merge 1 row into the table */
  mergeRow(row) {
    return __async(this, null, function* () {
      let pages;
      try {
        pages = yield this.tasksService.getAllTaskPages(row.taskId);
      } catch (e) {
        return row;
      }
      if (!pages.length)
        return row;
      console.log(pages);
      const byPath = new Map(pages.map((p) => [p.path, p]));
      const included = new Set(row.includedPages.flatMap((p) => [pageKey(p.en.path), pageKey(p.fr.path)]));
      const sorted = [...pages].sort((a, b) => (a.lang === "en" ? 0 : 1) - (b.lang === "en" ? 0 : 1));
      const seen = /* @__PURE__ */ new Set();
      const missingPages = [];
      let found = 0;
      for (const p of sorted) {
        const enPath = p.lang === "en" ? p.path : p.oppPath ?? "";
        const frPath = p.lang === "fr" ? p.path : p.oppPath ?? "";
        if (enPath && seen.has(enPath) || frPath && seen.has(frPath))
          continue;
        seen.add(enPath);
        seen.add(frPath);
        if (enPath && included.has(pageKey(enPath)) || frPath && included.has(pageKey(frPath))) {
          found++;
          continue;
        }
        const en = byPath.get(enPath);
        const fr = byPath.get(frPath);
        missingPages.push({
          en: { h1: en?.h1 ?? "", doubleH1: en?.doubleH1 ?? "", path: enPath ? generatePath(pageKey(enPath)) : "" },
          fr: { h1: fr?.h1 ?? "", doubleH1: fr?.doubleH1 ?? "", path: frPath ? generatePath(pageKey(frPath)) : "" }
        });
      }
      const total = found + missingPages.length;
      return __spreadProps(__spreadValues({}, row), { missingPages, ratio: total ? found / total : void 0 });
    });
  }
  static \u0275fac = function TableTasksService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TableTasksService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TableTasksService, factory: _TableTasksService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TableTasksService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  TableTasksService
};
//# sourceMappingURL=chunk-2X7SY7AL.js.map
