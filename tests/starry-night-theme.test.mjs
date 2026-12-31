import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { readCoreModule } from "../build.mjs";

const ROOT = path.join(import.meta.dirname, "..");

function makeClassList(initial = []) {
  const set = new Set(initial);
  return {
    add: (...names) => names.forEach((n) => set.add(n)),
    remove: (...names) => names.forEach((n) => set.delete(n)),
    contains: (n) => set.has(n),
    toggle(n, force) {
      if (force === undefined) {
        if (set.has(n)) {
          set.delete(n);
          return false;
        }
        set.add(n);
        return true;
      }
      if (force) set.add(n);
      else set.delete(n);
      return Boolean(force);
    },
  };
}

function createThemeSandbox() {
  const headNodes = [];
  const themeButtons = ["light", "dusk", "dark"].map((t) => ({
    dataset: { theme: t },
    classList: makeClassList(),
  }));
  const headThemeBtn = {
    clicks: 0,
    click() {
      this.clicks++;
      const nowDark = document.body.classList.contains("dark-layout");
      document.body.classList.toggle("dark-layout", !nowDark);
      document.body.classList.toggle("light-layout", nowDark);
    },
  };
  const lsStore = new Map();
  const document = {
    head: {
      appendChild(node) {
        headNodes.push(node);
        return node;
      },
    },
    body: {
      dataset: {},
      classList: makeClassList(["nsc-app-active", "light-layout"]),
    },
    createElement(tag) {
      return { tagName: tag.toUpperCase(), id: "", textContent: "" };
    },
    getElementById(id) {
      return headNodes.find((n) => n.id === id) || null;
    },
    querySelector(sel) {
      if (sel === "#nsk-head .color-theme-switcher") return headThemeBtn;
      return null;
    },
    querySelectorAll(sel) {
      if (sel === "#nsc-theme-seg .nsc-theme-btn") return themeButtons;
      return [];
    },
  };

  const sandbox = {
    console,
    document,
    window: { addEventListener() {}, dispatchEvent() {} },
    localStorage: {
      getItem: (k) => (lsStore.has(k) ? lsStore.get(k) : null),
      setItem: (k, v) => lsStore.set(k, String(v)),
    },
    LS: { THEME: "nsc_v7_theme" },
    state: {
      themeMode: "auto",
      uiPresets: { customTheme: { enabled: false } },
      registry: { themes: [], hubTabs: [], hubSubViews: {}, bubbleEnhancers: [], userActions: [], navItems: [] },
    },
    syncUiPresetsToDom() {},
    safeSetLs(k, v) {
      lsStore.set(k, String(v));
    },
    setTimeout,
    clearTimeout,
    Date,
    URL,
    CSS: { escape: (s) => String(s) },
  };
  sandbox.window.document = document;
  const ctx = vm.createContext(sandbox);

  const utilsSrc = readCoreModule("02-utils-api");
  const stylesTail = fs.readFileSync(path.join(ROOT, "src/03-styles/04-right-hub-mobile.js"), "utf8");
  const syncCssStart = stylesTail.indexOf("function syncRegisteredThemesCss()");
  assert.ok(syncCssStart >= 0, "syncRegisteredThemesCss must exist");
  const syncCssSrc = stylesTail.slice(syncCssStart);

  const chromeSrc = fs.readFileSync(path.join(ROOT, "src/05-shell-composer/01-chrome-nav.js"), "utf8");
  const themeFnStart = chromeSrc.indexOf("function getEffectiveThemeMode()");
  const themeFnEnd = chromeSrc.indexOf("function openWorkbenchBase(");
  assert.ok(themeFnStart >= 0 && themeFnEnd > themeFnStart, "theme switcher functions must exist");
  const themeFnSrc = chromeSrc.slice(themeFnStart, themeFnEnd);

  const macDefaultSrc = fs.readFileSync(path.join(ROOT, "src/themes/mac-default.js"), "utf8");
  const starryNightSrc = fs.readFileSync(path.join(ROOT, "src/themes/custom-starry-night.js"), "utf8");

  vm.runInContext(utilsSrc, ctx, { filename: "02-utils-api" });
  vm.runInContext(syncCssSrc, ctx, { filename: "syncRegisteredThemesCss" });
  vm.runInContext(themeFnSrc, ctx, { filename: "theme-mode" });
  vm.runInContext(macDefaultSrc, ctx, { filename: "src/themes/mac-default.js" });
  vm.runInContext(starryNightSrc, ctx, { filename: "src/themes/custom-starry-night.js" });

  return { ctx, document, headNodes, headThemeBtn, themeButtons, lsStore, starryNightSrc };
}

