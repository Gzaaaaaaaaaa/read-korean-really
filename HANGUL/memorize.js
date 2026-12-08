(() => {
  const consonants = [
    ['ㄱ', 'g / k', '기역'], ['ㄴ', 'n', '니은'], ['ㄷ', 'd / t', '디귿'], ['ㄹ', 'r / l', '리을'], ['ㅁ', 'm', '미음'], ['ㅂ', 'b / p', '비읍'], ['ㅅ', 's', '시옷'], ['ㅇ', 'silent / ng', '이응'],
    ['ㅈ', 'j', '지읒'], ['ㅊ', 'ch', '치읓'], ['ㅋ', 'k', '키읔'], ['ㅌ', 't', '티읕'], ['ㅍ', 'p', '피읖'], ['ㅎ', 'h', '히읗']
  ];
  const vowels = [
    ['ㅏ', 'a', '아'], ['ㅑ', 'ya', '야'], ['ㅓ', 'eo', '어'], ['ㅕ', 'yeo', '여'], ['ㅗ', 'o', '오'], ['ㅛ', 'yo', '요'], ['ㅜ', 'u', '우'], ['ㅠ', 'yu', '유'], ['ㅡ', 'eu', '으'], ['ㅣ', 'i', '이']
  ];

  function speak(text) {
    if (!(window.speechSynthesis && window.SpeechSynthesisUtterance)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ko-KR';
    utterance.rate = 0.82;
    const koreanVoice = window.speechSynthesis.getVoices().find(voice => voice.lang.toLowerCase().startsWith('ko'));
    if (koreanVoice) utterance.voice = koreanVoice;
    window.speechSynthesis.speak(utterance);
  }

  function addTiles(grid, letters) {
    letters.forEach(([letter, sound, spokenName]) => {
      const tile = document.createElement('button');
      tile.className = 'memory-tile';
      tile.type = 'button';
      tile.setAttribute('aria-pressed', 'false');
      tile.setAttribute('aria-label', `Hear ${letter} and reveal its sound`);
      tile.innerHTML = `<span class="hangul" lang="ko">${letter}</span><span class="hint">${sound}</span><span class="audio-hint" aria-hidden="true">▶ hear</span>`;
      tile.addEventListener('click', () => {
        const revealed = tile.classList.toggle('revealed');
        tile.setAttribute('aria-pressed', String(revealed));
        tile.setAttribute('aria-label', `${revealed ? 'Hide' : 'Reveal'} ${letter}; play pronunciation`);
        speak(spokenName);
      });
      grid.append(tile);
    });
  }

  addTiles(document.querySelector('#consonant-grid'), consonants);
  addTiles(document.querySelector('#vowel-grid'), vowels);
  document.querySelectorAll('.sentence-audio').forEach(button => {
    button.addEventListener('click', () => speak(button.dataset.speak));
  });
})();
