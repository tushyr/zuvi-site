import {findHelpMatches, normalize, productQuestionId} from './zuvi-help-search.mjs?v=audit';

const help = document.querySelector('.help-center');
const source = help.querySelector('.help-answer-source');
const dialog = help.querySelector('.help-dialog');
const header = dialog.querySelector('.help-dialog-head');
const mobileSheet = matchMedia('(max-width: 760px), (pointer: coarse) and (max-height: 520px)');
const title = dialog.querySelector('h2');
const searchContext = dialog.querySelector('.help-search-context');
const searchForm = help.querySelector('.help-search');
const searchInput = searchForm.querySelector('input');
const searchSubmit = searchForm.querySelector('[type=submit]');
const searchClear = searchForm.querySelector('.help-search-clear');
const content = dialog.querySelector('.help-dialog-content');
const topics = new Map();
const answers = new Map();
for (const topic of source.querySelectorAll('.help-topic')) {
  const heading = topic.querySelector('h3').textContent;
  const items = [...topic.querySelectorAll('.help-topic-answers > details')].map(element => {
    const question = element.querySelector('summary').textContent;
    const paragraph = element.querySelector('p');
    const searchable = normalize(heading + ' ' + question + ' ' + paragraph.textContent + ' ' + (element.dataset.search || ''));
    const answer = {
      question, paragraph,
      questionText: normalize(question),
      aliases: normalize(element.dataset.search || ''),
      words: new Set(searchable.split(' ')),
    };
    if (element.id) answers.set(element.id, answer);
    return answer;
  });
  topics.set(topic.id, {heading, items});
}

const commonQuestions = help.querySelector('#help-common-list');
const moreQuestions = help.querySelector('.help-common-next');
const pauseQuestions = help.querySelector('.help-common-pause');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const questionPool = [
  ...[...commonQuestions.querySelectorAll('a')].map(link => [link.hash.slice(1), link.firstChild.textContent]),
  ['invite-link', '“My friend’s invite link won’t open.”'],
  ['buffering', '“The video keeps pausing to buffer.”'],
  ['incoming-voice', '“They can hear me, but I can’t hear them.”'],
  ['only-me-reconnecting', '“I’m the only one who keeps disconnecting.”'],
  ['sound-out-of-sync', '“The sound doesn’t match the picture.”'],
  ['only-my-language', '“My audio is in the wrong language.”'],
  ['only-my-screen-paused', '“The movie started for everyone except me.”'],
  ['voice-echo', '“My friends can hear an echo when I talk.”'],
  ['storage-space', '“Zuvi says I’m low on storage.”'],
];
let previousSlot = -1;
let remaining = questionPool.slice(commonQuestions.children.length);
let paused = false;

function rotateQuestion() {
  const slots = [...commonQuestions.querySelectorAll('li')];
  const shown = new Set(slots.map(slot => slot.querySelector('a').hash.slice(1)));
  const slotChoices = slots.filter((_, index) => index !== previousSlot);
  const row = slotChoices[Math.floor(Math.random() * slotChoices.length)];
  const available = remaining.filter(([id]) => !shown.has(id));
  const choices = available.length ? available : questionPool.filter(([id]) => !shown.has(id));
  if (!available.length) remaining = choices;
  const [id, label] = choices[Math.floor(Math.random() * choices.length)];
  remaining = remaining.filter(([candidate]) => candidate !== id);
  previousSlot = slots.indexOf(row);

  const link = row.querySelector('a');
  link.href = '#' + id;
  link.firstChild.textContent = label;
  if (motion.matches) {
    row.animate([{opacity: .58, translate: '0 4px'}, {opacity: 1, translate: '0 0'}],
      {duration: 210, easing: 'ease-out'});
  }
}

moreQuestions.hidden = false;
moreQuestions.addEventListener('click', rotateQuestion);
pauseQuestions.hidden = !motion.matches;
motion.addEventListener('change', () => { pauseQuestions.hidden = !motion.matches; });
pauseQuestions.addEventListener('click', () => {
  paused = !paused;
  pauseQuestions.textContent = paused ? '▶' : 'Ⅱ';
  pauseQuestions.setAttribute('aria-label', paused ? 'Resume question rotation' : 'Pause question rotation');
});

