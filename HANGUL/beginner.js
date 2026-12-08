(() => {
  const consonants = [
    ['ㄱ', 'giyeok', 'g / k', '기역'], ['ㄴ', 'nieun', 'n', '니은'], ['ㄷ', 'digeut', 'd / t', '디귿'], ['ㄹ', 'rieul', 'r / l', '리을'],
    ['ㅁ', 'mieum', 'm', '미음'], ['ㅂ', 'bieup', 'b / p', '비읍'], ['ㅅ', 'siot', 's', '시옷'], ['ㅇ', 'ieung', 'silent at start / ng at end', '이응'],
    ['ㅈ', 'jieut', 'j', '지읒'], ['ㅊ', 'chieut', 'ch', '치읓'], ['ㅋ', 'kieuk', 'strong k', '키읔'], ['ㅌ', 'tieut', 'strong t', '티읕'],
    ['ㅍ', 'pieup', 'strong p', '피읖'], ['ㅎ', 'hieut', 'h', '히읗']
  ];
  const vowels = [
    ['ㅏ', 'a', '아'], ['ㅑ', 'ya', '야'], ['ㅓ', 'eo (uh)', '어'], ['ㅕ', 'yeo', '여'], ['ㅗ', 'o', '오'],
    ['ㅛ', 'yo', '요'], ['ㅜ', 'u (oo)', '우'], ['ㅠ', 'yu', '유'], ['ㅡ', 'eu', '으'], ['ㅣ', 'i (ee)', '이']
  ];

  function speak(text) {
    if (!(window.speechSynthesis && window.SpeechSynthesisUtterance)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ko-KR';
    utterance.rate = 0.8;
    const voice = window.speechSynthesis.getVoices().find(item => item.lang.toLowerCase().startsWith('ko'));
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  }

  function addConsonants() {
    const grid = document.querySelector('#beginner-consonants');
    consonants.forEach(([letter, name, sound, spoken]) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'beginner-tile';
      card.innerHTML = `<strong lang="ko">${letter}</strong><span>${name}</span><small>sounds ${sound}</small>`;
      card.setAttribute('aria-label', `${letter}, named ${name}, sounds ${sound}. Play pronunciation.`);
      card.addEventListener('click', () => play(card, spoken));
      grid.append(card);
    });
  }

  function addVowels() {
    const grid = document.querySelector('#beginner-vowels');
    vowels.forEach(([letter, sound, spoken]) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'beginner-tile';
      card.innerHTML = `<strong lang="ko">${letter}</strong><span>sounds ${sound}</span><small>read as ${spoken}</small>`;
      card.setAttribute('aria-label', `${letter}, sounds ${sound}. Play pronunciation.`);
      card.addEventListener('click', () => play(card, spoken));
      grid.append(card);
    });
  }

  function play(card, text) {
    document.querySelectorAll('.beginner-tile.playing').forEach(item => item.classList.remove('playing'));
    card.classList.add('playing');
    speak(text);
    window.setTimeout(() => card.classList.remove('playing'), 700);
  }

  addConsonants();
  addVowels();
  document.querySelectorAll('.audio-card').forEach(card => card.addEventListener('click', () => speak(card.dataset.speak)));
})();