function rgbToHue(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  if (d === 0) return -1;
  let h;
  if (max === rn) h = ((gn - bn) / d) % 6;
  else if (max === gn) h = (bn - rn) / d + 2;
  else h = (rn - gn) / d + 4;
  h *= 60;
  if (h < 0) h += 360;
  return h;
}

function parseColorRgb(val) {
  const s = String(val || "").trim();
  const hm = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hm) {
    let hex = hm[1];
    if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
    const n = parseInt(hex, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 1];
  }
  const rm = s.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*([0-9.]+))?\s*\)$/i);
  if (rm) {
    return [Number(rm[1]), Number(rm[2]), Number(rm[3]), rm[4] === undefined ? 1 : Number(rm[4])];
  }
  return null;
}

function relLum([r, g, b]) {
  const [lr, lg, lb] = [r, g, b].map((v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

function contrast(a, b) {
  const la = relLum(parseColorRgb(a));
  const lb = relLum(parseColorRgb(b));
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

test("starry-night registers cleanly alongside built-in themes and keeps all tokens/CSS unsanitized-lossless", () => {
  const { ctx, starryNightSrc } = createThemeSandbox();
  const themes = ctx.state.registry.themes;
  assert.equal(themes.length, 4);
  assert.deepEqual(themes.map((t) => t.id), ["light", "dusk", "dark", "starry-night"]);

  const starry = themes.find((t) => t.id === "starry-night");
  assert.equal(starry.name, "暗夜星空");
  assert.equal(starry.baseScheme, "dark");
  assert.equal(starry.order, 40);

  const rawTokensMatch = starryNightSrc.match(/tokens:\s*\{([\s\S]*?)\n\s*\},/);
  assert.ok(rawTokensMatch, "custom-starry-night.js must declare tokens object");
  const rawTokenKeys = Array.from(rawTokensMatch[1].matchAll(/"(--[a-z0-9-]+)"\s*:/gi), (m) => m[1]);
  assert.ok(rawTokenKeys.length > 0);
  for (const key of rawTokenKeys) {
    assert.ok(key in starry.tokens, `Token ${key} must survive sanitizeThemeTokens()`);
  }
  assert.equal(Object.keys(starry.tokens).length, rawTokenKeys.length);

  assert.equal(/blocked-/i.test(starry.extraCss), false, "extraCss must have zero blocked- markers after sanitizePluginCss()");
  assert.ok(starry.extraCss.includes('[data-nsc-theme="starry-night"]'));
  assert.ok(starry.extraCss.includes("radial-gradient("));
});

test("starry-night contains zero blue colors anywhere in tokens or extraCss", () => {
  const { ctx, starryNightSrc } = createThemeSandbox();
  const starry = ctx.state.registry.themes.find((t) => t.id === "starry-night");

  const forbiddenBlueRe = /#(?:007aff|0a84ff|1a8cff|38bdf8|5ac8fa|60a5fa|3b82f6|2563eb|1f6feb|2b7de9|7bc0ff|64b5ff|8ac9ff|a8d7ff|93c5fd|7cc0ff|0055cc|0066d6)\b|\b(?:0\s*,\s*122\s*,\s*255|10\s*,\s*132\s*,\s*255|56\s*,\s*139\s*,\s*253|56\s*,\s*189\s*,\s*248|59\s*,\s*130\s*,\s*246)\b/i;
  assert.equal(forbiddenBlueRe.test(starryNightSrc), false, "custom-starry-night.js must not contain hardcoded blue colors");

  const checkNotBlueHue = (val, label) => {
    const rgba = parseColorRgb(val);
    if (!rgba) return;
    const [r, g, b] = rgba;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const sat = max === 0 ? 0 : (max - min) / max;
    const hue = rgbToHue(r, g, b);
    // Reject any saturated cyan/sky/azure/cobalt blue (185°–250°), excluding low-sat near-neutral dark obsidian tones
    if (sat >= 0.25 && hue >= 185 && hue <= 250) {
      assert.fail(`Blue-hued color detected in ${label}: ${val} (hue=${hue.toFixed(1)}°, sat=${sat.toFixed(2)})`);
    }
  };

  for (const [k, v] of Object.entries(starry.tokens)) {
    checkNotBlueHue(v, `tokens.${k}`);
  }
  const colorMatches = starry.extraCss.match(/#[0-9a-f]{3,6}\b|rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(?:\s*,\s*[0-9.]+)?\s*\)/gi) || [];
  assert.ok(colorMatches.length > 0);
  for (const c of colorMatches) {
    checkNotBlueHue(c, "extraCss");
  }
});

test("starry-night meets WCAG AA contrast targets", () => {
  const { ctx } = createThemeSandbox();
  const tk = ctx.state.registry.themes.find((t) => t.id === "starry-night").tokens;

  assert.ok(contrast(tk["--nsc-text"], tk["--nsc-bg-card"]) >= 4.5, "text vs card >= 4.5");
  assert.ok(contrast(tk["--nsc-muted"], tk["--nsc-bg-card"]) >= 4.5, "muted vs card >= 4.5");
  assert.ok(contrast(tk["--nsc-accent"], tk["--nsc-bg-card"]) >= 4.5, "accent vs card >= 4.5");
  assert.ok(contrast(tk["--nsc-bubble-self-text"], tk["--nsc-bubble-self"]) >= 4.5, "self bubble text vs bg >= 4.5");
  assert.ok(contrast("#16121b", tk["--nsc-accent"]) >= 4.5, "dark button ink vs champagne accent >= 4.5");
});

test("applyThemeMode switches cleanly between starry-night and light/dusk/dark and emits registered CSS", () => {
  const { ctx, document, headNodes, headThemeBtn, lsStore } = createThemeSandbox();

  ctx.applyThemeMode("starry-night");
  assert.equal(ctx.state.themeMode, "starry-night");
  assert.equal(lsStore.get("nsc_v7_theme"), "starry-night");
  assert.equal(document.body.dataset.nscTheme, "starry-night");
  assert.equal(document.body.classList.contains("nsc-theme-dusk"), false);
  assert.equal(document.body.classList.contains("dark-layout"), true);
  assert.equal(headThemeBtn.clicks, 1);

  const stEl = headNodes.find((n) => n.id === "nsc-registered-themes-style");
  assert.ok(stEl, "#nsc-registered-themes-style must be emitted");
  assert.ok(stEl.textContent.includes('body.nsc-app-active[data-nsc-theme="starry-night"]'));
  assert.ok(stEl.textContent.includes("--nsc-accent: #d4a259;"));

  ctx.applyThemeMode("dusk");
  assert.equal(document.body.dataset.nscTheme, "dusk");
  assert.equal(document.body.classList.contains("nsc-theme-dusk"), true);
  assert.equal(document.body.classList.contains("dark-layout"), false);

  ctx.applyThemeMode("light");
  assert.equal(document.body.dataset.nscTheme, "light");
  assert.equal(document.body.classList.contains("nsc-theme-dusk"), false);
  assert.equal(document.body.classList.contains("dark-layout"), false);

  ctx.applyThemeMode("dark");
  assert.equal(document.body.dataset.nscTheme, "dark");
  assert.equal(document.body.classList.contains("nsc-theme-dusk"), false);
  assert.equal(document.body.classList.contains("dark-layout"), true);
});

test("src/00-meta.js points update/download URLs to Roiues/SeekChat fork", () => {
  const metaSrc = fs.readFileSync(path.join(ROOT, "src/00-meta.js"), "utf8");
  assert.match(metaSrc, /^\/\/\s*@updateURL\s+https:\/\/raw\.githubusercontent\.com\/Roiues\/SeekChat\/main\/dist\/nodeseek-chat-ui\.meta\.js$/m);
  assert.match(metaSrc, /^\/\/\s*@downloadURL\s+https:\/\/raw\.githubusercontent\.com\/Roiues\/SeekChat\/main\/dist\/nodeseek-chat-ui\.user\.js$/m);
});