function scheduleQuestionRotation() {
  setTimeout(() => {
    const {top, bottom} = commonQuestions.getBoundingClientRect();
    if (motion.matches && !paused && !document.hidden && !dialog.open && !topicTap &&
        !commonQuestions.matches(':focus-within') &&
        !(matchMedia('(hover: hover)').matches && commonQuestions.matches(':hover')) &&
        top >= 0 && bottom <= innerHeight) rotateQuestion();
    scheduleQuestionRotation();
  }, 6500 + Math.random() * 3000);
}
scheduleQuestionRotation();

function showDialog(heading, nodes, context = '') {
  searchContext.textContent = context;
  searchContext.hidden = !context;
  title.textContent = heading;
  content.replaceChildren(...nodes);
  const isQuestionList = nodes[0]?.matches('details');
  if (isQuestionList) content.tabIndex = 0;
  else content.removeAttribute('tabindex');
  if (!dialog.open) dialog.showModal();
  content.scrollTop = 0;
  title.focus({preventScroll: true});
}

function questionRow({question, paragraph}) {
  const details = document.createElement('details');
  details.name = 'help-dialog-questions';
  const summary = document.createElement('summary');
  summary.textContent = question;
  details.append(summary, paragraph.cloneNode(true));
  return details;
}

function showLinkedAnswer() {
  const id = location.hash.slice(1);
  const topic = topics.get(id);
  const answer = answers.get(id);
  if (topic) showDialog(topic.heading, topic.items.map(questionRow));
  else if (answer) showDialog(answer.question, [answer.paragraph.cloneNode(true)]);
  else if (dialog.open) dialog.close();
}

const helpLinkSelector = '.help-common a, .help-topic-cards a';

function openHelpLink(link) {
  if (location.hash !== link.hash) {
    history.pushState({...history.state, zuviHelpPanel: true}, '', link.hash);
  }
  showLinkedAnswer();
}

help.addEventListener('click', event => {
  const link = event.target.closest(helpLinkSelector);
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  openHelpLink(link);
});

// A swipe can suppress the browser's synthesized click on the next tap.
let topicTap;
help.addEventListener('touchstart', event => {
  const link = event.target.closest(helpLinkSelector);
  topicTap = mobileSheet.matches && link && event.touches.length === 1
    ? {link, touch: event.changedTouches[0]}
    : undefined;
}, {passive: true});
help.addEventListener('touchmove', event => {
  if (!topicTap) return;
  const {clientX, clientY} = event.touches[0];
  if (Math.hypot(clientX - topicTap.touch.clientX, clientY - topicTap.touch.clientY) > 10) {
    topicTap = undefined;
  }
}, {passive: true});
help.addEventListener('touchcancel', () => { topicTap = undefined; });
help.addEventListener('touchend', event => {
  const tap = topicTap;
  topicTap = undefined;
  if (!tap || !mobileSheet.matches || !event.cancelable) return;
  const end = event.changedTouches[0];
  if (end.identifier !== tap.touch.identifier ||
      Math.hypot(end.clientX - tap.touch.clientX, end.clientY - tap.touch.clientY) > 10 ||
      !tap.link.contains(document.elementFromPoint(end.clientX, end.clientY))) return;
  event.preventDefault();
  tap.link.focus({preventScroll: true});
  openHelpLink(tap.link);
}, {passive: false});

const suggestions = searchForm.querySelector('.help-suggestions');
const helpItems = [...topics.values()].flatMap(topic => topic.items);
const helpVocabulary = new Set(helpItems.flatMap(item => [...item.words]));

function hideSuggestions() {
  suggestions.hidden = true;
}

function updateSuggestions() {
  const phrase = normalize(searchInput.value);
  if (phrase.length < 2) {
    hideSuggestions();
    return;
  }
  const overview = answers.get(productQuestionId(phrase));
  const matches = overview ? [overview] : findHelpMatches(helpItems, helpVocabulary, phrase).slice(0, 4);
  suggestions.replaceChildren(...matches.map(item => {
    const row = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = item.question;
    button.addEventListener('click', () => {
      hideSuggestions();
      searchSubmit.focus({preventScroll: true});
      showDialog(item.question, [item.paragraph.cloneNode(true)]);
    });
    row.append(button);
    return row;
  }));
  suggestions.hidden = !matches.length;
}

