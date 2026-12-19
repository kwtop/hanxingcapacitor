// The product viewer and the packing viewer both keep their original WebP.
function setZoom(dialog: HTMLDialogElement, zoom: boolean, point?: MouseEvent) {
  const frame = dialog.querySelector<HTMLElement>('[data-zoom-frame]');
  const toggle = dialog.querySelector<HTMLButtonElement>('[data-zoom-toggle]');
  if (!frame || !toggle) return;
  const bounds = frame.getBoundingClientRect();
  const x = point ? point.clientX - bounds.left : bounds.width / 2;
  const y = point ? point.clientY - bounds.top : bounds.height / 2;
  frame.toggleAttribute('data-magnified', zoom);
  toggle.setAttribute('aria-pressed', String(zoom));
  frame.scrollTo(zoom ? x * 2 - bounds.width / 2 : 0, zoom ? y * 2 - bounds.height / 2 : 0);
}

document.addEventListener('click', event => {
  const hit = event.target;
  if (!(hit instanceof Element)) return;
  const trigger = hit.closest('[data-zoom-toggle], [data-zoom-frame] img');
  const dialog = trigger?.closest('dialog');
  if (!dialog || !trigger) return;
  setZoom(dialog, !dialog.querySelector('[data-magnified]'), trigger.tagName === 'IMG' ? event : undefined);
});
document.addEventListener('close', event => {
  if (event.target instanceof HTMLDialogElement) setZoom(event.target, false);
}, true);

// On touch screens native two-axis scrolling keeps panning smooth.
document.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'mouse' || event.button !== 0 || !(event.target instanceof HTMLImageElement)) return;
  const frame = event.target.closest<HTMLElement>('[data-zoom-frame][data-magnified]');
  if (!frame) return;
  event.preventDefault();
  const img = event.target;
  const left = frame.scrollLeft, top = frame.scrollTop;
  img.setPointerCapture(event.pointerId);
  let moved = false;
  function pan(e: PointerEvent) {
    const dx = e.clientX - event.clientX, dy = e.clientY - event.clientY;
    if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
    if (moved) frame!.scrollTo(left - dx, top - dy);
  }
  img.addEventListener('pointermove', pan);
  img.addEventListener('lostpointercapture', () => {
    img.removeEventListener('pointermove', pan);
    if (moved) {
      const skip = (e: MouseEvent) => e.stopPropagation();
      img.addEventListener('click', skip, {once:true});
      setTimeout(() => img.removeEventListener('click',skip), 0);
    }
  }, {once:true});
});
export {};
