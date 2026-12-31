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
  const catMonoSrc = fs.readFileSync(path.join(ROOT, "src/themes/custom-cat-mono.js"), "utf8");

  vm.runInContext(utilsSrc, ctx, { filename: "02-utils-api" });
  vm.runInContext(syncCssSrc, ctx, { filename: "syncRegisteredThemesCss" });
  vm.runInContext(themeFnSrc, ctx, { filename: "theme-mode" });
  vm.runInContext(macDefaultSrc, ctx, { filename: "src/themes/mac-default.js" });
  vm.runInContext(catMonoSrc, ctx, { filename: "src/themes/custom-cat-mono.js" });

  return { ctx, document, headNodes, headThemeBtn, lsStore, catMonoSrc };
}

function rgbToHsv(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  const sat = max === 0 ? 0 : d / max;
  let hue = -1;
  if (d !== 0) {
    if (max === rn) hue = ((gn - bn) / d) % 6;
    else if (max === gn) hue = (bn - rn) / d + 2;
    else hue = (rn - gn) / d + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  return { hue, sat, val: max };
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

test("cat-dark and cat-light register cleanly with lossless tokens and clean extraCss", () => {
  const { ctx, catMonoSrc } = createThemeSandbox();
  const themes = ctx.state.registry.themes;
  assert.equal(themes.length, 5);
  assert.deepEqual(themes.map((t) => t.id), ["light", "dusk", "dark", "cat-dark", "cat-light"]);

  const catDark = themes.find((t) => t.id === "cat-dark");
  const catLight = themes.find((t) => t.id === "cat-light");
  assert.equal(catDark.name, "墨影猫猫");
  assert.equal(catDark.baseScheme, "dark");
  assert.equal(catLight.name, "雪团猫猫");
  assert.equal(catLight.baseScheme, "light");

  const tokenBlocks = Array.from(catMonoSrc.matchAll(/tokens:\s*\{([\s\S]*?)\n\s*\},/g));
  assert.equal(tokenBlocks.length, 2, "custom-cat-mono.js must declare tokens for both themes");
  for (const [idx, themeObj] of [catDark, catLight].entries()) {
    const rawKeys = Array.from(tokenBlocks[idx][1].matchAll(/"(--[a-z0-9-]+)"\s*:/gi), (m) => m[1]);
    assert.ok(rawKeys.length > 0);
    for (const key of rawKeys) {
      assert.ok(key in themeObj.tokens, `${themeObj.id} token ${key} must survive sanitizeThemeTokens()`);
    }
    assert.equal(Object.keys(themeObj.tokens).length, rawKeys.length);
    assert.equal(/blocked-/i.test(themeObj.extraCss), false, `${themeObj.id} extraCss must have zero blocked- markers`);
    assert.ok(themeObj.extraCss.includes("radial-gradient("), `${themeObj.id} extraCss must include CSS paw-print gradients`);
  }
});

test("cat-dark uses rose-tinted surfaces without changing the light cat theme", () => {
  const { ctx } = createThemeSandbox();
  const dark = ctx.state.registry.themes.find((t) => t.id === "cat-dark");
  const light = ctx.state.registry.themes.find((t) => t.id === "cat-light");
  for (const key of ["--nsc-bg", "--nsc-bg-nav", "--nsc-bg-list", "--nsc-bg-chat", "--nsc-bg-right", "--nsc-bg-card", "--nsc-bubble-other"]) {
    const [r, g, b] = parseColorRgb(dark.tokens[key]);
    assert.ok(r > b && b > g, `${key} should have a rose tint`);
  }
  assert.equal(dark.tokens["--nsc-accent"], "#ffa9c7");
  assert.equal(light.baseScheme, "light");
  assert.ok(dark.extraCss.includes("rgba(255, 167, 200, 0.075)"));
});

test("cat decorations stay scoped, non-interactive, and do not occupy wallpaper pseudo-elements", () => {
  const { ctx } = createThemeSandbox();
  for (const id of ["cat-dark", "cat-light"]) {
    const css = ctx.state.registry.themes.find((t) => t.id === id).extraCss;
    assert.ok(css.includes(`[data-nsc-theme="${id}"] .nsc-chat-title-row::before`));
    assert.match(css, /flex:\s*0 0 26px/);
    assert.match(css, /pointer-events:\s*none/);
    assert.match(css, /clip-path:\s*polygon\(/);
    assert.ok(css.includes(`[data-nsc-theme="${id}"] .nsc-topic-item.is-selected`));
    assert.match(css, /background-position:\s*right 6px bottom 4px/);
    assert.ok(!css.includes(".nsc-pane-chat::before"));
  }
});

test("cat-dark and cat-light strictly use ONLY black, white/grey, and pink colors", () => {
  const { ctx } = createThemeSandbox();
  const assertMonoOrPink = (val, label) => {
    const rgba = parseColorRgb(val);
    if (!rgba) return;
    const [r, g, b] = rgba;
    const { hue, sat } = rgbToHsv(r, g, b);
    const isAchromatic = sat < 0.12;
    const isPink = hue >= 315 || (hue >= 0 && hue <= 15);
    if (!isAchromatic && !isPink) {
      assert.fail(`Non black/white/pink color in ${label}: ${val} (hue=${hue.toFixed(1)}°, sat=${sat.toFixed(2)})`);
    }
  };

  for (const id of ["cat-dark", "cat-light"]) {
    const theme = ctx.state.registry.themes.find((t) => t.id === id);
    for (const [k, v] of Object.entries(theme.tokens)) {
      assertMonoOrPink(v, `${id}.tokens.${k}`);
    }
    const colors = theme.extraCss.match(/#[0-9a-f]{3,6}\b|rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(?:\s*,\s*[0-9.]+)?\s*\)/gi) || [];
    assert.ok(colors.length > 0);
    for (const c of colors) {
      assertMonoOrPink(c, `${id}.extraCss`);
    }
  }
});

test("cat-dark and cat-light meet WCAG AA contrast targets", () => {
  const { ctx } = createThemeSandbox();
  const dk = ctx.state.registry.themes.find((t) => t.id === "cat-dark").tokens;
  assert.ok(contrast(dk["--nsc-text"], dk["--nsc-bg-card"]) >= 4.5, "cat-dark text vs card");
  assert.ok(contrast(dk["--nsc-muted"], dk["--nsc-bg-card"]) >= 4.5, "cat-dark muted vs card");
  assert.ok(contrast(dk["--nsc-accent"], dk["--nsc-bg-card"]) >= 4.5, "cat-dark accent vs card");
  assert.ok(contrast(dk["--nsc-bubble-self-text"], dk["--nsc-bubble-self"]) >= 4.5, "cat-dark self bubble");
  assert.ok(contrast("#111112", dk["--nsc-accent"]) >= 4.5, "cat-dark ink on pink accent");

  const lt = ctx.state.registry.themes.find((t) => t.id === "cat-light").tokens;
  assert.ok(contrast(lt["--nsc-text"], lt["--nsc-bg-card"]) >= 4.5, "cat-light text vs card");
  assert.ok(contrast(lt["--nsc-muted"], lt["--nsc-bg-card"]) >= 4.5, "cat-light muted vs card");
  assert.ok(contrast(lt["--nsc-accent"], lt["--nsc-bg-card"]) >= 4.5, "cat-light accent vs card");
  assert.ok(contrast(lt["--nsc-bubble-self-text"], lt["--nsc-bubble-self"]) >= 4.5, "cat-light self bubble");
  assert.ok(contrast("#ffffff", lt["--nsc-accent"]) >= 4.5, "cat-light white ink on pink accent");
});

test("applyThemeMode switches cleanly between cat-dark, cat-light, and built-ins", () => {
  const { ctx, document, headNodes, lsStore } = createThemeSandbox();

  ctx.applyThemeMode("cat-dark");
  assert.equal(ctx.state.themeMode, "cat-dark");
  assert.equal(lsStore.get("nsc_v7_theme"), "cat-dark");
  assert.equal(document.body.dataset.nscTheme, "cat-dark");
  assert.equal(document.body.classList.contains("dark-layout"), true);
  assert.equal(document.body.classList.contains("nsc-theme-dusk"), false);

  ctx.applyThemeMode("cat-light");
  assert.equal(ctx.state.themeMode, "cat-light");
  assert.equal(lsStore.get("nsc_v7_theme"), "cat-light");
  assert.equal(document.body.dataset.nscTheme, "cat-light");
  assert.equal(document.body.classList.contains("dark-layout"), false);
  assert.equal(document.body.classList.contains("nsc-theme-dusk"), false);

  ctx.applyThemeMode("light");
  assert.equal(document.body.dataset.nscTheme, "light");
  assert.equal(lsStore.get("nsc_v7_theme"), "light");

  const stEl = headNodes.find((n) => n.id === "nsc-registered-themes-style");
  assert.ok(stEl, "#nsc-registered-themes-style must be emitted");
  assert.ok(stEl.textContent.includes('body.nsc-app-active[data-nsc-theme="cat-dark"]'));
  assert.ok(stEl.textContent.includes('body.nsc-app-active[data-nsc-theme="cat-light"]'));
});

test("src/00-meta.js tracks package version and keeps Roiues/SeekChat fork URLs", () => {
  const metaSrc = fs.readFileSync(path.join(ROOT, "src/00-meta.js"), "utf8");
  assert.equal(metaSrc.match(/^\/\/\s*@version\s+(\S+)$/m)?.[1],
    JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8")).version);
  assert.match(metaSrc, /^\/\/\s*@updateURL\s+https:\/\/raw\.githubusercontent\.com\/Roiues\/SeekChat\/main\/dist\/nodeseek-chat-ui\.meta\.js$/m);
  assert.match(metaSrc, /^\/\/\s*@downloadURL\s+https:\/\/raw\.githubusercontent\.com\/Roiues\/SeekChat\/main\/dist\/nodeseek-chat-ui\.user\.js$/m);
});
