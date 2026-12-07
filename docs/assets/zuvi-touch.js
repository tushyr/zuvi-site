export function onSwipe(surface, axis, onCommit, {ignore = () => false, allowPan = false} = {}) {
  if (!surface) return;
  const horizontal = axis === 'horizontal';
  if (!allowPan) surface.style.touchAction = horizontal ? 'pan-y pinch-zoom' : 'pan-x pinch-zoom';
  let gesture;

  surface.addEventListener('touchstart', event => {
    gesture = undefined;
    if (event.touches.length !== 1 || ignore(event.target)) return;
    const touch = event.changedTouches[0];
    // Leave the browser's edge navigation gestures available.
    if (horizontal && (touch.clientX < 20 || touch.clientX > innerWidth - 20)) return;
    gesture = {id: touch.identifier, x: touch.clientX, y: touch.clientY};
  }, {passive: true});

  function displacement(touch) {
    const x = touch.clientX - gesture.x;
    const y = touch.clientY - gesture.y;
    return horizontal ? {primary: x, cross: y} : {primary: y, cross: x};
  }

  surface.addEventListener('touchmove', event => {
    if (!gesture) return;
    if (event.touches.length !== 1) {
      gesture = undefined;
      return;
    }
    const {primary, cross} = displacement(event.touches[0]);
    if (Math.abs(cross) > 12 && Math.abs(cross) > Math.abs(primary)) {
      gesture = undefined;
      return;
    }
    const distance = horizontal ? Math.abs(primary) : primary;
    if (event.cancelable && distance > 12 && distance >= Math.abs(cross) * 1.45) {
      event.preventDefault();
      gesture.controlled = true;
    }
  }, {passive: false});

  surface.addEventListener('touchcancel', () => { gesture = undefined; });

  surface.addEventListener('touchend', event => {
    if (!gesture) return;
    const touch = Array.from(event.changedTouches).find(point => point.identifier === gesture.id);
    const movement = touch && displacement(touch);
    const controlled = gesture.controlled;
    gesture = undefined;
    if (!movement || (!event.cancelable && !controlled)) return;

    const {primary, cross} = movement;
    const distance = horizontal ? Math.abs(primary) : primary;
    if (distance < (horizontal ? 48 : 64) || distance < Math.abs(cross) * 1.45) return;

    // Prevent a swipe from also activating the card or link under the finger.
    event.preventDefault();
    onCommit(horizontal ? -Math.sign(primary) : 1);
  }, {passive: false});
}

export function swipeBetween(surface, items, selected) {
  if (!surface || items.length < 2) return;
  onSwipe(surface, 'horizontal', direction => {
    const index = items.findIndex(item => item.matches(selected));
    if (index < 0) return;
    items[index + direction]?.click();
  });
}
