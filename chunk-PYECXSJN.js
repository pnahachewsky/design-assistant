// src/app/utilities/html/normalizer.util.ts
var SPACES = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g;
function normalizeText(text) {
  return text.replace(/[\u00AD\u200B-\u200D\uFEFF]/g, "").replace(SPACES, " ").replace(/\s+/g, " ").trim();
}

export {
  normalizeText
};
//# sourceMappingURL=chunk-PYECXSJN.js.map
