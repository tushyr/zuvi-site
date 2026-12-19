const announce=s=>document.querySelector('#status').textContent=s;
const front = document.querySelector('.front');
const theme = document.querySelector('#theme');
const captions = document.querySelector('#captions');
const words = front.querySelector('.words');
const tracks = [['English','en','Remember this place?'],['Italiano','it','Ti ricordi questo posto?'],['Off','en','']];
let track = 0;
theme.onclick = () => {
 const rose = front.classList.toggle('rose');
 const label = rose ? 'Rosewater' : 'Plum';
 announce('Theme: '+label);theme.classList.toggle('dark', !rose);
 theme.querySelector('span').textContent = label;
 theme.setAttribute('aria-label', 'Change my theme, '+label);
};
captions.onclick = () => {
 track = (track + 1) % tracks.length;
 const [name,lang,text] = tracks[track];
 captions.querySelector('span').textContent = name;
 captions.setAttribute('aria-label','Change my subtitles, '+name);
 announce('Subtitles: '+name);words.lang = lang;
 words.textContent = text;
 words.hidden = !text;
 front.querySelector('.ccButton').style.color = text ? '' : 'inherit';
};
