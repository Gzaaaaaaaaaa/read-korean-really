(() => {
  const consonants = [
    ['ㄱ', 'g / k', 'giyeok'], ['ㄴ', 'n', 'nieun'], ['ㄷ', 'd / t', 'digeut'], ['ㄹ', 'r / l', 'rieul'], ['ㅁ', 'm', 'mieum'], ['ㅂ', 'b / p', 'bieup'], ['ㅅ', 's', 'siot'], ['ㅇ', 'silent / ng', 'ieung'],
    ['ㅈ', 'j', 'jieut'], ['ㅊ', 'ch', 'chieut'], ['ㅋ', 'strong k', 'kieuk'], ['ㅌ', 'strong t', 'tieut'], ['ㅍ', 'strong p', 'pieup'], ['ㅎ', 'h', 'hieut']
  ];
  const vowels = [['ㅏ', 'a', '아'], ['ㅑ', 'ya', '야'], ['ㅓ', 'eo', '어'], ['ㅕ', 'yeo', '여'], ['ㅗ', 'o', '오'], ['ㅛ', 'yo', '요'], ['ㅜ', 'u', '우'], ['ㅠ', 'yu', '유'], ['ㅡ', 'eu', '으'], ['ㅣ', 'i', '이']];
  const sentences = [
    { tag: 'SIMPLE SENTENCES', title: 'What does this greeting mean?', prompt: '안녕하세요', options: ['Hello', 'Thank you', 'Water, please'], answer: 0 },
    { tag: 'SIMPLE SENTENCES', title: 'Which phrase means “Thank you”?', prompt: '', options: ['감사합니다.', '물 주세요.', '안녕하세요.'], answer: 0 },
    { tag: 'SIMPLE SENTENCES', title: 'What does 물 주세요 mean?', prompt: '물 주세요', options: ['Water, please', 'I am a student', 'Hello'], answer: 0 },
    { tag: 'SIMPLE SENTENCES', title: 'Which phrase means “I am a student”?', prompt: '', options: ['저는 학생이에요.', '감사합니다.', '물 주세요.'], answer: 0 }
  ];
  const storageKey = 'hangeul-learning-data';
  const startScreen = document.querySelector('#quiz-start');
  const questionScreen = document.querySelector('#quiz-question');
  const resultScreen = document.querySelector('#quiz-result');
  const countLabel = document.querySelector('#question-count');
  const progress = document.querySelector('#progress-fill');
  const tagLabel = document.querySelector('#question-tag');
  const title = document.querySelector('#question-title');
  const prompt = document.querySelector('#question-prompt');
  const answers = document.querySelector('#answer-list');
  const next = document.querySelector('#next-question');
  const feedback = document.querySelector('#feedback');
  const lengthChoices = [...document.querySelectorAll('.length-choice')];
  let selectedCount = 10;
  let questions = [];
  let index = 0;
  let score = 0;
  let selected = null;
  let answered = false;
  let audioContext = null;

  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function makeChoices(correct, distractors) {
    const unique = [...new Set([correct, ...distractors.filter(choice => choice !== correct)])].slice(0, 3);
    const choices = shuffle(unique);
    return { options: choices, answer: choices.indexOf(correct) };
  }

  function buildQuestionPool() {
    const pool = [];
    const groups = [
      { name: 'consonants', label: 'consonant', items: consonants },
      { name: 'vowels', label: 'vowel', items: vowels }
    ];
    groups.forEach(group => group.items.forEach(([letter, sound, name], i) => {
      const distractorLetters = group.items.filter(item => item[0] !== letter).map(item => item[0]);
      const otherSounds = group.items.filter(item => item[1] !== sound).map(item => item[1]);
      const soundClue = group.name === 'vowels' ? `the vowel sound “${sound}”` : `the consonant sound “${sound}”`;
      const letterChoices = makeChoices(letter, distractorLetters.slice(i % 5, (i % 5) + 2));
      pool.push({ tag: 'LETTER SOUNDS', title: `Which letter matches ${soundClue}?`, prompt: '', letterKey: letter, ...letterChoices });
      const soundChoices = makeChoices(sound, otherSounds.slice(i % 5, (i % 5) + 2));
      pool.push({ tag: 'LETTER SOUNDS', title: 'Choose the closest sound for this letter.', prompt: letter, letterKey: letter, ...soundChoices });
      const categoryChoices = makeChoices(group.label, ['consonant', 'vowel', 'syllable block'].filter(item => item !== group.label));
      pool.push({ tag: 'LETTER GROUPS', title: 'Is this letter a consonant or a vowel?', prompt: letter, letterKey: letter, ...categoryChoices });
      if (group.name === 'consonants') {
        const names = consonants.map(item => item[2]).filter(item => item !== name);
        pool.push({ tag: 'KOREAN LETTER NAMES', title: 'What is the Korean name for this letter?', prompt: letter, letterKey: letter, ...makeChoices(name, names.slice(i % 5, (i % 5) + 2)) });
      } else {
        const syllable = name;
        const otherSyllables = vowels.map(item => item[2]).filter(item => item !== syllable);
        pool.push({ tag: 'VOWEL SOUNDS', title: 'Which syllable uses this vowel sound?', prompt: letter, letterKey: letter, ...makeChoices(syllable, otherSyllables.slice(i % 5, (i % 5) + 2)) });
      }
    }));
    sentences.forEach(item => {
      const choices = makeChoices(item.options[item.answer], item.options.filter((_, i) => i !== item.answer));
      pool.push({ ...item, ...choices });
    });
    return pool;
  }

  function show(screen) {
    startScreen.hidden = screen !== 'start';
    questionScreen.hidden = screen !== 'question';
    resultScreen.hidden = screen !== 'result';
  }

  lengthChoices.forEach(button => button.addEventListener('click', () => {
    selectedCount = Number(button.dataset.count);
    lengthChoices.forEach(choice => {
      const active = choice === button;
      choice.classList.toggle('selected', active);
      choice.setAttribute('aria-pressed', String(active));
    });
  }));

  function renderQuestion() {
    const item = questions[index];
    selected = null;
    answered = false;
    feedback.textContent = 'Choose your answer, then continue';
    countLabel.textContent = `QUESTION ${index + 1} OF ${questions.length}`;
    progress.style.width = `${(index / questions.length) * 100}%`;
    tagLabel.textContent = item.tag;
    title.textContent = item.title;
    prompt.textContent = item.prompt;
    prompt.hidden = !item.prompt;
    next.disabled = true;
    next.innerHTML = index === questions.length - 1 ? 'Finish quiz <span>→</span>' : 'Next question <span>→</span>';
    answers.replaceChildren();
    item.options.forEach((option, optionIndex) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'answer-option';
      button.textContent = option;
      button.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        selected = optionIndex;
        const correct = selected === item.answer;
        [...answers.querySelectorAll('.answer-option')].forEach((answer, i) => {
          answer.disabled = true;
          if (i === selected) answer.classList.add(correct ? 'correct' : 'incorrect');
          if (!correct && i === item.answer) answer.classList.add('correct');
        });
        feedback.textContent = correct ? 'Correct!' : 'Not quite—keep going!';
        playAnswerSound(correct);
        next.disabled = false;
      });
      answers.append(button);
    });
  }

  function playAnswerSound(correct) {
    const AudioContextType = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextType) return;
    try {
      audioContext ||= new AudioContextType();
      if (audioContext.state === 'suspended') audioContext.resume();
      const now = audioContext.currentTime;
      const notes = correct ? [660, 880, 1046] : [330, 245];
      notes.forEach((frequency, i) => {
        const oscillator = audioContext.createOscillator();
        const volume = audioContext.createGain();
        const startAt = now + i * (correct ? 0.09 : 0.12);
        oscillator.type = correct ? 'sine' : 'triangle';
        oscillator.frequency.setValueAtTime(frequency, startAt);
        volume.gain.setValueAtTime(0.0001, startAt);
        volume.gain.exponentialRampToValueAtTime(0.055, startAt + 0.015);
        volume.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.16);
        oscillator.connect(volume);
        volume.connect(audioContext.destination);
        oscillator.start(startAt);
        oscillator.stop(startAt + 0.17);
      });
    } catch { /* Color feedback still works if browser audio is unavailable. */ }
  }

  function begin() {
    const pool = buildQuestionPool();
    const letterItems = pool.filter(item => item.letterKey);
    const byLetter = new Map();
    letterItems.forEach(item => {
      if (!byLetter.has(item.letterKey)) byLetter.set(item.letterKey, []);
      byLetter.get(item.letterKey).push(item);
    });
    byLetter.forEach((items, key) => byLetter.set(key, shuffle(items)));
    const letterKeys = shuffle([...byLetter.keys()]);
    const sentenceItems = shuffle(pool.filter(item => item.tag === 'SIMPLE SENTENCES'));
    const sentenceCount = Math.min(4, Math.max(2, Math.round(selectedCount * 0.1)));
    const wantedLetters = selectedCount - sentenceCount;
    const chosenLetters = [];
    while (chosenLetters.length < wantedLetters) {
      let added = false;
      for (const key of letterKeys) {
        const item = byLetter.get(key).shift();
        if (!item) continue;
        chosenLetters.push(item);
        added = true;
        if (chosenLetters.length === wantedLetters) break;
      }
      if (!added) break;
    }
    questions = shuffle([...chosenLetters, ...sentenceItems.slice(0, sentenceCount)]);
    questions = shuffle(questions);
    index = 0;
    score = 0;
    show('question');
    renderQuestion();
  }

  function finish() {
    show('result');
    const percent = Math.round((score / questions.length) * 100);
    document.querySelector('#score-number').textContent = `${score}/${questions.length}`;
    document.querySelector('#score-percent').textContent = `${percent}% score`;
    document.querySelector('#score-status').textContent = score === questions.length ? 'Excellent recall!' : score >= questions.length * 0.8 ? 'Strong recall' : score >= questions.length * 0.6 ? 'Good progress' : 'Keep practicing';
    document.querySelector('#result-title').textContent = score === questions.length ? '완벽해요!' : '축하해요!';
    document.querySelector('#result-copy').textContent = `You completed all ${questions.length} items. Your score is ready below—keep practicing the letters and sentences to build your Korean reading confidence.`;
    document.querySelector('#celebration-mark').textContent = score >= questions.length * 0.8 ? '최고' : '축하';
    const confetti = document.querySelector('.confetti');
    confetti.replaceChildren(...Array.from({ length: 24 }, () => document.createElement('i')));
    [...confetti.children].forEach((piece, i) => {
      piece.style.left = `${(i * 37 + 5) % 96}%`;
      piece.style.animationDelay = `${(i % 9) * 0.22}s`;
      piece.style.animationDuration = `${2.2 + (i % 5) * 0.3}s`;
    });
    try {
      const current = JSON.parse(localStorage.getItem(storageKey)) || {};
      localStorage.setItem(storageKey, JSON.stringify({ ...current, memorizingQuiz: { score, total: questions.length, completedAt: new Date().toISOString() } }));
    } catch { /* The score remains visible without local storage. */ }
    playCelebrationFanfare();
  }

  function playCelebrationFanfare() {
    const AudioContextType = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextType) return;
    try {
      audioContext ||= new AudioContextType();
      if (audioContext.state === 'suspended') audioContext.resume();
      const now = audioContext.currentTime + 0.06;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((frequency, i) => {
        const at = now + i * 0.16;
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const filter = audioContext.createBiquadFilter();
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(frequency, at);
        oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.025, at + 0.12);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1800, at);
        gain.gain.setValueAtTime(0.0001, at);
        gain.gain.exponentialRampToValueAtTime(0.085, at + 0.025);
        gain.gain.setValueAtTime(0.075, at + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.19);
        oscillator.connect(filter);
        filter.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start(at);
        oscillator.stop(at + 0.2);
      });
      const chordAt = now + 0.66;
      [523.25, 659.25, 783.99, 1046.5].forEach(frequency => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const filter = audioContext.createBiquadFilter();
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(frequency, chordAt);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1900, chordAt);
        gain.gain.setValueAtTime(0.0001, chordAt);
        gain.gain.exponentialRampToValueAtTime(0.035, chordAt + 0.04);
        gain.gain.setValueAtTime(0.03, chordAt + 0.28);
        gain.gain.exponentialRampToValueAtTime(0.0001, chordAt + 0.75);
        oscillator.connect(filter);
        filter.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start(chordAt);
        oscillator.stop(chordAt + 0.76);
      });
    } catch { /* The congratulation screen remains if audio is unavailable. */ }
  }

  document.querySelector('#begin-quiz').addEventListener('click', begin);
  document.querySelector('#retake-quiz').addEventListener('click', begin);
  document.querySelector('#exit-quiz').addEventListener('click', () => show('start'));
  next.addEventListener('click', () => {
    if (selected === null) return;
    if (selected === questions[index].answer) score += 1;
    progress.style.width = `${((index + 1) / questions.length) * 100}%`;
    index += 1;
    if (index >= questions.length) finish();
    else renderQuestion();
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.repeat || quiz.hidden) return;
    const target = event.target;
    if (target instanceof HTMLElement && target.closest('#exit-quiz, #next-question')) return;
    if (!next.disabled) {
      event.preventDefault();
      next.click();
    }
  });
})();
