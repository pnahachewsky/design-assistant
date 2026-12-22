import {
  StyleTreeNodeService
} from "./chunk-J5TTWW34.js";
import {
  marker
} from "./chunk-NJX644NS.js";
import {
  ProjectCacheService
} from "./chunk-YELB4ARA.js";
import {
  ProjectStateService
} from "./chunk-QLZSET65.js";
import {
  UserSettingsService
} from "./chunk-J45NQLTQ.js";
import {
  DestroyRef,
  ElementRef,
  Injectable,
  computed,
  effect,
  inject,
  setClassMetadata,
  signal,
  untracked,
  ɵɵdefineInjectable
} from "./chunk-GGRYNGAQ.js";

// src/app/services/style-table.service.ts
function groupSpans(cols) {
  const result = [];
  for (const { group } of cols) {
    const last = result.at(-1);
    if (last?.name === group)
      last.span++;
    else
      result.push({ name: group, span: 1 });
  }
  return result;
}
function rowsPerPageOptions(pageTotal) {
  return [25, 50, 100].filter((n) => n < pageTotal).concat(pageTotal);
}
function trackStuck() {
  const host = inject(ElementRef);
  const stuckX = signal(false, ...ngDevMode ? [{ debugName: "stuckX" }] : (
    /* istanbul ignore next */
    []
  ));
  const stuckY = signal(false, ...ngDevMode ? [{ debugName: "stuckY" }] : (
    /* istanbul ignore next */
    []
  ));
  const update = () => {
    const th = host.nativeElement.querySelector("th.sticky-table-column");
    if (!th)
      return;
    const rect = th.getBoundingClientRect();
    const style = getComputedStyle(th);
    stuckX.set(rect.left <= (parseFloat(style.left) || 0) + 0.5);
    stuckY.set(rect.top <= (parseFloat(style.top) || 0) + 0.5);
  };
  document.addEventListener("scroll", update, { capture: true, passive: true });
  window.addEventListener("resize", update, { passive: true });
  inject(DestroyRef).onDestroy(() => {
    document.removeEventListener("scroll", update, { capture: true });
    window.removeEventListener("resize", update);
  });
  return { stuckX, stuckY };
}
function buildFilterFields(lang, columns) {
  return [`label.${lang}.h1`, `label.${lang}.doubleH1`, `label.${lang}.path`, ...columns.map((c) => `${c.key}.content`)];
}
function createRowSelection(rows) {
  const projectState = inject(ProjectStateService);
  const projectCache = inject(ProjectCacheService);
  const selectedRows = signal([], ...ngDevMode ? [{ debugName: "selectedRows" }] : (
    /* istanbul ignore next */
    []
  ));
  const selectedNodes = computed(() => projectState.findNodesByPaths(projectState.getProject().projectData, selectedRows().map((r) => r.label[projectCache.uiLang()].path), projectCache.uiLang()), ...ngDevMode ? [{ debugName: "selectedNodes" }] : (
    /* istanbul ignore next */
    []
  ));
  effect(() => {
    void rows();
    untracked(() => {
      const selected = selectedRows();
      if (selected.length === 0)
        return;
      const byPath = new Map(rows().map((r) => [r.label.en.path, r]));
      const next = selected.map((r) => byPath.get(r.label.en.path)).filter((r) => !!r);
      const unchanged = next.length === selected.length && next.every((r, i) => r === selected[i]);
      if (!unchanged)
        selectedRows.set(next);
    });
  });
  return { selectedRows, selectedNodes };
}
function persisted(storageKey, state, allowed) {
  return {
    save: () => {
      const value = state();
      if (value === void 0)
        localStorage.removeItem(storageKey);
      else
        localStorage.setItem(storageKey, value);
    },
    restore: () => {
      const value = localStorage.getItem(storageKey);
      if (value !== null && allowed.includes(value))
        state.set(value);
    }
  };
}
var ColumnVisibility = class {
  storageKey;
  extras;
  hidden = signal(/* @__PURE__ */ new Set(), ...ngDevMode ? [{ debugName: "hidden" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor(storageKey, extras = []) {
    this.storageKey = storageKey;
    this.extras = extras;
  }
  isVisible(key) {
    return !this.hidden().has(key);
  }
  groupState(cols) {
    const n = cols.filter((c) => this.isVisible(c.key)).length;
    return n === 0 ? "none" : n === cols.length ? "all" : "some";
  }
  setGroup(cols, visible) {
    this.hidden.update((s) => {
      const next = new Set(s);
      for (const { key } of cols) {
        if (visible)
          next.delete(key);
        else
          next.add(key);
      }
      return next;
    });
  }
  setColumn(key, visible) {
    this.setGroup([{ key }], visible);
  }
  save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify([...this.hidden()]));
      this.extras.forEach((e) => e.save());
    } catch (e) {
      console.error("Could not save column settings");
    }
  }
  restore() {
    try {
      const parsed = JSON.parse(localStorage.getItem(this.storageKey) ?? "null");
      if (Array.isArray(parsed) && parsed.every((v) => typeof v === "string")) {
        this.hidden.set(new Set(parsed));
      }
      this.extras.forEach((e) => e.restore());
    } catch (e) {
      console.error("Could not restore column settings");
    }
  }
};
var TableService = class _TableService {
  projectState = inject(ProjectStateService);
  projectCache = inject(ProjectCacheService);
  styleTreeNodeService = inject(StyleTreeNodeService);
  settingsService = inject(UserSettingsService);
  static ENTRIES = [
    { flag: "isNew", style: "new", text: marker("editNode.isNew") },
    { flag: "isMoved", style: "move", text: marker("editNode.isMoved") },
    { flag: "isROT", style: "rot", text: marker("editNode.isROT") }
  ];
  /** Get dynamic legend items */
  legendItems() {
    if (!this.settingsService.colorMode())
      return [];
    const tree = this.projectState.getProject().projectData;
    if (tree.length === 0)
      return [];
    const colours = this.styleTreeNodeService.contextStyles;
    return _TableService.ENTRIES.filter(({ flag }) => this.projectState.findNodeWhere(tree, (n) => n.data?.status?.[flag] === true) !== null).map(({ style, text }) => ({
      context: [colours[style].replace("border-dashed", "")],
      text
    }));
  }
  /** Lookup node for a given row label */
  getNode(label) {
    const lang = this.projectCache.uiLang();
    const node = this.projectState.findNodeByPath(this.projectState.getProject().projectData, label[lang].path, lang);
    return node ? [node] : void 0;
  }
  static \u0275fac = function TableService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TableService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TableService, factory: _TableService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TableService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  groupSpans,
  rowsPerPageOptions,
  trackStuck,
  buildFilterFields,
  createRowSelection,
  persisted,
  ColumnVisibility,
  TableService
};
//# sourceMappingURL=chunk-R2W5NXWJ.js.map
