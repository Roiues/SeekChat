  registerTheme({
    id: "cat-dark",
    name: "墨影猫猫",
    desc: "纯黑底与奶白文字，搭配粉红肉垫点缀与淡猫爪底纹",
    baseScheme: "dark",
    order: 40,
    tokens: {
      "--nsc-bg": "#111112",
      "--nsc-bg-nav": "rgba(18, 18, 20, 0.90)",
      "--nsc-bg-list": "rgba(14, 14, 15, 0.94)",
      "--nsc-bg-chat": "rgba(11, 11, 12, 0.94)",
      "--nsc-bg-right": "rgba(15, 15, 17, 0.94)",
      "--nsc-bg-card": "#1a1a1d",
      "--nsc-bubble-other": "#1c1c1f",
      "--nsc-bubble-self": "#b8456f",
      "--nsc-bubble-self-text": "#ffffff",
      "--nsc-bubble-op": "#231a1e",
      "--nsc-thread-bg": "rgba(22, 22, 24, 0.94)",
      "--nsc-quote-bg": "rgba(244, 143, 177, 0.075)",
      "--nsc-border": "rgba(255, 255, 255, 0.105)",
      "--nsc-text": "#f2f2f3",
      "--nsc-muted": "#a1a1a8",
      "--nsc-accent": "#f48fb1",
      "--nsc-accent-soft": "rgba(244, 143, 177, 0.16)",
      "--nsc-green": "#f48fb1",
      "--nsc-danger": "#ff6b9d",
      "--nsc-success": "#f48fb1",
      "--nsc-hover": "rgba(255, 255, 255, 0.065)",
      "--nsc-active-item": "rgba(244, 143, 177, 0.16)",
      "--nsc-switch-track": "#161618",
      "--nsc-switch-border": "rgba(255, 255, 255, 0.16)",
      "--nsc-switch-inactive": "#a1a1a8",
      "--nsc-switch-active-bg": "#2b2b30",
      "--nsc-switch-active-text": "#f2f2f3",
      "--nsc-switch-divider": "rgba(255, 255, 255, 0.12)",
      "--nsc-seg-bg": "rgba(255, 255, 255, 0.08)",
      "--nsc-seg-border": "rgba(255, 255, 255, 0.10)",
      "--nsc-seg-fg": "#a1a1a8",
      "--nsc-seg-thumb-bg": "#2b2b30",
      "--nsc-seg-thumb-fg": "#f2f2f3",
      "--nsc-sel-bg": "rgba(244, 143, 177, 0.34)",
      "--nsc-sel-fg": "#ffffff",
      "--nsc-sel-self-bg": "rgba(17, 17, 18, 0.56)",
      "--nsc-sel-self-fg": "#ffffff",
      "--nsc-sel-code-bg": "rgba(244, 143, 177, 0.32)",
      "--nsc-sel-code-fg": "#ffffff",
      "--nsc-unread-dot-bg": "#f48fb1",
      "--nsc-unread-dot-glow": "rgba(244, 143, 177, 0.44)",
    },
    extraCss: `
      body.nsc-app-active[data-nsc-theme="cat-dark"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] {
        --nsc-shadow: 0 28px 76px rgba(0, 0, 0, 0.78), 0 0 0 1px rgba(255, 255, 255, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.06);
        --nsc-seg-thumb-shadow: 0 1px 3px rgba(0, 0, 0, 0.45), inset 0 0 0 0.5px rgba(255, 255, 255, 0.10);
        background-color: #0a0a0b !important;
        background-image:
          radial-gradient(ellipse 9px 7px at 48px 58px, rgba(244, 143, 177, 0.10) 0%, rgba(244, 143, 177, 0.10) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 36px 46px, rgba(244, 143, 177, 0.095) 0%, rgba(244, 143, 177, 0.095) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 44px 41px, rgba(244, 143, 177, 0.095) 0%, rgba(244, 143, 177, 0.095) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 52px 41px, rgba(244, 143, 177, 0.095) 0%, rgba(244, 143, 177, 0.095) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 60px 46px, rgba(244, 143, 177, 0.095) 0%, rgba(244, 143, 177, 0.095) 72%, transparent 76%),
          radial-gradient(ellipse 9px 7px at 168px 178px, rgba(255, 255, 255, 0.055) 0%, rgba(255, 255, 255, 0.055) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 156px 166px, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.05) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 164px 161px, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.05) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 172px 161px, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.05) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 180px 166px, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.05) 72%, transparent 76%),
          radial-gradient(ellipse 58% 44% at 14% 8%, rgba(244, 143, 177, 0.075), transparent 62%),
          radial-gradient(ellipse 52% 40% at 88% 92%, rgba(255, 255, 255, 0.04), transparent 60%) !important;
        background-size:
          240px 240px, 240px 240px, 240px 240px, 240px 240px, 240px 240px,
          240px 240px, 240px 240px, 240px 240px, 240px 240px, 240px 240px,
          100% 100%, 100% 100% !important;
        color: #f2f2f3 !important;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] > header,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] > header {
        background: rgba(14, 14, 15, 0.92) !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.09) !important;
        color: #f2f2f3 !important;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-pane-chat,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-pane-chat {
        background-color: var(--nsc-bg-chat);
        background-image:
          radial-gradient(ellipse 9px 7px at 64px 72px, rgba(244, 143, 177, 0.048) 0%, rgba(244, 143, 177, 0.048) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 52px 60px, rgba(244, 143, 177, 0.045) 0%, rgba(244, 143, 177, 0.045) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 60px 55px, rgba(244, 143, 177, 0.045) 0%, rgba(244, 143, 177, 0.045) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 68px 55px, rgba(244, 143, 177, 0.045) 0%, rgba(244, 143, 177, 0.045) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 76px 60px, rgba(244, 143, 177, 0.045) 0%, rgba(244, 143, 177, 0.045) 72%, transparent 76%),
          radial-gradient(ellipse 9px 7px at 184px 192px, rgba(255, 255, 255, 0.032) 0%, rgba(255, 255, 255, 0.032) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 172px 180px, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.03) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 180px 175px, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.03) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 188px 175px, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.03) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 196px 180px, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.03) 72%, transparent 76%);
        background-size: 240px 240px;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] #nsc-app-shell ::-webkit-scrollbar-thumb,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] #nsc-app-shell ::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.22);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] #nsc-app-shell ::-webkit-scrollbar-thumb:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] #nsc-app-shell ::-webkit-scrollbar-thumb:hover {
        background: rgba(244, 143, 177, 0.45);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-msg.is-self > .nsc-msg-main > .nsc-bubble-row > .nsc-bubble,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-msg.is-self > .nsc-msg-main > .nsc-bubble-row > .nsc-bubble,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-thread-item.is-self-thread > .nsc-thread-body > .nsc-thread-content,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-thread-item.is-self-thread > .nsc-thread-body > .nsc-thread-content {
        background: linear-gradient(180deg, #c24c78 0%, #a83b64 100%);
        color: #ffffff;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.42), inset 0 0 0 1px rgba(255, 255, 255, 0.14);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-nav-item.is-active,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-nav-item.is-active {
        color: #111112;
        box-shadow: 0 2px 10px rgba(244, 143, 177, 0.24);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-nav-item.group-browse,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-nav-item.group-browse {
        color: var(--nsc-nav-browse-fg, #f2f2f3);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-nav-item.group-browse:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-nav-item.group-browse:hover {
        background: rgba(255, 255, 255, 0.10);
        color: var(--nsc-nav-browse-fg, #ffffff);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-nav-item.group-browse .nsc-nav-badge,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-nav-item.group-browse .nsc-nav-badge {
        background: rgba(255, 255, 255, 0.14);
        color: var(--nsc-nav-browse-fg, #f2f2f3);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-nav-item.group-browse.is-active,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-nav-item.group-browse.is-active {
        background: var(--nsc-nav-browse-active, #f5f5f7);
        color: #111112;
        box-shadow: 0 2px 10px rgba(255, 255, 255, 0.18);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-nav-item.group-browse.is-active .nsc-nav-badge,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-nav-item.group-browse.is-active .nsc-nav-badge {
        background: rgba(17, 17, 18, 0.14);
        color: #111112;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-nav-item.group-msg,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-nav-item.group-msg {
        color: var(--nsc-nav-msg-fg, #f48fb1);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-nav-item.group-msg:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-nav-item.group-msg:hover {
        background: rgba(244, 143, 177, 0.14);
        color: var(--nsc-nav-msg-fg, #f69bb9);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-nav-item.group-msg .nsc-nav-badge,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-nav-item.group-msg .nsc-nav-badge {
        background: rgba(244, 143, 177, 0.18);
        color: var(--nsc-nav-msg-fg, #f48fb1);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-nav-item.group-msg.is-active,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-nav-item.group-msg.is-active {
        background: var(--nsc-nav-msg-active, #f48fb1);
        color: #111112;
        box-shadow: 0 2px 10px rgba(244, 143, 177, 0.28);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-nav-item.group-msg.is-active .nsc-nav-badge,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-nav-item.group-msg.is-active .nsc-nav-badge {
        background: rgba(17, 17, 18, 0.16);
        color: #111112;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-nav-item.group-board,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-nav-item.group-board {
        color: var(--nsc-nav-board-fg, #c8c8ce);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-nav-item.group-board:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-nav-item.group-board:hover {
        background: rgba(255, 255, 255, 0.08);
        color: var(--nsc-nav-board-fg, #ffffff);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-nav-item.group-board .nsc-nav-badge,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-nav-item.group-board .nsc-nav-badge {
        background: rgba(255, 255, 255, 0.12);
        color: var(--nsc-nav-board-fg, #f48fb1);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-nav-item.group-board.is-active,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-nav-item.group-board.is-active {
        background: var(--nsc-nav-board-active, #2b2b30);
        color: #f48fb1;
        box-shadow: inset 0 0 0 1px rgba(244, 143, 177, 0.42), 0 2px 8px rgba(0, 0, 0, 0.36);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-nav-item.group-admin,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-nav-item.group-admin {
        color: var(--nsc-nav-admin-fg, #a1a1a8);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-nav-item.group-admin:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-nav-item.group-admin:hover {
        background: rgba(244, 143, 177, 0.12);
        color: var(--nsc-nav-admin-fg, #f48fb1);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-quick-btn.is-primary,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-quick-btn.is-primary,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-guest-btn.is-primary,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-guest-btn.is-primary {
        background: linear-gradient(180deg, #f69bb9 0%, #e8779f 100%);
        color: #111112 !important;
        border-color: transparent;
        box-shadow: 0 2px 8px rgba(244, 143, 177, 0.28);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-send-btn,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-send-btn,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-composer-dock .topic-select .submit.btn,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-composer-dock .topic-select .submit.btn,
      body.nsc-app-active[data-nsc-theme="cat-dark"] #nsc-np-editor-host .topic-select .submit.btn,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] #nsc-np-editor-host .topic-select .submit.btn,
      body.nsc-app-active[data-nsc-theme="cat-dark"] #nsc-edit-editor-host .topic-select .submit.btn,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] #nsc-edit-editor-host .topic-select .submit.btn,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lightbox-icon-btn.is-active,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-lightbox-icon-btn.is-active,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .editor-top-button[data-nsc-screen="wide"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .editor-top-button[data-nsc-screen="wide"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-mde-btn[data-nsc-screen="wide"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-mde-btn[data-nsc-screen="wide"] {
        color: #111112 !important;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-mac-btn.primary,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-mac-btn.primary,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-checkin-btn.primary,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-checkin-btn.primary,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-checkin-btn.primary:hover:not(:disabled),
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-checkin-btn.primary:hover:not(:disabled),
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-base-nav-item.is-active,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-base-nav-item.is-active,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-badge-delta,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-badge-delta,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-floor-jump-btn:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-floor-jump-btn:hover,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ni-ins:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-ni-ins:hover,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sm-otp-badge:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-sm-otp-badge:hover,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-vote-btn,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-vote-btn,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-vote-opt.is-selected .nsc-vote-opt-check,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-vote-opt.is-selected .nsc-vote-opt-check,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sd-pay-btn,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-sd-pay-btn,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ag-msg.is-self .nsc-ag-bubble,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-ag-msg.is-self .nsc-ag-bubble,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-update-btn .nsc-nav-badge,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-update-btn .nsc-nav-badge,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-rs-buy-btn:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-rs-buy-btn:hover {
        color: #111112;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-rail-item.is-current,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-rail-item.is-current {
        color: #111112;
        box-shadow: 0 1px 6px rgba(244, 143, 177, 0.36);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-badge-dot,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-badge-dot {
        background: var(--nsc-unread-dot-bg, #f48fb1);
        box-shadow: 0 0 6px var(--nsc-unread-dot-glow, rgba(244, 143, 177, 0.50));
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-topic-avatar-fb,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-topic-avatar-fb {
        background: linear-gradient(135deg, #2b2b30, #b8456f);
        color: #ffffff;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-profile-banner,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-profile-banner {
        background:
          radial-gradient(ellipse 8px 6px at 22% 58%, rgba(244, 143, 177, 0.36) 0%, rgba(244, 143, 177, 0.36) 72%, transparent 76%),
          radial-gradient(ellipse 3.2px 4px at 19% 40%, rgba(244, 143, 177, 0.32) 0%, rgba(244, 143, 177, 0.32) 72%, transparent 76%),
          radial-gradient(ellipse 3.2px 4px at 21.5% 32%, rgba(244, 143, 177, 0.32) 0%, rgba(244, 143, 177, 0.32) 72%, transparent 76%),
          radial-gradient(ellipse 3.2px 4px at 24% 34%, rgba(244, 143, 177, 0.32) 0%, rgba(244, 143, 177, 0.32) 72%, transparent 76%),
          radial-gradient(ellipse 3.2px 4px at 26% 44%, rgba(244, 143, 177, 0.32) 0%, rgba(244, 143, 177, 0.32) 72%, transparent 76%),
          radial-gradient(ellipse 8px 6px at 78% 48%, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.22) 72%, transparent 76%),
          radial-gradient(ellipse 3.2px 4px at 75% 30%, rgba(255, 255, 255, 0.20) 0%, rgba(255, 255, 255, 0.20) 72%, transparent 76%),
          radial-gradient(ellipse 3.2px 4px at 77.5% 22%, rgba(255, 255, 255, 0.20) 0%, rgba(255, 255, 255, 0.20) 72%, transparent 76%),
          radial-gradient(ellipse 3.2px 4px at 80% 24%, rgba(255, 255, 255, 0.20) 0%, rgba(255, 255, 255, 0.20) 72%, transparent 76%),
          radial-gradient(ellipse 3.2px 4px at 82% 34%, rgba(255, 255, 255, 0.20) 0%, rgba(255, 255, 255, 0.20) 72%, transparent 76%),
          linear-gradient(135deg, #141416 0%, #26262b 58%, #59263a 100%);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv] {
        color: #f48fb1 !important;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="1"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="1"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="2"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="2"] {
        color: #a1a1a8 !important;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="3"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="3"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="4"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="4"] {
        color: #e4e4e7 !important;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="5"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="5"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="6"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-lv-pill[data-lv="6"] {
        color: #f48fb1 !important;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] [data-floor-color],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] [data-floor-color] {
        --nsc-fc-fg: #e4e4e7;
        --nsc-fc-bg: rgba(255, 255, 255, 0.10);
        --nsc-fc-bd: rgba(255, 255, 255, 0.22);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] [data-floor-color="0"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] [data-floor-color="0"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] [data-floor-color="2"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] [data-floor-color="2"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] [data-floor-color="4"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] [data-floor-color="4"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] [data-floor-color="6"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] [data-floor-color="6"] {
        --nsc-fc-fg: #f48fb1;
        --nsc-fc-bg: rgba(244, 143, 177, 0.16);
        --nsc-fc-bd: rgba(244, 143, 177, 0.38);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-op-pill,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-op-pill,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-pin-pill,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-pin-pill,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-hot-pill,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-hot-pill {
        background: rgba(244, 143, 177, 0.18);
        color: #f69bb9;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-role-pill,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-role-pill {
        background: rgba(255, 255, 255, 0.12);
        color: #f2f2f3;
        border: 1px solid rgba(255, 255, 255, 0.16);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="scammer"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="scammer"] {
        background: #be185d;
        color: #ffffff;
        border: 1px solid rgba(244, 143, 177, 0.45);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="muted"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="muted"] {
        background: rgba(255, 255, 255, 0.08);
        color: #a1a1a8;
        border: 1px solid rgba(255, 255, 255, 0.18);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="staff"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="staff"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="mediator"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="mediator"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="dev"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="dev"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="verified"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-role-pill[data-role-tone="verified"] {
        background: rgba(244, 143, 177, 0.18);
        color: #f69bb9;
        border: 1px solid rgba(244, 143, 177, 0.34);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-react-pill.is-leg,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-react-pill.is-leg,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-react-pill.is-dislike,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-react-pill.is-dislike,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-chat-copy-tip,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-chat-copy-tip,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-search-source-badge.is-local,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-search-source-badge.is-local,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ni-codebox.is-copied,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-ni-codebox.is-copied,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-vote-op-btn.is-add,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-vote-op-btn.is-add,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sd-state.is-paid,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-sd-state.is-paid,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-hub-delta.pos,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-hub-delta.pos,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sm-otp-badge.is-copied,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-sm-otp-badge.is-copied {
        color: #f48fb1;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-vote-op-btn.is-del,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-vote-op-btn.is-del {
        color: #ff6b9d;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sn-user,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-sn-user,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sn-kw-post,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-sn-kw-post {
        color: #f48fb1;
        background: rgba(244, 143, 177, 0.16);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sn-kw-warn,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-sn-kw-warn {
        color: #ffffff;
        background: rgba(190, 24, 93, 0.42);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] mark.nsc-hl,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] mark.nsc-hl {
        background: rgba(244, 143, 177, 0.30);
        color: #ffffff;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-bubble h1,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-bubble h1,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-bubble h2,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-bubble h2,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-bubble h3,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-bubble h3,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-thread-content h1,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-thread-content h1,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-thread-content h2,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-thread-content h2,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-thread-content h3,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-thread-content h3,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-u-preview h1,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-u-preview h1,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-u-preview h2,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-u-preview h2,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-u-preview h3,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-u-preview h3 {
        color: #f48fb1;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-mde-btn[data-snip="tip"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-mde-btn[data-snip="tip"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .toolbar-item[data-snip="tip"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .toolbar-item[data-snip="tip"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-mde-btn[data-snip="note"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-mde-btn[data-snip="note"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .toolbar-item[data-snip="note"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .toolbar-item[data-snip="note"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-mde-btn[data-snip="warn"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-mde-btn[data-snip="warn"],
      body.nsc-app-active[data-nsc-theme="cat-dark"] .toolbar-item[data-snip="warn"],
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .toolbar-item[data-snip="warn"] {
        color: #f48fb1 !important;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-mde-btn:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-mde-btn:hover,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-composer-dock .mde-toolbar .toolbar-item:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-composer-dock .mde-toolbar .toolbar-item:hover,
      body.nsc-app-active[data-nsc-theme="cat-dark"] #nsc-np-editor-host .mde-toolbar .toolbar-item:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] #nsc-np-editor-host .mde-toolbar .toolbar-item:hover {
        background: rgba(244, 143, 177, 0.16) !important;
        color: #f69bb9 !important;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sd-card::before,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-sd-card::before,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-vote-card::before,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-vote-card::before {
        background: linear-gradient(90deg, #f48fb1, rgba(255, 255, 255, 0.55), #b8456f);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sd-tag,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-sd-tag {
        background: rgba(244, 143, 177, 0.18);
        color: #f69bb9;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sd-amount-pill,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-sd-amount-pill {
        background: linear-gradient(135deg, rgba(244, 143, 177, 0.20), rgba(255, 255, 255, 0.08));
        color: #f69bb9;
        border-color: rgba(244, 143, 177, 0.36);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-rs-pill.is-in,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-rs-pill.is-in,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-rs-buy-btn,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-rs-buy-btn {
        color: #f48fb1;
        border-color: rgba(244, 143, 177, 0.42);
        background: rgba(244, 143, 177, 0.10);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-rs-pill.is-pre,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-rs-pill.is-pre {
        color: #e4e4e7;
        border-color: rgba(255, 255, 255, 0.28);
        background: rgba(255, 255, 255, 0.08);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-page-rail,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-page-rail {
        background: rgba(22, 22, 24, 0.86);
        border-color: rgba(255, 255, 255, 0.13);
        box-shadow: 0 8px 26px rgba(0, 0, 0, 0.50), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-edge-handle,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-edge-handle {
        background: rgba(22, 22, 24, 0.88);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] #nsc-base-orb:hover,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] #nsc-base-orb:hover {
        box-shadow: 0 10px 26px rgba(244, 143, 177, 0.28);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-base-theme-card.is-active,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-base-theme-card.is-active {
        box-shadow: 0 2px 10px rgba(244, 143, 177, 0.22);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-sm-otp-badge,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-sm-otp-badge {
        background: var(--nsc-accent-soft);
        border-color: rgba(244, 143, 177, 0.36);
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-lb-nav:hover:not(:disabled),
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-lb-nav:hover:not(:disabled) {
        background: rgba(244, 143, 177, 0.90);
        color: #111112;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ni-dropzone.is-drag,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-ni-dropzone.is-drag,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ni-ins,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-ni-ins,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ana-tip,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-ana-tip {
        border-color: rgba(244, 143, 177, 0.34);
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-hub-row.has-tone,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-hub-row.has-tone {
        border-left-color: #f48fb1;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-hub-tone-tag,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-hub-tone-tag {
        background: rgba(244, 143, 177, 0.16);
        color: #f69bb9;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-hub-row.is-tone-post,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-hub-row.is-tone-post,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-hub-row.is-tone-checkin,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-hub-row.is-tone-checkin {
        border-left-color: #d4d4d8;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-hub-tone-tag.is-post,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-hub-tone-tag.is-post,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-hub-tone-tag.is-checkin,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-hub-tone-tag.is-checkin {
        background: rgba(255, 255, 255, 0.12);
        color: #f2f2f3;
      }

      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ruling-tag.tone-danger,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-ruling-tag.tone-danger,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ruling-kind.punish,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-ruling-kind.punish,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ruling-warn-text,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-ruling-warn-text {
        color: #ff6b9d;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ruling-tag.tone-warn,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-ruling-tag.tone-warn,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ruling-tag.tone-indigo,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-ruling-tag.tone-indigo,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ruling-tag.tone-success,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-ruling-tag.tone-success,
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ruling-kind.reward,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-ruling-kind.reward {
        color: #f48fb1;
      }
      body.nsc-app-active[data-nsc-theme="cat-dark"] .nsc-ruling-empty-ok,
      body.nsc-app-active.dark-layout[data-nsc-theme="cat-dark"] .nsc-ruling-empty-ok {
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
    desc: "纯白底与墨黑文字，搭配樱花粉肉垫点缀与淡猫爪底纹",
    baseScheme: "light",
    order: 45,
    tokens: {
      "--nsc-bg": "#ffffff",
      "--nsc-bg-nav": "rgba(244, 244, 246, 0.90)",
      "--nsc-bg-list": "rgba(251, 251, 252, 0.94)",
      "--nsc-bg-chat": "rgba(247, 247, 249, 0.92)",
      "--nsc-bg-right": "rgba(251, 251, 252, 0.94)",
      "--nsc-bg-card": "#ffffff",
      "--nsc-bubble-other": "#ffffff",
      "--nsc-bubble-self": "#18181b",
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
      "--nsc-switch-inactive": "#ffffff",
      "--nsc-switch-active-bg": "#18181b",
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
    extraCss: `
      body.nsc-app-active[data-nsc-theme="cat-light"] {
        --nsc-shadow: 0 22px 62px rgba(20, 20, 22, 0.11), 0 0 0 1px rgba(20, 20, 22, 0.07);
        --nsc-seg-thumb-shadow: 0 1px 2.5px rgba(20, 20, 22, 0.12), 0 0 0 0.5px rgba(20, 20, 22, 0.06);
        background-color: #f1f1f3 !important;
        background-image:
          radial-gradient(ellipse 9px 7px at 48px 58px, rgba(217, 91, 138, 0.11) 0%, rgba(217, 91, 138, 0.11) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 36px 46px, rgba(217, 91, 138, 0.105) 0%, rgba(217, 91, 138, 0.105) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 44px 41px, rgba(217, 91, 138, 0.105) 0%, rgba(217, 91, 138, 0.105) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 52px 41px, rgba(217, 91, 138, 0.105) 0%, rgba(217, 91, 138, 0.105) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 60px 46px, rgba(217, 91, 138, 0.105) 0%, rgba(217, 91, 138, 0.105) 72%, transparent 76%),
          radial-gradient(ellipse 9px 7px at 168px 178px, rgba(20, 20, 22, 0.055) 0%, rgba(20, 20, 22, 0.055) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 156px 166px, rgba(20, 20, 22, 0.05) 0%, rgba(20, 20, 22, 0.05) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 164px 161px, rgba(20, 20, 22, 0.05) 0%, rgba(20, 20, 22, 0.05) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 172px 161px, rgba(20, 20, 22, 0.05) 0%, rgba(20, 20, 22, 0.05) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 180px 166px, rgba(20, 20, 22, 0.05) 0%, rgba(20, 20, 22, 0.05) 72%, transparent 76%),
          radial-gradient(ellipse 58% 44% at 14% 8%, rgba(244, 143, 177, 0.12), transparent 62%),
          radial-gradient(ellipse 52% 40% at 88% 92%, rgba(20, 20, 22, 0.035), transparent 60%) !important;
        background-size:
          240px 240px, 240px 240px, 240px 240px, 240px 240px, 240px 240px,
          240px 240px, 240px 240px, 240px 240px, 240px 240px, 240px 240px,
          100% 100%, 100% 100% !important;
        color: #141416 !important;
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] > header {
        background: rgba(250, 250, 252, 0.92) !important;
        border-bottom: 1px solid rgba(20, 20, 22, 0.09) !important;
        color: #141416 !important;
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-pane-chat {
        background-color: var(--nsc-bg-chat);
        background-image:
          radial-gradient(ellipse 9px 7px at 64px 72px, rgba(217, 91, 138, 0.055) 0%, rgba(217, 91, 138, 0.055) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 52px 60px, rgba(217, 91, 138, 0.05) 0%, rgba(217, 91, 138, 0.05) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 60px 55px, rgba(217, 91, 138, 0.05) 0%, rgba(217, 91, 138, 0.05) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 68px 55px, rgba(217, 91, 138, 0.05) 0%, rgba(217, 91, 138, 0.05) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 76px 60px, rgba(217, 91, 138, 0.05) 0%, rgba(217, 91, 138, 0.05) 72%, transparent 76%),
          radial-gradient(ellipse 9px 7px at 184px 192px, rgba(20, 20, 22, 0.032) 0%, rgba(20, 20, 22, 0.032) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 172px 180px, rgba(20, 20, 22, 0.03) 0%, rgba(20, 20, 22, 0.03) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 180px 175px, rgba(20, 20, 22, 0.03) 0%, rgba(20, 20, 22, 0.03) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 188px 175px, rgba(20, 20, 22, 0.03) 0%, rgba(20, 20, 22, 0.03) 72%, transparent 76%),
          radial-gradient(ellipse 3.8px 4.8px at 196px 180px, rgba(20, 20, 22, 0.03) 0%, rgba(20, 20, 22, 0.03) 72%, transparent 76%);
        background-size: 240px 240px;
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] #nsc-app-shell ::-webkit-scrollbar-thumb {
        background: rgba(20, 20, 22, 0.18);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] #nsc-app-shell ::-webkit-scrollbar-thumb:hover {
        background: rgba(194, 54, 106, 0.42);
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-msg.is-self > .nsc-msg-main > .nsc-bubble-row > .nsc-bubble,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-thread-item.is-self-thread > .nsc-thread-body > .nsc-thread-content {
        background: linear-gradient(180deg, #242428 0%, #141416 100%);
        color: #ffffff;
        box-shadow: 0 2px 10px rgba(20, 20, 22, 0.18), inset 0 0 0 1px rgba(244, 143, 177, 0.30);
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-nav-item.is-active {
        color: #ffffff;
        box-shadow: 0 2px 8px rgba(194, 54, 106, 0.24);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-nav-item.group-browse {
        color: var(--nsc-nav-browse-fg, #18181b);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-nav-item.group-browse:hover {
        background: rgba(20, 20, 22, 0.06);
        color: var(--nsc-nav-browse-fg, #000000);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-nav-item.group-browse .nsc-nav-badge {
        background: rgba(20, 20, 22, 0.09);
        color: var(--nsc-nav-browse-fg, #18181b);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-nav-item.group-browse.is-active {
        background: var(--nsc-nav-browse-active, #18181b);
        color: #ffffff;
        box-shadow: 0 2px 8px rgba(20, 20, 22, 0.22);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-nav-item.group-browse.is-active .nsc-nav-badge {
        background: rgba(255, 255, 255, 0.20);
        color: #ffffff;
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-nav-item.group-msg {
        color: var(--nsc-nav-msg-fg, #c2366a);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-nav-item.group-msg:hover {
        background: rgba(194, 54, 106, 0.10);
        color: var(--nsc-nav-msg-fg, #b83264);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-nav-item.group-msg .nsc-nav-badge {
        background: rgba(194, 54, 106, 0.13);
        color: var(--nsc-nav-msg-fg, #c2366a);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-nav-item.group-msg.is-active {
        background: var(--nsc-nav-msg-active, linear-gradient(135deg, #d64b7e, #b83264));
        color: #ffffff;
        box-shadow: 0 2px 8px rgba(194, 54, 106, 0.26);
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-nav-item.group-board {
        color: var(--nsc-nav-board-fg, #3f3f46);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-nav-item.group-board:hover {
        background: rgba(20, 20, 22, 0.055);
        color: var(--nsc-nav-board-fg, #141416);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-nav-item.group-board .nsc-nav-badge {
        background: rgba(194, 54, 106, 0.10);
        color: var(--nsc-nav-board-fg, #c2366a);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-nav-item.group-board.is-active {
        background: var(--nsc-nav-board-active, #2a2a2d);
        color: #ffffff;
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-nav-item.group-admin {
        color: var(--nsc-nav-admin-fg, #626269);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-nav-item.group-admin:hover {
        background: rgba(194, 54, 106, 0.09);
        color: var(--nsc-nav-admin-fg, #c2366a);
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-quick-btn.is-primary,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-guest-btn.is-primary {
        background: linear-gradient(180deg, #d64b7e 0%, #b83264 100%);
        color: #ffffff !important;
        border-color: transparent;
        box-shadow: 0 2px 8px rgba(194, 54, 106, 0.24);
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-badge-dot {
        background: var(--nsc-unread-dot-bg, #d95b8a);
        box-shadow: 0 0 0 2px var(--nsc-unread-dot-glow, rgba(217, 91, 138, 0.28));
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-topic-avatar-fb {
        background: linear-gradient(135deg, #242428, #c2366a);
        color: #ffffff;
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-profile-banner {
        background:
          radial-gradient(ellipse 8px 6px at 22% 58%, rgba(255, 255, 255, 0.44) 0%, rgba(255, 255, 255, 0.44) 72%, transparent 76%),
          radial-gradient(ellipse 3.2px 4px at 19% 40%, rgba(255, 255, 255, 0.40) 0%, rgba(255, 255, 255, 0.40) 72%, transparent 76%),
          radial-gradient(ellipse 3.2px 4px at 21.5% 32%, rgba(255, 255, 255, 0.40) 0%, rgba(255, 255, 255, 0.40) 72%, transparent 76%),
          radial-gradient(ellipse 3.2px 4px at 24% 34%, rgba(255, 255, 255, 0.40) 0%, rgba(255, 255, 255, 0.40) 72%, transparent 76%),
          radial-gradient(ellipse 3.2px 4px at 26% 44%, rgba(255, 255, 255, 0.40) 0%, rgba(255, 255, 255, 0.40) 72%, transparent 76%),
          radial-gradient(ellipse 8px 6px at 78% 48%, rgba(20, 20, 22, 0.24) 0%, rgba(20, 20, 22, 0.24) 72%, transparent 76%),
          radial-gradient(ellipse 3.2px 4px at 75% 30%, rgba(20, 20, 22, 0.20) 0%, rgba(20, 20, 22, 0.20) 72%, transparent 76%),
          radial-gradient(ellipse 3.2px 4px at 77.5% 22%, rgba(20, 20, 22, 0.20) 0%, rgba(20, 20, 22, 0.20) 72%, transparent 76%),
          radial-gradient(ellipse 3.2px 4px at 80% 24%, rgba(20, 20, 22, 0.20) 0%, rgba(20, 20, 22, 0.20) 72%, transparent 76%),
          radial-gradient(ellipse 3.2px 4px at 82% 34%, rgba(20, 20, 22, 0.20) 0%, rgba(20, 20, 22, 0.20) 72%, transparent 76%),
          linear-gradient(135deg, #f48fb1 0%, #e4e4e7 55%, #242428 100%);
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
        color: #18181b !important;
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-lv-pill[data-lv="5"],
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-lv-pill[data-lv="6"] {
        color: #c2366a !important;
      }

      body.nsc-app-active[data-nsc-theme="cat-light"] [data-floor-color] {
        --nsc-fc-fg: #18181b;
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
        color: #18181b;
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
        color: #18181b;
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
        border-left-color: #18181b;
      }
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-hub-tone-tag.is-post,
      body.nsc-app-active[data-nsc-theme="cat-light"] .nsc-hub-tone-tag.is-checkin {
        background: rgba(20, 20, 22, 0.08);
        color: #18181b;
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
        background: linear-gradient(180deg, #d64b7e, #18181b);
        border-color: rgba(194, 54, 106, 0.55);
        box-shadow: 0 0 7px rgba(194, 54, 106, 0.36);
      }
      body.nsc-app-active[data-nsc-theme="cat-light"][data-nsc-kpi-bar="gradient"] .nsc-progress-card .nsc-hub-kpi div[style*="height:100%"],
      body.nsc-app-active[data-nsc-theme="cat-light"][data-nsc-kpi-bar="gradient"] .nsc-ana-progress-fill,
      body.nsc-app-active[data-nsc-theme="cat-light"][data-nsc-kpi-bar="gradient"] .nsc-ana-bar-fill,
      body.nsc-app-active[data-nsc-theme="cat-light"][data-nsc-kpi-style="neon"][data-nsc-kpi-bar="gradient"] .nsc-lv-cell.is-filled {
        background: linear-gradient(90deg, #18181b, #d64b7e) !important;
      }
    `,
  });
