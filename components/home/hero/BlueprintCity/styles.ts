// Scoped styles for Blueprint city. Every class is prefixed `bc-`.
export const FONT_BODY = "'Inter', system-ui, sans-serif";
export const FONT_DISPLAY = "'Geist', 'Inter', system-ui, sans-serif";
export const FONT_MONO = "'Geist Mono', 'JetBrains Mono', monospace";

export const CSS = `
.bc-root { position: relative; width: 100%; display: flex; flex-direction: column; gap: 10px; max-height: 560px; color: #FFFFFF; font-family: ${FONT_BODY}; }
.bc-stage { position: relative; width: 100%; aspect-ratio: 740 / 452; max-height: 440px; }
.bc-svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; overflow: visible; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
.bc-svg path, .bc-svg line, .bc-svg rect, .bc-svg circle { vector-effect: non-scaling-stroke; }
.bc-hit { cursor: pointer; }
.bc-layer { transition: opacity 0.35s ease; }
.bc-dim { opacity: 0.6; }
.bc-tile { transition: fill 0.25s ease, fill-opacity 0.25s ease, stroke-opacity 0.25s ease; }
.bc-face { transition: fill-opacity 0.4s ease; }
.bc-edge { transition: stroke-opacity 0.2s ease; }
.bc-tag { transition: opacity 0.3s ease; }
.bc-tag-ring { transition: opacity 0.3s ease; }
.bc-pending .bc-tile-in { opacity: 0; }
@keyframes bc-tile-in { from { opacity: 0; } to { opacity: 1; } }
.bc-play .bc-tile-in { animation: bc-tile-in 0.36s ease-out both; }
.bc-paused .bc-tile-in { animation-play-state: paused; }
@keyframes bc-cap-in { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: none; } }
.bc-cap-body { animation: bc-cap-in 0.35s ease-out both; }

.bc-caption { background: rgba(20, 24, 28, 0.28); border: 1px solid rgba(255, 255, 255, 0.35); border-radius: 8px; padding: 10px 14px; min-height: 0; box-sizing: border-box; }
.bc-eyebrow { font-family: ${FONT_MONO}; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #FFFFFF; }
.bc-cap-title { font-family: ${FONT_DISPLAY}; font-size: 16px; font-weight: 600; letter-spacing: -0.01em; margin: 4px 0 2px; color: #FFFFFF; }
.bc-cap-row { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; }
.bc-cap-text { margin: 0; font-size: 14px; line-height: 1.5; color: #FFFFFF; max-width: 62ch; }
.bc-cap-link { flex: none; font-size: 14px; font-weight: 500; color: #FFFFFF; text-decoration: underline; text-underline-offset: 3px; white-space: nowrap; border-radius: 4px; }

.bc-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.bc-legend { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 6px; margin: 0; padding: 0; list-style: none; font-family: ${FONT_MONO}; font-size: 12px; letter-spacing: 0.04em; }
.bc-legend a { display: inline-block; padding: 3px 6px; border-radius: 4px; color: #FFFFFF; text-decoration: none; border: 1px solid transparent; }
.bc-legend a[data-on="true"] { background: #FFFFFF; color: #1F6F5C; }
.bc-legend a:hover { border-color: rgba(255, 255, 255, 0.6); }
.bc-sep { color: #FFFFFF; opacity: 0.85; }
.bc-toggle { font-family: ${FONT_MONO}; font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase; color: #FFFFFF; background: transparent; border: 1px solid rgba(255, 255, 255, 0.5); border-radius: 4px; padding: 4px 8px; cursor: pointer; }
.bc-toggle[aria-pressed="true"] { background: #FFFFFF; color: #1F6F5C; border-color: #FFFFFF; }
.bc-legend a:focus-visible, .bc-cap-link:focus-visible, .bc-toggle:focus-visible { outline: 2px solid #FFFFFF; outline-offset: 3px; }

.bc-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

.bc-reduced *, .bc-reduced *::before, .bc-reduced *::after { transition: none !important; animation: none !important; }

@media (max-width: 767px) {
  .bc-root { max-height: 440px; gap: 10px; }
  .bc-stage { max-height: 300px; aspect-ratio: 620 / 436; }
  .bc-ltag { display: none; }
  .bc-legend a { padding: 8px 8px; }
  .bc-caption { padding: 10px 12px; min-height: 0; }
  .bc-cap-title { font-size: 16px; margin: 4px 0 2px; }
  .bc-cap-text { font-size: 13px; }
  .bc-cap-row { flex-direction: column; align-items: flex-start; gap: 6px; }
  .bc-legend { font-size: 11px; }
}
`;
