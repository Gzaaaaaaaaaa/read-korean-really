(() => {
  const screens = {
    level: document.querySelector('#level-screen'),
    literacy: document.querySelector('#literacy-screen'),
    unavailable: document.querySelector('#unavailable-screen'),
    beginner: document.querySelector('#beginner-screen')
  };
  const storageKey = 'hangeul-learning-data';

  function saveAssessment(values) {
    try {
      const current = JSON.parse(localStorage.getItem(storageKey)) || {};
      localStorage.setItem(storageKey, JSON.stringify({ ...current, assessment: { ...current.assessment, ...values } }));
    } catch { /* The flow remains usable when local storage is unavailable. */ }
  }

  function show(name) {
    Object.entries(screens).forEach(([key, screen]) => { screen.hidden = key !== name; });
  }

  document.querySelector('#choose-basic').addEventListener('click', () => {
    saveAssessment({ level: 'basic' });
    show('literacy');
  });
  document.querySelector('#choose-intermediate').addEventListener('click', () => {
    saveAssessment({ level: 'intermediate' });
    window.location.href = 'intermediate.html';
  });
  document.querySelector('#choose-can').addEventListener('click', () => {
    saveAssessment({ level: 'basic', canReadWrite: true });
    window.location.href = 'memorize.html';
  });
  document.querySelector('#choose-cant').addEventListener('click', () => {
    saveAssessment({ level: 'basic', canReadWrite: false });
    window.location.href = 'beginner.html';
  });
  document.querySelector('#back-to-level').addEventListener('click', () => show('level'));
  document.querySelector('#back-to-literacy').addEventListener('click', () => show('literacy'));
  document.querySelector('#choose-basic-again').addEventListener('click', () => show('level'));
})();
