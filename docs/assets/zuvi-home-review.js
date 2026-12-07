import {onSwipe, swipeBetween} from './zuvi-touch.js';

const scene = document.querySelector('.room-scene');
if (scene) {
  swipeBetween(scene.querySelector('.room-stage'), [...scene.querySelectorAll('[data-room-option]')], '[aria-pressed="true"]');
  const tabs = [...scene.querySelectorAll('.feature-tabs [role="tab"]')];
  swipeBetween(scene.querySelector('.feature-tabs'), tabs, '[aria-selected="true"]');
}

const viewer = document.querySelector('.hero-photo-dialog');
if (viewer) {
  onSwipe(viewer.querySelector('.hero-photo-print'), 'down', () => viewer.querySelector('.hero-photo-close').click());
}

const comparison = document.getElementById('zuvi-comparison');
const picker = comparison?.querySelector('.comparison-picker');

if (picker) {
  function selectOpponent() {
    comparison.dataset.opponent = picker.querySelector('input:checked').value;
  }

  picker.addEventListener('change', selectOpponent);
  window.addEventListener('pageshow', selectOpponent);
  selectOpponent();
  picker.hidden = false;
  swipeBetween(picker, [...picker.querySelectorAll('input')], ':checked');
}