function refreshSearchField() {
  searchClear.hidden = !searchInput.value;
  updateSuggestions();
}

searchClear.dataset.ready = '';
searchClear.hidden = !searchInput.value;
searchInput.addEventListener('input', refreshSearchField);
searchClear.addEventListener('click', () => {
  searchInput.value = '';
  searchInput.focus({preventScroll: true});
  refreshSearchField();
});
suggestions.addEventListener('mousedown', event => event.preventDefault());
searchForm.addEventListener('focusout', event => {
  if (!searchForm.contains(event.relatedTarget)) hideSuggestions();
});
searchForm.addEventListener('keydown', event => {
  if (suggestions.hidden) return;
  const options = [searchInput, ...suggestions.querySelectorAll('button')];
  if (event.key === 'Escape') {
    event.preventDefault();
    hideSuggestions();
    searchInput.focus();
  } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const direction = event.key === 'ArrowDown' ? 1 : -1;
    const index = options.indexOf(document.activeElement);
    options[(index + direction + options.length) % options.length].focus();
  }
});

function showSearchResults(query) {
  const phrase = normalize(query);
  const overview = answers.get(productQuestionId(phrase));
  const matches = overview ? [overview] : findHelpMatches(helpItems, helpVocabulary, phrase);
  if (matches.length) {
    const count = matches.length === 1 ? '1 result' : matches.length + ' results';
    const rows = matches.map(questionRow);
    if (rows.length === 1) rows[0].open = true;
    showDialog(phrase ? 'Search results' : 'All Help answers',
      rows, phrase ? count + ' for “' + query + '”' : '');
    return;
  }
  const empty = document.createElement('p');
  empty.textContent = 'Try a feature name, an error message, or a few words that describe what happened.';
  const edit = document.createElement('button');
  edit.type = 'button';
  edit.className = 'help-edit-search';
  edit.textContent = 'Edit search';
  edit.addEventListener('click', () => {
    dialog.close();
    searchInput.focus({preventScroll: true});
    searchInput.select();
  });
  showDialog('No results', [empty, edit], 'For “' + query + '”');
}

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  hideSuggestions();
  if (mobileSheet.matches) searchSubmit.focus({preventScroll: true});
  showSearchResults(searchInput.value.trim());
});

let swipeStart;
header.addEventListener('pointerdown', event => {
  if (!mobileSheet.matches || event.pointerType !== 'touch' || !event.isPrimary ||
      event.target.closest('button')) return;
  swipeStart = {id: event.pointerId, x: event.clientX, y: event.clientY};
});
header.addEventListener('pointerup', event => {
  if (event.pointerId !== swipeStart?.id) return;
  const down = event.clientY - swipeStart.y;
  const across = Math.abs(event.clientX - swipeStart.x);
  swipeStart = undefined;
  if (mobileSheet.matches && down >= 64 && down >= across * 1.4) dialog.close();
});
header.addEventListener('lostpointercapture', event => {
  if (event.pointerId === swipeStart?.id) swipeStart = undefined;
});

function isBackdrop(event) {
  if (event.target !== dialog) return false;
  const {left, right, top, bottom} = dialog.getBoundingClientRect();
  return event.clientX < left || event.clientX >= right ||
    event.clientY < top || event.clientY >= bottom;
}

let pressedBackdrop = false;
dialog.addEventListener('pointerdown', event => {
  pressedBackdrop = event.button === 0 && isBackdrop(event);
});
dialog.addEventListener('pointerup', event => {
  if (event.pointerType !== 'touch') return;
  // A tap just after a scroll can deliver pointer events without a click.
  if (pressedBackdrop && isBackdrop(event)) dialog.close();
  pressedBackdrop = false;
});
dialog.addEventListener('pointercancel', () => {
  pressedBackdrop = false;
});
dialog.addEventListener('click', event => {
  if (pressedBackdrop && isBackdrop(event)) dialog.close();
  pressedBackdrop = false;
});

dialog.addEventListener('close', () => {
  if (dialog.open) return;
  const id = location.hash.slice(1);
  if (topics.has(id) || answers.has(id)) {
    if (history.state?.zuviHelpPanel) history.back();
    else history.replaceState(history.state, '', location.pathname + location.search);
  }
});

window.addEventListener('hashchange', showLinkedAnswer);
help.dataset.helpReady = '';
showLinkedAnswer();
