/**
 * Shared accessible keyboard handler for horizontal ARIA tablists.
 * Supports ArrowRight, ArrowLeft, Home, and End navigation.
 */
export function handleTablistKeyDown(e, items, currentId, onSelect) {
  const enabled = items.filter((item) => !item.disabled);
  const idx = enabled.findIndex((item) => item.id === currentId);
  if (idx === -1) return;

  let nextIdx = -1;
  if (e.key === "ArrowRight") nextIdx = (idx + 1) % enabled.length;
  else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + enabled.length) % enabled.length;
  else if (e.key === "Home") nextIdx = 0;
  else if (e.key === "End") nextIdx = enabled.length - 1;

  if (nextIdx !== -1) {
    e.preventDefault();
    const target = enabled[nextIdx];
    onSelect(target.id);
    const btn = e.currentTarget.querySelector(`[data-tab-id="${target.id}"]`);
    btn?.focus();
    btn?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }
}
