  registerTheme({
    id: "starry-night",
    name: "暗夜星空",
    desc: "静谧深空星夜，暖星辉金与绒紫点缀，柔和微星护眼无蓝光",
    baseScheme: "dark",
    order: 40,
    tokens: {
      "--nsc-bg": "#131118",
      "--nsc-bg-nav": "rgba(22, 19, 28, 0.86)",
      "--nsc-bg-list": "rgba(17, 15, 22, 0.92)",
      "--nsc-bg-chat": "rgba(13, 12, 18, 0.91)",
      "--nsc-bg-right": "rgba(18, 16, 24, 0.92)",
      "--nsc-bg-card": "#1e1b26",
      "--nsc-bubble-other": "#1f1c27",
      "--nsc-bubble-self": "#6e4791",
      "--nsc-bubble-self-text": "#faf7ff",
      "--nsc-bubble-op": "#28211b",
      "--nsc-thread-bg": "rgba(26, 23, 33, 0.92)",
      "--nsc-quote-bg": "rgba(235, 217, 184, 0.065)",
      "--nsc-border": "rgba(224, 212, 236, 0.105)",
      "--nsc-text": "#ece7f0",
      "--nsc-muted": "#9f97ab",
      "--nsc-accent": "#d4a259",
      "--nsc-accent-soft": "rgba(212, 162, 89, 0.18)",
      "--nsc-green": "#4ade80",
      "--nsc-danger": "#f87171",
      "--nsc-success": "#34d399",
      "--nsc-hover": "rgba(235, 218, 188, 0.068)",
      "--nsc-active-item": "rgba(212, 162, 89, 0.18)",
      "--nsc-switch-track": "#16131d",
      "--nsc-switch-border": "rgba(224, 212, 236, 0.16)",
      "--nsc-switch-inactive": "#9f97ab",
      "--nsc-switch-active-bg": "#2d2839",
      "--nsc-switch-active-text": "#f3eef8",
      "--nsc-switch-divider": "rgba(224, 212, 236, 0.12)",
      "--nsc-seg-bg": "rgba(224, 212, 236, 0.08)",
      "--nsc-seg-border": "rgba(224, 212, 236, 0.10)",
      "--nsc-seg-fg": "#9f97ab",
      "--nsc-seg-thumb-bg": "#2e293a",
      "--nsc-seg-thumb-fg": "#f3eef8",
      "--nsc-sel-bg": "rgba(212, 162, 89, 0.34)",
      "--nsc-sel-fg": "#ffffff",
      "--nsc-sel-self-bg": "rgba(20, 14, 32, 0.56)",
      "--nsc-sel-self-fg": "#ffffff",
      "--nsc-sel-code-bg": "rgba(164, 126, 214, 0.34)",
      "--nsc-sel-code-fg": "#ffffff",
      "--nsc-unread-dot-bg": "#d4a259",
      "--nsc-unread-dot-glow": "rgba(212, 162, 89, 0.38)",
    },
    extraCss: `
      body.nsc-app-active[data-nsc-theme="starry-night"],
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] {
        --nsc-shadow: 0 28px 78px rgba(4, 3, 8, 0.72), 0 0 0 1px rgba(224, 212, 236, 0.11), inset 0 1px 0 rgba(242, 224, 192, 0.07);
        --nsc-seg-thumb-shadow: 0 1px 3px rgba(0, 0, 0, 0.42), inset 0 0 0 0.5px rgba(242, 224, 192, 0.12);
        background:
          radial-gradient(1.2px 1.2px at 18px 26px, rgba(255, 248, 232, 0.72) 0%, transparent 100%),
          radial-gradient(1px 1px at 94px 68px, rgba(236, 220, 248, 0.56) 0%, transparent 100%),
          radial-gradient(1.4px 1.4px at 162px 138px, rgba(244, 214, 162, 0.62) 0%, transparent 100%),
          radial-gradient(1px 1px at 212px 44px, rgba(255, 248, 232, 0.46) 0%, transparent 100%),
          radial-gradient(1.1px 1.1px at 56px 192px, rgba(230, 212, 244, 0.50) 0%, transparent 100%),
          radial-gradient(1px 1px at 134px 218px, rgba(255, 244, 220, 0.42) 0%, transparent 100%),
          radial-gradient(1.2px 1.2px at 42px 84px, rgba(255, 246, 226, 0.52) 0%, transparent 100%),
          radial-gradient(1px 1px at 186px 196px, rgba(226, 206, 242, 0.42) 0%, transparent 100%),
          radial-gradient(1.5px 1.5px at 284px 112px, rgba(242, 208, 152, 0.56) 0%, transparent 100%),
          radial-gradient(1px 1px at 128px 274px, rgba(255, 250, 236, 0.40) 0%, transparent 100%),
          radial-gradient(1.3px 1.3px at 312px 26px, rgba(238, 224, 250, 0.54) 0%, transparent 100%),
          radial-gradient(1.6px 1.6px at 88px 342px, rgba(248, 224, 178, 0.48) 0%, transparent 100%),
          radial-gradient(1.2px 1.2px at 382px 184px, rgba(236, 220, 248, 0.44) 0%, transparent 100%),
          radial-gradient(1.4px 1.4px at 264px 412px, rgba(255, 246, 226, 0.42) 0%, transparent 100%),
          radial-gradient(ellipse 68% 48% at 16% 6%, rgba(148, 108, 186, 0.11), transparent 62%),
          radial-gradient(ellipse 56% 44% at 86% 90%, rgba(212, 162, 89, 0.08), transparent 60%),
          radial-gradient(ellipse 46% 38% at 54% 46%, rgba(196, 134, 158, 0.045), transparent 65%),
          #0b0a0f !important;
        background-size:
          240px 240px, 240px 240px, 240px 240px, 240px 240px, 240px 240px, 240px 240px,
          330px 330px, 330px 330px, 330px 330px, 330px 330px,
          470px 470px, 470px 470px, 470px 470px, 470px 470px,
          100% 100%, 100% 100%, 100% 100%, auto !important;
        color: #ece7f0 !important;
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] > header,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] > header {
        background: rgba(16, 14, 22, 0.90) !important;
        border-bottom: 1px solid rgba(224, 212, 236, 0.09) !important;
        color: #ece7f0 !important;
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-pane-chat,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-pane-chat {
        background-color: var(--nsc-bg-chat);
        background-image:
          radial-gradient(1px 1px at 32px 48px, rgba(255, 248, 232, 0.28) 0%, transparent 100%),
          radial-gradient(1px 1px at 144px 96px, rgba(236, 220, 248, 0.22) 0%, transparent 100%),
          radial-gradient(1.2px 1.2px at 208px 176px, rgba(244, 214, 162, 0.24) 0%, transparent 100%),
          radial-gradient(1px 1px at 78px 214px, rgba(255, 246, 226, 0.20) 0%, transparent 100%),
          radial-gradient(1.1px 1.1px at 276px 64px, rgba(232, 216, 246, 0.20) 0%, transparent 100%),
          radial-gradient(ellipse 60% 42% at 14% 8%, rgba(148, 108, 186, 0.065), transparent 62%),
          radial-gradient(ellipse 52% 40% at 88% 92%, rgba(212, 162, 89, 0.055), transparent 60%);
        background-size:
          240px 240px, 240px 240px, 240px 240px, 240px 240px, 330px 330px,
          100% 100%, 100% 100%;
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] #nsc-app-shell ::-webkit-scrollbar-thumb,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] #nsc-app-shell ::-webkit-scrollbar-thumb {
        background: rgba(224, 212, 236, 0.22);
      }
      body.nsc-app-active[data-nsc-theme="starry-night"] #nsc-app-shell ::-webkit-scrollbar-thumb:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] #nsc-app-shell ::-webkit-scrollbar-thumb:hover {
        background: rgba(212, 162, 89, 0.42);
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-msg.is-self > .nsc-msg-main > .nsc-bubble-row > .nsc-bubble,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-msg.is-self > .nsc-msg-main > .nsc-bubble-row > .nsc-bubble,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-thread-item.is-self-thread > .nsc-thread-body > .nsc-thread-content,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-thread-item.is-self-thread > .nsc-thread-body > .nsc-thread-content {
        background: linear-gradient(180deg, #79529d 0%, #633f85 100%);
        color: #faf7ff;
        box-shadow: 0 2px 10px rgba(10, 6, 18, 0.42), inset 0 0 0 1px rgba(212, 162, 89, 0.16);
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-nav-item.is-active,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-nav-item.is-active {
        color: #16121b;
        box-shadow: 0 2px 10px rgba(212, 162, 89, 0.24);
      }
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-nav-item.group-browse,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-nav-item.group-browse {
        color: var(--nsc-nav-browse-fg, #e0b978);
      }
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-nav-item.group-browse:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-nav-item.group-browse:hover {
        background: rgba(212, 162, 89, 0.13);
        color: var(--nsc-nav-browse-fg, #f0cf95);
      }
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-nav-item.group-browse .nsc-nav-badge,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-nav-item.group-browse .nsc-nav-badge {
        background: rgba(212, 162, 89, 0.18);
        color: var(--nsc-nav-browse-fg, #e0b978);
      }
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-nav-item.group-browse.is-active,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-nav-item.group-browse.is-active {
        background: var(--nsc-nav-browse-active, linear-gradient(135deg, #d8aa63, #b9833a));
        color: #16121b;
        box-shadow: 0 2px 10px rgba(212, 162, 89, 0.28);
      }
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-nav-item.group-browse.is-active .nsc-nav-badge,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-nav-item.group-browse.is-active .nsc-nav-badge {
        background: rgba(22, 18, 27, 0.20);
        color: #16121b;
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-nav-item.group-msg,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-nav-item.group-msg {
        color: var(--nsc-nav-msg-fg, #e89bb8);
      }
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-nav-item.group-msg:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-nav-item.group-msg:hover {
        background: rgba(232, 155, 184, 0.13);
        color: var(--nsc-nav-msg-fg, #f4bdd2);
      }
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-nav-item.group-msg .nsc-nav-badge,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-nav-item.group-msg .nsc-nav-badge {
        background: rgba(232, 155, 184, 0.18);
        color: var(--nsc-nav-msg-fg, #e89bb8);
      }
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-nav-item.group-msg.is-active,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-nav-item.group-msg.is-active {
        background: var(--nsc-nav-msg-active, linear-gradient(135deg, #c9648a, #a6466c));
        color: #ffffff;
        box-shadow: 0 2px 10px rgba(201, 100, 138, 0.28);
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-nav-item.group-board,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-nav-item.group-board {
        color: var(--nsc-nav-board-fg, #c6bed4);
      }
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-nav-item.group-board:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-nav-item.group-board:hover {
        background: rgba(182, 154, 218, 0.11);
        color: var(--nsc-nav-board-fg, #e5ddf0);
      }
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-nav-item.group-board .nsc-nav-badge,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-nav-item.group-board .nsc-nav-badge {
        background: rgba(182, 154, 218, 0.17);
        color: var(--nsc-nav-board-fg, #cbb2ea);
      }
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-nav-item.group-board.is-active,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-nav-item.group-board.is-active {
        background: var(--nsc-nav-board-active, linear-gradient(135deg, #865fb0, #6c4796));
        color: #ffffff;
        box-shadow: 0 2px 10px rgba(134, 95, 176, 0.30);
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-nav-item.group-admin,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-nav-item.group-admin {
        color: var(--nsc-nav-admin-fg, #b9a48a);
      }
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-nav-item.group-admin:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-nav-item.group-admin:hover {
        background: rgba(212, 162, 89, 0.11);
        color: var(--nsc-nav-admin-fg, #e0b978);
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-quick-btn.is-primary,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-quick-btn.is-primary,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-guest-btn.is-primary,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-guest-btn.is-primary {
        background: linear-gradient(180deg, #deb168 0%, #c18c42 100%);
        color: #16121b !important;
        border-color: transparent;
        box-shadow: 0 2px 8px rgba(212, 162, 89, 0.26);
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-send-btn,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-send-btn,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-composer-dock .topic-select .submit.btn,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-composer-dock .topic-select .submit.btn,
      body.nsc-app-active[data-nsc-theme="starry-night"] #nsc-np-editor-host .topic-select .submit.btn,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] #nsc-np-editor-host .topic-select .submit.btn,
      body.nsc-app-active[data-nsc-theme="starry-night"] #nsc-edit-editor-host .topic-select .submit.btn,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] #nsc-edit-editor-host .topic-select .submit.btn {
        color: #16121b !important;
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-mac-btn.primary,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-mac-btn.primary,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-checkin-btn.primary,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-checkin-btn.primary,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-checkin-btn.primary:hover:not(:disabled),
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-checkin-btn.primary:hover:not(:disabled),
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-base-nav-item.is-active,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-base-nav-item.is-active,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-badge-delta,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-badge-delta,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-floor-jump-btn:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-floor-jump-btn:hover,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-ni-ins:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-ni-ins:hover,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-sm-otp-badge:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-sm-otp-badge:hover,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-lightbox-icon-btn.is-active,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-lightbox-icon-btn.is-active,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-vote-btn,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-vote-btn,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-vote-opt.is-selected .nsc-vote-opt-check,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-vote-opt.is-selected .nsc-vote-opt-check,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-sd-pay-btn,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-sd-pay-btn,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-ag-msg.is-self .nsc-ag-bubble,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-ag-msg.is-self .nsc-ag-bubble,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-update-btn .nsc-nav-badge,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-update-btn .nsc-nav-badge {
        color: #16121b;
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-lightbox-icon-btn.is-active,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-lightbox-icon-btn.is-active,
      body.nsc-app-active[data-nsc-theme="starry-night"] .editor-top-button[data-nsc-screen="wide"],
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .editor-top-button[data-nsc-screen="wide"],
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-mde-btn[data-nsc-screen="wide"],
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-mde-btn[data-nsc-screen="wide"] {
        color: #16121b !important;
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-rail-item.is-current,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-rail-item.is-current {
        color: #16121b;
        box-shadow: 0 1px 6px rgba(212, 162, 89, 0.34);
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-badge-dot,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-badge-dot {
        background: var(--nsc-unread-dot-bg, #d4a259);
        box-shadow: 0 0 6px var(--nsc-unread-dot-glow, rgba(212, 162, 89, 0.48));
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-topic-avatar-fb,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-topic-avatar-fb {
        background: linear-gradient(135deg, #74519c, #c4914a);
        color: #faf7ff;
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-profile-banner,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-profile-banner {
        background:
          radial-gradient(1.2px 1.2px at 18% 28%, rgba(255, 248, 232, 0.65) 0%, transparent 100%),
          radial-gradient(1px 1px at 42% 62%, rgba(244, 214, 162, 0.55) 0%, transparent 100%),
          radial-gradient(1.3px 1.3px at 76% 30%, rgba(236, 220, 248, 0.58) 0%, transparent 100%),
          radial-gradient(1px 1px at 88% 72%, rgba(255, 248, 232, 0.45) 0%, transparent 100%),
          linear-gradient(135deg, #271b3d 0%, #4b3169 52%, #6e4e35 100%);
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-lv-pill[data-lv="4"],
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-lv-pill[data-lv="4"] {
        color: #e6a6c7 !important;
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] [data-floor-color="0"],
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] [data-floor-color="0"] {
        --nsc-fc-fg: #e2b870;
        --nsc-fc-bg: rgba(212, 162, 89, 0.18);
        --nsc-fc-bd: rgba(212, 162, 89, 0.40);
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-sn-user,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-sn-user {
        color: #e2b870;
        background: rgba(212, 162, 89, 0.18);
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-role-pill[data-role-tone="staff"],
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-role-pill[data-role-tone="staff"] {
        background: rgba(212, 162, 89, 0.20);
        color: #ebd09e;
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-mde-btn[data-snip="note"],
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-mde-btn[data-snip="note"],
      body.nsc-app-active[data-nsc-theme="starry-night"] .toolbar-item[data-snip="note"],
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .toolbar-item[data-snip="note"] {
        color: #d4a259 !important;
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-mde-btn:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-mde-btn:hover,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-composer-dock .mde-toolbar .toolbar-item:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-composer-dock .mde-toolbar .toolbar-item:hover,
      body.nsc-app-active[data-nsc-theme="starry-night"] #nsc-np-editor-host .mde-toolbar .toolbar-item:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] #nsc-np-editor-host .mde-toolbar .toolbar-item:hover {
        background: rgba(212, 162, 89, 0.16) !important;
        color: #f0cf95 !important;
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-sd-card::before,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-sd-card::before,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-vote-card::before,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-vote-card::before {
        background: linear-gradient(90deg, rgba(212, 162, 89, 0.65), rgba(154, 114, 204, 0.58), rgba(204, 134, 164, 0.48));
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-sd-amount-pill,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-sd-amount-pill {
        background: linear-gradient(135deg, rgba(212, 162, 89, 0.20), rgba(146, 108, 196, 0.22));
        color: #ebd09e;
        border-color: rgba(212, 162, 89, 0.36);
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-page-rail,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-page-rail {
        background: rgba(24, 21, 32, 0.84);
        border-color: rgba(224, 212, 236, 0.13);
        box-shadow: 0 8px 26px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(240, 224, 192, 0.08);
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-edge-handle,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-edge-handle {
        background: rgba(26, 22, 35, 0.86);
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] #nsc-base-orb:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] #nsc-base-orb:hover {
        box-shadow: 0 10px 26px rgba(212, 162, 89, 0.28);
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-base-theme-card.is-active,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-base-theme-card.is-active {
        box-shadow: 0 2px 10px rgba(212, 162, 89, 0.22);
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-sm-otp-badge,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-sm-otp-badge {
        background: var(--nsc-accent-soft);
        border-color: rgba(212, 162, 89, 0.36);
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-lb-nav:hover:not(:disabled),
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-lb-nav:hover:not(:disabled) {
        background: rgba(212, 162, 89, 0.88);
        color: #16121b;
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-ni-dropzone.is-drag,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-ni-dropzone.is-drag,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-ni-ins,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-ni-ins,
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-ana-tip,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-ana-tip {
        border-color: rgba(212, 162, 89, 0.32);
      }

      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-hub-row.is-tone-reply,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-hub-row.is-tone-reply {
        border-left-color: #d4a259;
      }
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-hub-tone-tag.is-reply,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-hub-tone-tag.is-reply {
        background: rgba(212, 162, 89, 0.16);
        color: #e8c486;
      }
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-hub-row.is-tone-upvote-in,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-hub-row.is-tone-upvote-in {
        border-left-color: #c084fc;
      }
      body.nsc-app-active[data-nsc-theme="starry-night"] .nsc-hub-tone-tag.is-upvote-in,
      body.nsc-app-active.dark-layout[data-nsc-theme="starry-night"] .nsc-hub-tone-tag.is-upvote-in {
        background: rgba(192, 132, 252, 0.16);
        color: #d8b4fe;
      }

      body.nsc-app-active[data-nsc-theme="starry-night"][data-nsc-kpi-style="neon"] .nsc-hub-kpi-chip,
      body.nsc-app-active[data-nsc-theme="starry-night"][data-nsc-feed-style="neon"] .nsc-hub-kpi-strip.is-feed-kpi .nsc-hub-kpi-chip,
      body.nsc-app-active[data-nsc-theme="starry-night"][data-nsc-feed-style="neon"] .nsc-hub-feed-list .nsc-hub-row {
        border-color: rgba(212, 162, 89, 0.38);
        background: linear-gradient(180deg, rgba(212, 162, 89, 0.08), rgba(148, 108, 186, 0.04));
        box-shadow: 0 2px 12px rgba(212, 162, 89, 0.14);
      }
      body.nsc-app-active[data-nsc-theme="starry-night"][data-nsc-kpi-style="neon"] .nsc-progress-card,
      body.nsc-app-active[data-nsc-theme="starry-night"][data-nsc-kpi-style="neon"] .nsc-lv-progress-item {
        border-color: rgba(212, 162, 89, 0.36);
        background: linear-gradient(160deg, rgba(212, 162, 89, 0.07), rgba(148, 108, 186, 0.05) 55%, transparent);
        box-shadow: 0 0 20px rgba(212, 162, 89, 0.11);
      }
      body.nsc-app-active[data-nsc-theme="starry-night"][data-nsc-kpi-style="neon"] .nsc-lv-cell {
        background: rgba(212, 162, 89, 0.07);
        border-color: rgba(212, 162, 89, 0.24);
      }
      body.nsc-app-active[data-nsc-theme="starry-night"][data-nsc-kpi-style="neon"] .nsc-lv-cell.is-filled {
        background: linear-gradient(180deg, #e2b870, #b88136);
        border-color: rgba(242, 214, 162, 0.72);
        box-shadow: 0 0 8px rgba(212, 162, 89, 0.48);
      }
      body.nsc-app-active[data-nsc-theme="starry-night"][data-nsc-kpi-bar="gradient"] .nsc-progress-card .nsc-hub-kpi div[style*="height:100%"],
      body.nsc-app-active[data-nsc-theme="starry-night"][data-nsc-kpi-bar="gradient"] .nsc-ana-progress-fill,
      body.nsc-app-active[data-nsc-theme="starry-night"][data-nsc-kpi-bar="gradient"] .nsc-ana-bar-fill {
        background: linear-gradient(90deg, #d4a259, #9a68b8, #d48ba8) !important;
      }
      body.nsc-app-active[data-nsc-theme="starry-night"][data-nsc-kpi-style="neon"][data-nsc-kpi-bar="gradient"] .nsc-lv-cell.is-filled {
        background: linear-gradient(135deg, #d4a259, #a855f7);
        box-shadow: 0 0 9px rgba(168, 85, 247, 0.42);
      }
    `,
  });
