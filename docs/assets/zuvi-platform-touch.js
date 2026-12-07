import {swipeBetween} from './zuvi-touch.js';

for (const [selector, state] of [
  ['.download-platforms', '[aria-selected="true"]'],
  ['.release-platforms', '[aria-current="true"]'],
]) {
  const nav = document.querySelector(selector);
  if (nav) swipeBetween(nav, [...nav.querySelectorAll('a')], state);
}
