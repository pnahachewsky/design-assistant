import {
  SPACES
} from "./chunk-X72ADOG5.js";
import {
  environment
} from "./chunk-J45NQLTQ.js";

// src/app/utilities/html/link.util.ts
var ORIGIN = "https://www.canada.ca";
function removeSpaces(text) {
  return text.replace(/[\u00AD\u200B-\u200D\uFEFF]/g, "").replace(SPACES, "").replace(/\s+/g, "").trim();
}
function generatePath(url) {
  try {
    const { hostname, pathname } = new URL(url);
    const isLocal = hostname === "cra-ut.isvcs.net";
    const isGithub = hostname === "cra-test-arc.canada.ca" || hostname === "test.canada.ca" || hostname.endsWith(".github.io");
    const slice = isLocal ? 4 : isGithub ? 2 : 1;
    return pathname.split("/").slice(slice).join("/");
  } catch (e) {
    return url;
  }
}
function normalizePath(path) {
  if (/^(tel|mailto):/i.test(path)) {
    return path;
  }
  let clean = path.split("?")[0].split("#")[0];
  clean = clean.replace(/\/+$/, "");
  if (/\.html$/i.test(clean)) {
    return clean;
  }
  if (/\.[a-z0-9]+$/i.test(clean)) {
    return clean;
  }
  return `${clean}.html`;
}
function normalizeUrl(input) {
  let url = input.trim().split(/[?#]/)[0].toLowerCase();
  url = removeSpaces(url);
  url = url.replace(/^(https?)\/\//i, "$1://");
  url = url.replace(/^(https?:\/\/)canada\.ca\//i, "$1www.canada.ca/");
  url = url.replace(/^(http):/i, "$1s:");
  url = url.replaceAll("/content/canadasite", "");
  if (!url.startsWith("http")) {
    if (url.startsWith("/en") || url.startsWith("/fr")) {
      url = ORIGIN + url;
    } else if (url.startsWith("en") || url.startsWith("fr")) {
      url = ORIGIN + "/" + url;
    } else if (url.startsWith("www")) {
      url = "https://" + url;
    } else if (url.startsWith("canada.ca")) {
      url = "https://www." + url;
    }
  } else if (url.startsWith("https://canada-preview.adobecqms.net/")) {
    url = url.replace("https://canada-preview.adobecqms.net", ORIGIN);
  }
  url = url.replace(/\/+$/, "");
  if (!url.endsWith(".html")) {
    if (url.endsWith("/en") || url.endsWith("/fr")) {
      url = url + ".html";
    }
    if ((url.includes("/en/") || url.includes("/fr/")) && !url.match(/\.[a-z]{2,4}$/i)) {
      url = url + ".html";
    }
  }
  return url;
}
function generateUrl(path, version = "live", owner, repo, uiLang) {
  path = path.replace(/^\/+/, "");
  const repoDomain = owner === "cra-proto" ? "https://cra-test-arc.canada.ca" : owner === "gc-proto" ? "https://test.canada.ca" : `https://${owner}.github.io`;
  switch (version) {
    case "live":
      return `${ORIGIN}/${path}`;
    case "protoGH":
      return `${repoDomain}/${repo}/${path}`;
    case "baseGH":
      return `${repoDomain}/${repo}-baseline/${path}`;
    case "preview":
      return `https://canada-preview.adobecqms.net/${path}`;
    case "protoUT":
      return `http://cra-ut.isvcs.net/test/aida/${repo}/${path}`;
    case "baseUT":
      return `http://cra-ut.isvcs.net/test/aida/${repo}-baseline/${path}`;
    case "upd": {
      const currentLang = uiLang?.startsWith("fr") ? "&lang=FR" : "";
      return `https://cra-arc.alpha.canada.ca/en/pages?url=${ORIGIN}/${path}${currentLang}`;
    }
    case "aida": {
      return `${environment.aida}/import-page?url=${ORIGIN}/${path}`;
    }
    default:
      return `${ORIGIN}/${path}`;
  }
}
function isValidUrl(value) {
  if (!value)
    return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch (e) {
    return false;
  }
}
function is404(status, finalUrl) {
  return status < 200 || status >= 300 || new URL(finalUrl).pathname.endsWith("/404.html");
}
function getUrlLang(url) {
  if (url.includes("/en/") || url.endsWith("en.html") || url.startsWith("en/"))
    return "en";
  else if (url.includes("/fr/") || url.endsWith("fr.html") || url.startsWith("fr/"))
    return "fr";
  else
    return null;
}
function buildHighlightUrl(url, text) {
  const encoded = encodeURIComponent(text).replace(/-/g, "%2D");
  return `${url}#:~:text=${encoded}`;
}

export {
  ORIGIN,
  generatePath,
  normalizePath,
  normalizeUrl,
  generateUrl,
  isValidUrl,
  is404,
  getUrlLang,
  buildHighlightUrl
};
//# sourceMappingURL=chunk-PIAMFIHT.js.map
