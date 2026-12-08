(() => {
  const letters = [
    { char: 'ㄱ', name: 'giyeok', sound: 'Sounds like “g” in go' },
    { char: 'ㄴ', name: 'nieun', sound: 'Sounds like “n” in no' },
    { char: 'ㄷ', name: 'digeut', sound: 'Sounds like “d” in day' },
    { char: 'ㄹ', name: 'rieul', sound: 'A light r or l sound' },
    { char: 'ㅁ', name: 'mieum', sound: 'Sounds like “m” in me' },
    { char: 'ㅂ', name: 'bieup', sound: 'Sounds like “b” in book' },
    { char: 'ㅅ', name: 'siot', sound: 'Sounds like “s” in sun' },
    { char: 'ㅇ', name: 'ieung', sound: 'Silent at the start of a syllable' },
    { char: 'ㅈ', name: 'jieut', sound: 'Sounds like “j” in jam' },
    { char: 'ㅎ', name: ' hieut', sound: 'Sounds like “h” in home' },
    { char: 'ㅏ', name: 'a', sound: 'Sounds like “a” in father' },
    { char: 'ㅓ', name: 'eo', sound: 'A relaxed “uh” sound' },
    { char: 'ㅗ', name: 'o', sound: 'Sounds like “o” in more' },
    { char: 'ㅜ', name: 'u', sound: 'Sounds like “oo” in moon' },
    { char: 'ㅡ', name: 'eu', sound: 'A quiet, unrounded “uh” sound' }
  ];
  const storageKey = 'hangeul-learning-data';
  const readData = () => {
    try { return JSON.parse(localStorage.getItem(storageKey)) || { saved: [], started: false }; }
    catch { return { saved: [], started: false }; }
  };
  const writeData = data => {
    try { localStorage.setItem(storageKey, JSON.stringify(data)); } catch { /* Storage can be unavailable in private browsing. */ }
  };

  let data = readData();
  let active = 0;
  const grid = document.querySelector('#letter-grid');
  const detail = document.querySelector('#letter-detail');
  const saveButton = document.querySelector('#save-letter');
  const note = document.querySelector('#progress-note');

  function renderDetail() {
    const letter = letters[active];
    detail.querySelector('.detail-char').textContent = letter.char;
    detail.querySelector('strong').textContent = letter.name.trim();
    detail.querySelector('small').textContent = letter.sound;
    const isSaved = data.saved.includes(letter.char);
    saveButton.textContent = isSaved ? '♥' : '♡';
    saveButton.classList.toggle('saved', isSaved);
    saveButton.setAttribute('aria-label', isSaved ? `Remove ${letter.char} from saved letters` : `Save ${letter.char}`);
    grid.querySelectorAll('.letter-tile').forEach((tile, index) => tile.classList.toggle('selected', index === active));
  }

  letters.forEach((letter, index) => {
    const tile = document.createElement('button');
    tile.className = 'letter-tile';
    tile.type = 'button';
    tile.textContent = letter.char;
    tile.setAttribute('aria-label', `Learn ${letter.char}, ${letter.name.trim()}`);
    tile.addEventListener('click', () => { active = index; renderDetail(); });
    grid.append(tile);
  });
  renderDetail();

  saveButton.addEventListener('click', () => {
    const char = letters[active].char;
    data.saved = data.saved.includes(char) ? data.saved.filter(item => item !== char) : [...data.saved, char];
    writeData(data);
    renderDetail();
  });

  if (data.started) note.textContent = `Welcome back · ${data.saved.length} ${data.saved.length === 1 ? 'letter' : 'letters'} saved for practice`;

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
})();
