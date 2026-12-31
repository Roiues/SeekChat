  function catWorkspaceCss(scheme) {
    const dark = scheme === "dark";
    const root = `body.nsc-app-active[data-nsc-theme="cat-${scheme}"]`;
    const ink = dark ? "#171415" : "#ffffff";
    // One repeating tile. Keep the pane's ::before available for custom wallpapers.
    const paw = (x, y) => [
      [0, 0, 8, 6], [-10, -8, 3, 4], [-4, -13, 3, 4],
      [4, -13, 3, 4], [10, -8, 3, 4],
    ].map(([dx, dy, rx, ry]) =>
      `radial-gradient(ellipse ${rx}px ${ry}px at ${x + dx}px ${y + dy}px, var(--cat-print) 85%, transparent)`
    ).join(", ");
    const navigation = ["browse", "msg", "board", "admin"].map(group => {
      const item = `${root} .nsc-nav-item.group-${group}`;
      const fg = group === "msg" ? "accent" : group === "admin" ? "muted" : "text";
      const fill = group === "msg" ? "accent" : "text";
      return `
        ${item} { color: var(--nsc-nav-${group}-fg, var(--nsc-${fg})); }
        ${item}:hover { background: var(--nsc-accent-soft); }
        ${item} .nsc-nav-badge { background: var(--nsc-hover); color: inherit; }
        ${item}.is-active {
          background: var(--nsc-nav-${group}-active, var(--nsc-${fill}));
          color: ${ink};
          box-shadow: var(--cat-lift);
        }
        ${item}.is-active .nsc-nav-badge { color: inherit; background: var(--nsc-border); }
      `;
    }).join("");

    return `
      ${root} {
        --cat-print: ${dark ? "rgba(255, 167, 200, 0.075)" : "rgba(175, 42, 91, 0.045)"};
        --cat-lift: 0 2px 6px ${dark ? "rgba(0, 0, 0, 0.24)" : "rgba(49, 25, 35, 0.055)"};
        --nsc-shadow: 0 18px 64px ${dark ? "rgba(0, 0, 0, 0.6)" : "rgba(49, 25, 35, 0.14)"};
        background: var(--nsc-bg) !important;
        color: var(--nsc-text) !important;
      }
      ${root} > header {
        background: var(--nsc-bg-list) !important;
        border-bottom: 1px solid var(--nsc-border) !important;
        color: var(--nsc-text) !important;
      }
      ${navigation}
      ${root} .nsc-topic-item.is-selected {
        background: var(--nsc-active-item);
        box-shadow: inset 3px 0 var(--nsc-accent);
      }
      ${root} .nsc-topic-item.is-selected {
        --cat-print: ${dark ? "rgba(255, 190, 211, 0.22)" : "rgba(175, 42, 91, 0.17)"};
        background-image: ${paw(18, 19)};
        background-repeat: no-repeat;
        background-position: right 6px bottom 4px;
        background-size: 38px 35px;
      }
      ${root} .nsc-topic-item.is-selected .nsc-topic-title { color: var(--nsc-text); }
      /* A decorative cat face takes its own flex slot; it never covers title or controls. */
      ${root} .nsc-chat-title-row::before {
        content: "";
        display: block;
        flex: 0 0 26px;
        width: 26px;
        height: 23px;
        pointer-events: none;
        clip-path: polygon(4% 2%, 31% 18%, 69% 18%, 96% 2%, 94% 69%, 84% 90%, 65% 100%, 35% 100%, 16% 90%, 6% 69%);
        background:
          radial-gradient(ellipse 2px 2.5px at 34% 55%, ${dark ? "#4a2838" : "#ffffff"} 95%, transparent),
          radial-gradient(ellipse 2px 2.5px at 66% 55%, ${dark ? "#4a2838" : "#ffffff"} 95%, transparent),
          radial-gradient(ellipse 2px 1.5px at 50% 72%, ${dark ? "#9c486b" : "#ffffff"} 95%, transparent),
          var(--nsc-accent);
      }
      ${root} .nsc-pane-chat {
        background-image: ${paw(42, 55)}, ${paw(176, 184)};
        background-size: 292px 268px;
      }
      ${root} .nsc-chat-header, ${root} .nsc-composer-dock {
        background: var(--nsc-bg-list);
      }
      ${root} .nsc-bubble {
        border-color: var(--nsc-border);
        box-shadow: var(--cat-lift);
        border-radius: 5px 16px 16px;
      }
      ${root} .nsc-msg.is-self > .nsc-msg-main > .nsc-bubble-row > .nsc-bubble,
      ${root} .nsc-thread-item.is-self-thread > .nsc-thread-body > .nsc-thread-content {
        background: var(--nsc-bubble-self);
        color: var(--nsc-bubble-self-text);
        border-radius: 16px 5px 16px 16px;
        box-shadow: var(--cat-lift);
      }
      ${root} .nsc-composer-dock:focus-within {
        box-shadow: inset 0 2px var(--nsc-accent);
      }
      ${root} #nsc-app-shell :is(button, a, [tabindex]):focus-visible {
        outline: 2px solid var(--nsc-accent);
        outline-offset: 2px;
      }
      ${root} .nsc-profile-banner {
        --cat-print: rgba(255, 255, 255, 0.22);
        background: ${paw(34, 36)}, ${paw(68, 61)},
          linear-gradient(120deg, ${dark ? "#241f22, #76334d" : "#ffdce9, #efa6c0"});
      }
      ${root} :is(.nsc-quick-btn, .nsc-guest-btn).is-primary {
        background: var(--nsc-accent);
        color: ${ink} !important;
        box-shadow: var(--cat-lift);
      }
      ${root} #nsc-app-shell ::-webkit-scrollbar-thumb { background: var(--nsc-border); }
      ${root} #nsc-app-shell ::-webkit-scrollbar-thumb:hover { background: var(--nsc-muted); }
    `;
  }

  registerTheme({
    id: "cat-dark",
    name: "墨影猫猫",
    desc: "玫瑰奶茶深色底、樱花粉点缀与猫爪",
    baseScheme: "dark",
    order: 40,
    tokens: {
      "--nsc-bg": "#1c141a",
      "--nsc-bg-nav": "rgba(34, 24, 31, 0.96)",
      "--nsc-bg-list": "rgba(38, 26, 34, 0.97)",
      "--nsc-bg-chat": "rgba(31, 21, 28, 0.97)",
      "--nsc-bg-right": "rgba(36, 25, 33, 0.97)",
      "--nsc-bg-card": "#382932",
      "--nsc-bubble-other": "#49343f",
      "--nsc-bubble-self": "#a83f69",
      "--nsc-bubble-self-text": "#ffffff",
      "--nsc-bubble-op": "#402b36",
      "--nsc-thread-bg": "rgba(48, 34, 43, 0.97)",
      "--nsc-quote-bg": "rgba(255, 176, 203, 0.12)",
      "--nsc-border": "rgba(255, 190, 211, 0.17)",
      "--nsc-text": "#fff1f6",
      "--nsc-muted": "#c6aab8",
      "--nsc-accent": "#ffa9c7",
      "--nsc-accent-soft": "rgba(255, 160, 194, 0.20)",
      "--nsc-green": "#ffa9c7",
      "--nsc-danger": "#ff6b9d",
      "--nsc-success": "#ffa9c7",
      "--nsc-hover": "rgba(255, 177, 205, 0.10)",
      "--nsc-active-item": "rgba(255, 160, 194, 0.20)",
      "--nsc-switch-track": "#2b1d26",
      "--nsc-switch-border": "rgba(255, 255, 255, 0.16)",
      "--nsc-switch-inactive": "#c6aab8",
      "--nsc-switch-active-bg": "#4a3440",
      "--nsc-switch-active-text": "#fff1f6",
      "--nsc-switch-divider": "rgba(255, 255, 255, 0.12)",
      "--nsc-seg-bg": "rgba(255, 255, 255, 0.08)",
      "--nsc-seg-border": "rgba(255, 255, 255, 0.10)",
      "--nsc-seg-fg": "#c6aab8",
      "--nsc-seg-thumb-bg": "#4a3440",
      "--nsc-seg-thumb-fg": "#fff1f6",
      "--nsc-sel-bg": "rgba(244, 143, 177, 0.34)",
      "--nsc-sel-fg": "#ffffff",
      "--nsc-sel-self-bg": "rgba(17, 17, 18, 0.56)",
      "--nsc-sel-self-fg": "#ffffff",
      "--nsc-sel-code-bg": "rgba(244, 143, 177, 0.32)",
      "--nsc-sel-code-fg": "#ffffff",
      "--nsc-unread-dot-bg": "#ffa9c7",
      "--nsc-unread-dot-glow": "rgba(244, 143, 177, 0.44)",
    },
    extraCss: catWorkspaceCss("dark") + `
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-send-btn,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-composer-dock .topic-select .submit.btn,
      body.nsc-app-active[data-nsc-theme="cat-dark"] #nsc-np-editor-host .topic-select .submit.btn,
      body.nsc-app-active[data-nsc-theme="cat-dark"] #nsc-edit-editor-host .topic-select .submit.btn,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lightbox-icon-btn.is-active,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .editor-top-button[data-nsc-screen="wide"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-mde-btn[data-nsc-screen="wide"] {
        color: #111112 !important;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-mac-btn.primary,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-checkin-btn.primary,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-checkin-btn.primary:hover:not(:disabled),
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-base-nav-item.is-active,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-badge-delta,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-floor-jump-btn:hover,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ni-ins:hover,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sm-otp-badge:hover,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-vote-btn,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-vote-opt.is-selected .nsc-vote-opt-check,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sd-pay-btn,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ag-msg.is-self .nsc-ag-bubble,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-update-btn .nsc-nav-badge,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-rs-buy-btn:hover {
        color: #111112;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-rail-item.is-current {
        color: #111112;
        box-shadow: 0 1px 6px rgba(244, 143, 177, 0.36);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-badge-dot {
        background: var(--nsc-unread-dot-bg, #f48fb1);
        box-shadow: 0 0 6px var(--nsc-unread-dot-glow, rgba(244, 143, 177, 0.50));
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-topic-avatar-fb {
        background: linear-gradient(135deg, #2b2b30, #a83460);
        color: #ffffff;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv] {
        color: #f48fb1 !important;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="1"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="2"] {
        color: #a1a1a8 !important;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="3"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="4"] {
        color: #e4e4e7 !important;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="5"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="6"] {
        color: #f48fb1 !important;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] [data-floor-color] {
        --nsc-fc-fg: #e4e4e7;
        --nsc-fc-bg: rgba(255, 255, 255, 0.10);
        --nsc-fc-bd: rgba(255, 255, 255, 0.22);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] [data-floor-color="0"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] [data-floor-color="2"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] [data-floor-color="4"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] [data-floor-color="6"] {
        --nsc-fc-fg: #f48fb1;
        --nsc-fc-bg: rgba(244, 143, 177, 0.16);
        --nsc-fc-bd: rgba(244, 143, 177, 0.38);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-op-pill,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-pin-pill,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-hot-pill {
        background: rgba(244, 143, 177, 0.18);
        color: #f69bb9;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-role-pill {
        background: rgba(255, 255, 255, 0.12);
        color: #f2f2f3;
        border: 1px solid rgba(255, 255, 255, 0.16);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="scammer"] {
        background: #be185d;
        color: #ffffff;
        border: 1px solid rgba(244, 143, 177, 0.45);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="muted"] {
        background: rgba(255, 255, 255, 0.08);
        color: #a1a1a8;
        border: 1px solid rgba(255, 255, 255, 0.18);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="staff"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="mediator"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="dev"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="verified"] {
        background: rgba(244, 143, 177, 0.18);
        color: #f69bb9;
        border: 1px solid rgba(244, 143, 177, 0.34);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-react-pill.is-leg,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-react-pill.is-dislike,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-chat-copy-tip,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-search-source-badge.is-local,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ni-codebox.is-copied,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-vote-op-btn.is-add,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sd-state.is-paid,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-hub-delta.pos,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sm-otp-badge.is-copied {
        color: #f48fb1;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-vote-op-btn.is-del {
        color: #ff6b9d;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sn-user,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sn-kw-post {
        color: #f48fb1;
        background: rgba(244, 143, 177, 0.16);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sn-kw-warn {
        color: #ffffff;
        background: rgba(190, 24, 93, 0.42);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] mark.nsc-hl {
        background: rgba(244, 143, 177, 0.30);
        color: #ffffff;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-bubble h1,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-bubble h2,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-bubble h3,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-thread-content h1,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-thread-content h2,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-thread-content h3,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-u-preview h1,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-u-preview h2,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-u-preview h3 {
        color: #f48fb1;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-mde-btn[data-snip="tip"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .toolbar-item[data-snip="tip"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-mde-btn[data-snip="note"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .toolbar-item[data-snip="note"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-mde-btn[data-snip="warn"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .toolbar-item[data-snip="warn"] {
        color: #f48fb1 !important;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-mde-btn:hover,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-composer-dock .mde-toolbar .toolbar-item:hover,
      body.nsc-app-active[data-nsc-theme="cat-dark"] #nsc-np-editor-host .mde-toolbar .toolbar-item:hover {
        background: rgba(244, 143, 177, 0.16) !important;
        color: #f69bb9 !important;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sd-card::before,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-vote-card::before {
        background: linear-gradient(90deg, #f48fb1, rgba(255, 255, 255, 0.55), #a83460);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sd-tag {
        background: rgba(244, 143, 177, 0.18);
        color: #f69bb9;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sd-amount-pill {
        background: linear-gradient(135deg, rgba(244, 143, 177, 0.20), rgba(255, 255, 255, 0.08));
        color: #f69bb9;
        border-color: rgba(244, 143, 177, 0.36);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-rs-pill.is-in,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-rs-buy-btn {
        color: #f48fb1;
        border-color: rgba(244, 143, 177, 0.42);
        background: rgba(244, 143, 177, 0.10);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-rs-pill.is-pre {
        color: #e4e4e7;
        border-color: rgba(255, 255, 255, 0.28);
        background: rgba(255, 255, 255, 0.08);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-page-rail {
        background: rgba(22, 22, 24, 0.86);
        border-color: rgba(255, 255, 255, 0.13);
        box-shadow: 0 8px 26px rgba(0, 0, 0, 0.50), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-edge-handle {
        background: rgba(22, 22, 24, 0.88);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] #nsc-base-orb:hover {
        box-shadow: 0 10px 26px rgba(244, 143, 177, 0.28);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-base-theme-card.is-active {
        box-shadow: 0 2px 10px rgba(244, 143, 177, 0.22);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sm-otp-badge {
        background: var(--nsc-accent-soft);
        border-color: rgba(244, 143, 177, 0.36);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lb-nav:hover:not(:disabled) {
        background: rgba(244, 143, 177, 0.90);
        color: #111112;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ni-dropzone.is-drag,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ni-ins,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ana-tip {
        border-color: rgba(244, 143, 177, 0.34);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-hub-row.has-tone {
        border-left-color: #f48fb1;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-hub-tone-tag {
        background: rgba(244, 143, 177, 0.16);
        color: #f69bb9;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-hub-row.is-tone-post,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-hub-row.is-tone-checkin {
        border-left-color: #d4d4d8;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-hub-tone-tag.is-post,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-hub-tone-tag.is-checkin {
        background: rgba(255, 255, 255, 0.12);
        color: #f2f2f3;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ruling-tag.tone-danger,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ruling-kind.punish,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ruling-warn-text {
        color: #ff6b9d;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ruling-tag.tone-warn,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ruling-tag.tone-indigo,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ruling-tag.tone-success,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ruling-kind.reward {
        color: #f48fb1;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ruling-empty-ok {
        color: #f69bb9;
        background: rgba(244, 143, 177, 0.14);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"][data-nsc-kpi-style="neon"] .nsc-hub-kpi-chip,
      body.nsc-app-active[data-nsc-theme="cat-dark"][data-nsc-feed-style="neon"] .nsc-hub-kpi-strip.is-feed-kpi .nsc-hub-kpi-chip,
      body.nsc-app-active[data-nsc-theme="cat-dark"][data-nsc-feed-style="neon"] .nsc-hub-feed-list .nsc-hub-row {
        border-color: rgba(244, 143, 177, 0.40);
        background: linear-gradient(180deg, rgba(244, 143, 177, 0.08), rgba(255, 255, 255, 0.02));
        box-shadow: 0 2px 12px rgba(244, 143, 177, 0.14);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"][data-nsc-kpi-style="neon"] .nsc-progress-card,
      body.nsc-app-active[data-nsc-theme="cat-dark"][data-nsc-kpi-style="neon"] .nsc-lv-progress-item {
        border-color: rgba(244, 143, 177, 0.36);
        background: linear-gradient(160deg, rgba(244, 143, 177, 0.07), rgba(255, 255, 255, 0.03) 55%, transparent);
        box-shadow: 0 0 20px rgba(244, 143, 177, 0.12);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"][data-nsc-kpi-style="neon"] .nsc-lv-cell {
        background: rgba(244, 143, 177, 0.07);
        border-color: rgba(244, 143, 177, 0.24);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"][data-nsc-kpi-style="neon"] .nsc-lv-cell.is-filled {
        background: linear-gradient(180deg, #f69bb9, #c24c78);
        border-color: rgba(255, 255, 255, 0.45);
        box-shadow: 0 0 8px rgba(244, 143, 177, 0.48);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"][data-nsc-kpi-bar="gradient"] .nsc-progress-card .nsc-hub-kpi div[style*="height:100%"],
      body.nsc-app-active[data-nsc-theme="cat-dark"][data-nsc-kpi-bar="gradient"] .nsc-ana-progress-fill,
      body.nsc-app-active[data-nsc-theme="cat-dark"][data-nsc-kpi-bar="gradient"] .nsc-ana-bar-fill,
      body.nsc-app-active[data-nsc-theme="cat-dark"][data-nsc-kpi-style="neon"][data-nsc-kpi-bar="gradient"] .nsc-lv-cell.is-filled {
        background: linear-gradient(90deg, #f48fb1, #ffffff) !important;
      }
    `,
  });

  registerTheme({
    id: "cat-light",
    name: "雪团猫猫",
    desc: "雪白卡片、墨色气泡与浅樱猫爪",
    baseScheme: "light",
    order: 45,
    tokens: {
      "--nsc-bg": "#ffffff",
      "--nsc-bg-nav": "rgba(244, 244, 246, 0.90)",
      "--nsc-bg-list": "rgba(251, 251, 252, 0.94)",
      "--nsc-bg-chat": "rgba(252, 246, 248, 0.92)",
      "--nsc-bg-right": "rgba(251, 251, 252, 0.94)",
      "--nsc-bg-card": "#ffffff",
      "--nsc-bubble-other": "#ffffff",
      "--nsc-bubble-self": "#292326",
      "--nsc-bubble-self-text": "#ffffff",
      "--nsc-bubble-op": "#fff5f8",
      "--nsc-thread-bg": "rgba(242, 242, 245, 0.92)",
      "--nsc-quote-bg": "rgba(194, 54, 106, 0.06)",
      "--nsc-border": "rgba(20, 20, 22, 0.095)",
      "--nsc-text": "#141416",
      "--nsc-muted": "#626269",
      "--nsc-accent": "#c2366a",
      "--nsc-accent-soft": "rgba(194, 54, 106, 0.11)",
      "--nsc-green": "#c2366a",
      "--nsc-danger": "#be185d",
      "--nsc-success": "#b83264",
      "--nsc-hover": "rgba(20, 20, 22, 0.048)",
      "--nsc-active-item": "rgba(194, 54, 106, 0.11)",
      "--nsc-switch-track": "#d4d4d8",
      "--nsc-switch-border": "rgba(20, 20, 22, 0.18)",
      "--nsc-switch-inactive": "#484348",
      "--nsc-switch-active-bg": "#292326",
      "--nsc-switch-active-text": "#ffffff",
      "--nsc-switch-divider": "rgba(255, 255, 255, 0.24)",
      "--nsc-seg-bg": "rgba(20, 20, 22, 0.075)",
      "--nsc-seg-border": "rgba(20, 20, 22, 0.08)",
      "--nsc-seg-fg": "#626269",
      "--nsc-seg-thumb-bg": "#ffffff",
      "--nsc-seg-thumb-fg": "#141416",
      "--nsc-sel-bg": "rgba(217, 91, 138, 0.24)",
      "--nsc-sel-fg": "#141416",
      "--nsc-sel-self-bg": "rgba(244, 143, 177, 0.36)",
      "--nsc-sel-self-fg": "#ffffff",
      "--nsc-sel-code-bg": "rgba(217, 91, 138, 0.24)",
      "--nsc-sel-code-fg": "#141416",
      "--nsc-unread-dot-bg": "#d95b8a",
      "--nsc-unread-dot-glow": "rgba(217, 91, 138, 0.28)",
    },
    extraCss: catWorkspaceCss("light") + `
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-badge-dot {
        background: var(--nsc-unread-dot-bg, #d95b8a);
        box-shadow: 0 0 0 2px var(--nsc-unread-dot-glow, rgba(217, 91, 138, 0.28));
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-topic-avatar-fb {
        background: linear-gradient(135deg, #242428, #c2366a);
        color: #ffffff;
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-lv-pill[data-lv] {
        color: #c2366a !important;
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-lv-pill[data-lv="1"],
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-lv-pill[data-lv="2"] {
        color: #626269 !important;
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-lv-pill[data-lv="3"],
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-lv-pill[data-lv="4"] {
        color: #292326 !important;
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-lv-pill[data-lv="5"],
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-lv-pill[data-lv="6"] {
        color: #c2366a !important;
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] [data-floor-color] {
        --nsc-fc-fg: #292326;
        --nsc-fc-bg: rgba(20, 20, 22, 0.08);
        --nsc-fc-bd: rgba(20, 20, 22, 0.20);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] [data-floor-color="0"],
      body.nsc-app-active[data-nsc-theme="cat-light"] [data-floor-color="2"],
      body.nsc-app-active[data-nsc-theme="cat-light"] [data-floor-color="4"],
      body.nsc-app-active[data-nsc-theme="cat-light"] [data-floor-color="6"] {
        --nsc-fc-fg: #c2366a;
        --nsc-fc-bg: rgba(194, 54, 106, 0.11);
        --nsc-fc-bd: rgba(194, 54, 106, 0.30);
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-op-pill,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-pin-pill,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-hot-pill {
        background: rgba(194, 54, 106, 0.12);
        color: #b83264;
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-role-pill {
        background: rgba(20, 20, 22, 0.08);
        color: #292326;
        border: 1px solid rgba(20, 20, 22, 0.14);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-role-pill[data-role-tone="scammer"] {
        background: #be185d;
        color: #ffffff;
        border: 1px solid #b83264;
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-role-pill[data-role-tone="muted"] {
        background: rgba(20, 20, 22, 0.06);
        color: #626269;
        border: 1px solid rgba(20, 20, 22, 0.18);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-role-pill[data-role-tone="staff"],
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-role-pill[data-role-tone="mediator"],
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-role-pill[data-role-tone="dev"],
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-role-pill[data-role-tone="verified"] {
        background: rgba(194, 54, 106, 0.12);
        color: #b83264;
        border: 1px solid rgba(194, 54, 106, 0.28);
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-react-pill.is-leg,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-react-pill.is-dislike,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-chat-copy-tip,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-search-source-badge.is-local,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-ni-codebox.is-copied,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-vote-op-btn.is-add,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-sd-state.is-paid,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-hub-delta.pos,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-sm-otp-badge.is-copied {
        color: #c2366a;
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-vote-op-btn.is-del {
        color: #be185d;
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-sn-user,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-sn-kw-post {
        color: #b83264;
        background: rgba(194, 54, 106, 0.11);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-sn-kw-warn {
        color: #ffffff;
        background: #be185d;
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] mark.nsc-hl {
        background: rgba(217, 91, 138, 0.24);
        color: #141416;
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-bubble h1,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-bubble h2,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-bubble h3,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-thread-content h1,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-thread-content h2,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-thread-content h3,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-u-preview h1,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-u-preview h2,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-u-preview h3 {
        color: #b83264;
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-mde-btn[data-snip="tip"],
      body.nsc-app-active[data-nsc-theme="cat-light"] .toolbar-item[data-snip="tip"],
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-mde-btn[data-snip="note"],
      body.nsc-app-active[data-nsc-theme="cat-light"] .toolbar-item[data-snip="note"],
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-mde-btn[data-snip="warn"],
      body.nsc-app-active[data-nsc-theme="cat-light"] .toolbar-item[data-snip="warn"] {
        color: #c2366a !important;
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-mde-btn:hover,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-composer-dock .mde-toolbar .toolbar-item:hover,
      body.nsc-app-active[data-nsc-theme="cat-light"] #nsc-np-editor-host .mde-toolbar .toolbar-item:hover {
        background: rgba(194, 54, 106, 0.12) !important;
        color: #b83264 !important;
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-sd-card::before,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-vote-card::before {
        background: linear-gradient(90deg, #d64b7e, #242428, #f48fb1);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-sd-tag {
        background: rgba(194, 54, 106, 0.12);
        color: #b83264;
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-sd-amount-pill {
        background: linear-gradient(135deg, rgba(194, 54, 106, 0.12), rgba(20, 20, 22, 0.06));
        color: #b83264;
        border-color: rgba(194, 54, 106, 0.28);
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-rs-pill.is-in,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-rs-buy-btn {
        color: #b83264;
        border-color: rgba(194, 54, 106, 0.36);
        background: rgba(194, 54, 106, 0.08);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-rs-pill.is-pre {
        color: #292326;
        border-color: rgba(20, 20, 22, 0.24);
        background: rgba(20, 20, 22, 0.06);
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-page-rail {
        background: rgba(255, 255, 255, 0.86);
        border-color: rgba(20, 20, 22, 0.12);
        box-shadow: 0 6px 22px rgba(20, 20, 22, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.80);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-edge-handle {
        background: rgba(255, 255, 255, 0.88);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] #nsc-base-orb:hover {
        box-shadow: 0 10px 26px rgba(194, 54, 106, 0.22);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-base-theme-card.is-active {
        box-shadow: 0 2px 10px rgba(194, 54, 106, 0.18);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-sm-otp-badge {
        background: var(--nsc-accent-soft);
        border-color: rgba(194, 54, 106, 0.30);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-lb-nav:hover:not(:disabled) {
        background: rgba(194, 54, 106, 0.90);
        color: #ffffff;
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-rail-item.is-current {
        box-shadow: 0 1px 5px rgba(194, 54, 106, 0.32);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-ni-dropzone.is-drag,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-ni-ins,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-ana-tip {
        border-color: rgba(194, 54, 106, 0.28);
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-hub-row.has-tone {
        border-left-color: #c2366a;
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-hub-tone-tag {
        background: rgba(194, 54, 106, 0.11);
        color: #b83264;
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-hub-row.is-tone-post,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-hub-row.is-tone-checkin {
        border-left-color: #292326;
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-hub-tone-tag.is-post,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-hub-tone-tag.is-checkin {
        background: rgba(20, 20, 22, 0.08);
        color: #292326;
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-ruling-tag.tone-danger,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-ruling-kind.punish,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-ruling-warn-text {
        color: #be185d;
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-ruling-tag.tone-warn,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-ruling-tag.tone-indigo,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-ruling-tag.tone-success,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-ruling-kind.reward {
        color: #c2366a;
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-ruling-empty-ok {
        color: #b83264;
        background: rgba(194, 54, 106, 0.11);
      }

      body.nsc-app-active[data-nsc-theme="cat-light"][data-nsc-kpi-style="neon"] .nsc-hub-kpi-chip,
      body.nsc-app-active[data-nsc-theme="cat-light"][data-nsc-feed-style="neon"] .nsc-hub-kpi-strip.is-feed-kpi .nsc-hub-kpi-chip,
      body.nsc-app-active[data-nsc-theme="cat-light"][data-nsc-feed-style="neon"] .nsc-hub-feed-list .nsc-hub-row {
        border-color: rgba(194, 54, 106, 0.34);
        background: linear-gradient(180deg, rgba(194, 54, 106, 0.06), rgba(20, 20, 22, 0.02));
        box-shadow: 0 2px 12px rgba(194, 54, 106, 0.12);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"][data-nsc-kpi-style="neon"] .nsc-progress-card,
      body.nsc-app-active[data-nsc-theme="cat-light"][data-nsc-kpi-style="neon"] .nsc-lv-progress-item {
        border-color: rgba(194, 54, 106, 0.32);
        background: linear-gradient(160deg, rgba(194, 54, 106, 0.06), rgba(20, 20, 22, 0.02) 55%, transparent);
        box-shadow: 0 0 18px rgba(194, 54, 106, 0.10);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"][data-nsc-kpi-style="neon"] .nsc-lv-cell {
        background: rgba(194, 54, 106, 0.06);
        border-color: rgba(194, 54, 106, 0.22);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"][data-nsc-kpi-style="neon"] .nsc-lv-cell.is-filled {
        background: linear-gradient(180deg, #d64b7e, #292326);
        border-color: rgba(194, 54, 106, 0.55);
        box-shadow: 0 0 7px rgba(194, 54, 106, 0.36);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"][data-nsc-kpi-bar="gradient"] .nsc-progress-card .nsc-hub-kpi div[style*="height:100%"],
      body.nsc-app-active[data-nsc-theme="cat-light"][data-nsc-kpi-bar="gradient"] .nsc-ana-progress-fill,
      body.nsc-app-active[data-nsc-theme="cat-light"][data-nsc-kpi-bar="gradient"] .nsc-ana-bar-fill,
      body.nsc-app-active[data-nsc-theme="cat-light"][data-nsc-kpi-style="neon"][data-nsc-kpi-bar="gradient"] .nsc-lv-cell.is-filled {
        background: linear-gradient(90deg, #292326, #d64b7e) !important;
      }
    `,
  });
