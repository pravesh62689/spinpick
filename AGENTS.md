# SpinPick Agent Guidelines

- **Utility-first pages**: Every tool page puts the interactive utility above the fold, followed by concise how-to steps, related tools, and a real FAQ.
- **No AI filler**: Plain, direct copy. No hype adjectives or padded paragraphs.
- **Ad safety**:
  - Never place ads next to the Spin button or inside tool controls.
  - Below-tool banner (`728x90` desktop), mid-content `300x250`, sticky `320x50` mobile footer, and at most 1 popunder fired only after the user's first spin/result, capped at 1 per 24h.
  - No deceptive ads, no ads on legal pages (`/privacy/`, `/terms/`, `/disclaimer/`, `/about/`, `/contact/`).
  - Reserve exact `min-width` / `min-height` on every ad container. Core Web Vitals must pass with ads on (`perf >= 80`, `a11y >= 95`, `seo >= 95`, `cls <= 0.05`).
- **Security**: Never print, echo, or commit secrets, tokens, or API keys.
- **Human handoff**: For any login, dashboard approval, or OAuth consent, output `HUMAN NEEDED: <step + exact URL>`.
- **Reporting**: Report final results as one evidence table (`step | result | evidence`) plus any `HUMAN NEEDED` items.
