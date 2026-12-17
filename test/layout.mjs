/**
 * Codex Prism — Read-Only Live DOM & CSS Contract Probe for OpenAI Codex Desktop
 * Performs zero DOM mutations and collects zero user chat/credential text.
 * Licensed under GPL-3.0-only
 */

// Run in the renderer without collecting content. A collapsed sidebar and
// an unpinned dock are both valid, including in detached chat windows.
export function inspectPrismLayout() {
  const flags = document.documentElement.dataset;
  const visible = selector => [...document.querySelectorAll(selector)].filter(node =>
    !node.closest('[hidden],[data-app-shell-active-page="false"]') &&
    node.checkVisibility({ visibilityProperty:true, opacityProperty:true }) && node.offsetWidth && node.offsetHeight);
  const [legacy] = visible('#root [data-app-shell-left-panel-appearance]');
  const [aside] = visible('#root [data-app-shell-workspace-row] > aside:has([data-sidebar-navigation-root])');
  const side = legacy || aside;
  const layer = side && getComputedStyle(side,'::before');
  const paint = side && (!legacy && layer.content==='""' ? layer : getComputedStyle(side));
  const sidebarBlur = paint ? Array.from(paint.backdropFilter.matchAll(/blur\(([\d.]+)px\)/g)).some(m=>Number(m[1])>0) : null;
  const bars = visible('#root header[data-app-shell-titlebar="true"]');
  const issues = [];
  if (flags.codexPrismEnabled === '1' && flags.codexPrismWallpaper === '1') {
    if (!side && visible('#root [data-app-shell-sidebar-open="true"] [data-app-shell-workspace-row] > :is(aside,:has([data-sidebar-navigation-root])):not([data-app-shell-main-surface])').length)
      issues.push('sidebarSurface');
    if (sidebarBlur === false && flags.codexPrismPerfMode !== 'performance') issues.push('sidebarBlur');
    if (paint && Number(paint.getPropertyValue('--codex-prism-panel-alpha'))>0 &&
        /^(?:rgba\(.+,\s*0|.+\/\s*0)\)$/.test(paint.backgroundColor)) issues.push('sidebarTint');
  }
  if (flags.codexPrismDocked === '1' && bars.some(bar => {
    const row = bar.closest('[data-app-shell-workspace-row]');
    const r = bar.getBoundingClientRect();
    return row && r.top >= 20 && r.right > row.getBoundingClientRect().right + 1;
  })) issues.push('titlebarOverlap');
  return { sidebar: legacy ? 'legacy' : aside ? 'workspace' : null, sidebarBlur, visibleTitlebars: bars.length, issues };
}

