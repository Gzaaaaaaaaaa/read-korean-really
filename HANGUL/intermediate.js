(() => {
  const questions = [
    {
      type: 'Situation', scenario: ['직원: 무엇을 드릴까요?', '손님: 따뜻한 아메리카노 한 잔 주세요.'],
      instruction: 'Read the dialogue and choose the best answer.', title: '손님이 주문한 것은 무엇입니까?',
      choices: ['차가운 아메리카노 한 잔', '따뜻한 아메리카노 한 잔', '오렌지 주스 두 잔', '물 한 병'], answer: 1, explanation: 'The customer ordered one hot Americano.'
    },
    {
      type: 'Situation', scenario: ['친구: 내일 같이 영화를 볼래요?'],
      instruction: 'Choose the most natural response for the situation.', title: '내일 약속이 있어서 갈 수 없습니다. 어떻게 말하면 좋습니까?',
      choices: ['미안해요. 내일은 약속이 있어요.', '네, 지금 영화관에 도착했어요.', '영화가 정말 재미있었어요.', '천천히 드세요.'], answer: 0, explanation: 'This is a polite way to decline because you already have plans.'
    },
    {
      type: 'Situation', scenario: ['나: 실례합니다. 시청역에 어떻게 가요?', '행인: 이 길로 곧장 가세요.'],
      instruction: 'Read the dialogue and check your understanding.', title: '시청역에 가려면 어떻게 해야 합니까?',
      choices: ['이 길로 곧장 갑니다.', '버스를 타고 바다에 갑니다.', '왼쪽 식당에서 기다립니다.', '다음 주에 다시 옵니다.'], answer: 0, explanation: 'The passerby says to go straight along this road.'
    },
    {
      type: 'Situation', scenario: ['민수: 이번 주말에 등산 갈까요?', '지수: 좋아요. 몇 시에 만날까요?'],
      instruction: 'Read the dialogue and choose the best answer.', title: '지수는 등산에 대해 어떻게 생각합니까?',
      choices: ['가고 싶어 합니다.', '이미 다녀왔습니다.', '갈 수 없다고 합니다.', '등산 장소를 모릅니다.'], answer: 0, explanation: 'Jisu agrees to go hiking and asks what time to meet.'
    },
    {
      type: 'Situation', scenario: ['친구: 죄송합니다. 길이 막혀서 10분 정도 늦을 것 같아요.'],
      instruction: 'Choose a natural reply for this situation.', title: '친구에게 어떤 말을 하면 자연스럽습니까?',
      choices: ['괜찮아요. 천천히 오세요.', '축하해요. 생일이 언제예요?', '잘 먹겠습니다. 메뉴를 주세요.', '조심히 다녀오세요.'], answer: 0, explanation: 'Your friend will be late, so reassure them and tell them to come safely.'
    },
    {
      type: 'Situation', scenario: ['약사: 어디가 불편하세요?', '손님: 머리가 아프고 열도 있어요.'],
      instruction: 'Use the dialogue to identify the setting.', title: '손님은 어디에 있습니까?',
      choices: ['약국', '도서관', '기차역', '빵집'], answer: 0, explanation: 'A pharmacist and a customer are discussing symptoms, so they are at a pharmacy.'
    },
    {
      type: 'Situation', scenario: ['회의 안내: 회의가 오후 두 시에서 세 시로 변경되었습니다.'],
      instruction: 'Read the notice and choose the correct time.', title: '회의는 몇 시에 시작합니까?',
      choices: ['오전 두 시', '오후 두 시', '오후 세 시', '오후 네 시'], answer: 2, explanation: 'The meeting time was changed to 3 p.m.'
    },
    {
      type: 'Listening', audioText: '사과 두 개 주세요.',
      instruction: 'Listen to the audio and choose the best answer.', title: '손님은 무엇을 몇 개 샀습니까?',
      choices: ['사과 두 개', '배 두 개', '사과 세 개', '바나나 한 개'], answer: 0, explanation: 'The speaker asks for two apples.'
    },
    {
      type: 'Listening', audioText: '기차는 오후 세 시 십 분에 출발합니다.',
      instruction: 'Listen to the audio and choose the time.', title: '기차는 언제 출발합니까?',
      choices: ['오후 두 시 십 분', '오후 세 시 십 분', '오전 세 시 삼십 분', '오후 네 시'], answer: 1, explanation: 'The train departs at 3:10 p.m.'
    },
    {
      type: 'Listening', audioText: '비가 올 것 같아서 우산을 챙겼어요.',
      instruction: 'Listen to the audio and choose the reason.', title: '왜 우산을 챙겼습니까?',
      choices: ['비가 올 것 같아서', '날씨가 너무 더워서', '친구에게 주려고', '산책을 하려고'], answer: 0, explanation: 'The speaker brought an umbrella because it might rain.'
    },
    {
      type: 'Dictation', audioText: '도서관에서 한국어를 공부해요.',
      instruction: 'Listen to the audio and type the sentence.', title: '들은 문장을 받아쓰세요.',
      expected: '도서관에서 한국어를 공부해요.', explanation: 'The sentence says the speaker studies Korean at the library.'
    },
    {
      type: 'Dictation', audioText: '내일 오전 아홉 시에 만나요.',
      instruction: 'Listen to the audio and type the sentence.', title: '들은 문장을 받아쓰세요.',
      expected: '내일 오전 아홉 시에 만나요.', explanation: 'The speakers are arranging to meet tomorrow at 9 a.m.'
    }
  ];
  const extraQuestions = [
    { type:'Situation', scenario:['직원: 매운 음식 괜찮으세요?','손님: 매운 음식은 잘 못 먹어요.'], instruction:'Read the dialogue and choose the best answer.', title:'손님은 어떤 음식을 원합니까?', choices:['맵지 않은 음식','아주 매운 음식','차가운 음료','디저트만'], answer:0, explanation:'The customer says they cannot eat spicy food.' },
    { type:'Situation', scenario:['친구: 이번 주말에 시간 있어요?','나: 토요일 오후에는 괜찮아요.'], instruction:'Choose the answer that matches the dialogue.', title:'언제 만날 수 있습니까?', choices:['토요일 오후','금요일 아침','일요일 밤','다음 주 월요일'], answer:0, explanation:'The speaker is free on Saturday afternoon.' },
    { type:'Situation', scenario:['손님: 이 소포를 부산으로 보내고 싶어요.','직원: 네, 여기 주소를 써 주세요.'], instruction:'Read the dialogue and identify the place.', title:'두 사람은 어디에서 이야기하고 있습니까?', choices:['우체국','병원','식당','은행'], answer:0, explanation:'They are sending a package, so they are at a post office.' },
    { type:'Listening', audioText:'오늘은 도서관에서 친구와 함께 공부할 거예요.', instruction:'Listen to the audio and choose the best answer.', title:'오늘 어디에서 공부할 겁니까?', choices:['도서관','집','학교 식당','카페'], answer:0, explanation:'The speaker will study at the library.' },
    { type:'Listening', audioText:'저는 아침마다 버스를 타고 회사에 갑니다.', instruction:'Listen to the audio and choose the best answer.', title:'화자는 무엇을 타고 회사에 갑니까?', choices:['버스','택시','지하철','기차'], answer:0, explanation:'The speaker takes the bus to work every morning.' },
    { type:'Listening', audioText:'이번 주 토요일에 친구 결혼식이 있어서 선물을 준비했어요.', instruction:'Listen to the audio and choose the reason.', title:'화자는 왜 선물을 준비했습니까?', choices:['친구 결혼식이 있어서','생일 파티가 있어서','여행을 가려고','새 집으로 이사해서'], answer:0, explanation:'The speaker prepared a gift for a friend’s wedding.' },
    { type:'Listening', audioText:'회의가 끝난 다음에 점심을 먹으러 갈까요?', instruction:'Listen to the audio and choose the best answer.', title:'점심은 언제 먹으려고 합니까?', choices:['회의가 끝난 다음','회의가 시작하기 전','내일 아침','주말에'], answer:0, explanation:'They suggest going to lunch after the meeting.' },
    { type:'Listening', audioText:'저녁에는 비가 오니까 우산을 가져가세요.', instruction:'Listen to the audio and choose what to bring.', title:'무엇을 가져가야 합니까?', choices:['우산','모자','물병','책'], answer:0, explanation:'The speaker says to take an umbrella because it will rain.' },
    { type:'Listening', audioText:'이 가게는 오후 아홉 시에 문을 닫습니다.', instruction:'Listen to the audio and choose the closing time.', title:'가게는 몇 시에 문을 닫습니까?', choices:['오후 아홉 시','오후 여덟 시','오전 아홉 시','오후 열 시'], answer:0, explanation:'The store closes at 9 p.m.' },
    { type:'Listening', audioText:'저는 딸기보다 복숭아를 더 좋아해요.', instruction:'Listen to the audio and choose the fruit the speaker prefers.', title:'화자는 어떤 과일을 더 좋아합니까?', choices:['복숭아','딸기','사과','포도'], answer:0, explanation:'The speaker says they like peaches more than strawberries.' },
    { type:'Dictation', audioText:'주말에는 보통 가족과 저녁을 먹어요.', instruction:'Listen to the audio and type the sentence.', title:'들은 문장을 받아쓰세요.', expected:'주말에는 보통 가족과 저녁을 먹어요.', explanation:'The sentence says the speaker usually has dinner with family on weekends.' },
    { type:'Dictation', audioText:'약속 장소에 조금 일찍 도착했어요.', instruction:'Listen to the audio and type the sentence.', title:'들은 문장을 받아쓰세요.', expected:'약속 장소에 조금 일찍 도착했어요.', explanation:'The speaker arrived a little early at the meeting place.' },
    { type:'Dictation', audioText:'날씨가 따뜻해서 공원에서 산책했어요.', instruction:'Listen to the audio and type the sentence.', title:'들은 문장을 받아쓰세요.', expected:'날씨가 따뜻해서 공원에서 산책했어요.', explanation:'The speaker took a walk in the park because the weather was warm.' },
    { type:'Dictation', audioText:'한국어 수업은 월요일과 수요일에 있어요.', instruction:'Listen to the audio and type the sentence.', title:'들은 문장을 받아쓰세요.', expected:'한국어 수업은 월요일과 수요일에 있어요.', explanation:'The Korean class is on Mondays and Wednesdays.' },
    { type:'Dictation', audioText:'버스 정류장은 은행 맞은편에 있습니다.', instruction:'Listen to the audio and type the sentence.', title:'들은 문장을 받아쓰세요.', expected:'버스 정류장은 은행 맞은편에 있습니다.', explanation:'The bus stop is across from the bank.' },
    { type:'Dictation', audioText:'저녁 식사 후에 커피를 마실까요?', instruction:'Listen to the audio and type the sentence.', title:'들은 문장을 받아쓰세요.', expected:'저녁 식사 후에 커피를 마실까요?', explanation:'The speaker suggests having coffee after dinner.' },
    { type:'Dictation', audioText:'기차표를 미리 예약하는 게 좋아요.', instruction:'Listen to the audio and type the sentence.', title:'들은 문장을 받아쓰세요.', expected:'기차표를 미리 예약하는 게 좋아요.', explanation:'The speaker recommends booking train tickets in advance.' },
    { type:'Dictation', audioText:'주문하신 음식은 곧 나올 거예요.', instruction:'Listen to the audio and type the sentence.', title:'들은 문장을 받아쓰세요.', expected:'주문하신 음식은 곧 나올 거예요.', explanation:'The ordered food will be ready soon.' }
  ];
  const speakingQuestions = [
    { title:'무엇을 드릴까요?', response:'따뜻한 아메리카노 한 잔 주세요.', explanation:'At a cafe: What would you like? — One hot Americano, please.' },
    { title:'시청역이 어디에 있어요?', response:'이 길로 곧장 가면 오른쪽에 있어요.', explanation:'Asking for directions: Where is City Hall Station? — Go straight and it is on the right.' },
    { title:'이번 주말에 시간 있어요?', response:'네, 토요일 오후에는 괜찮아요.', explanation:'Making plans: Are you free this weekend? — Yes, Saturday afternoon works.' },
    { title:'매운 음식을 잘 드세요?', response:'아니요, 맵지 않은 음식을 좋아해요.', explanation:'Talking about food: Can you eat spicy food? — No, I prefer food that is not spicy.' },
    { title:'이 옷은 조금 큰데 작은 사이즈 있어요?', response:'네, 작은 사이즈로 보여 드릴게요.', explanation:'Shopping: This is a little big. Do you have a smaller size? — I’ll show you a small.' },
    { title:'왜 이렇게 늦었어요?', response:'죄송해요. 길이 많이 막혔어요.', explanation:'Explaining a delay: Why are you so late? — Sorry, there was a lot of traffic.' },
    { title:'성함이 어떻게 되세요?', response:'김민지라고 합니다. 만나서 반갑습니다.', explanation:'Introducing yourself: What is your name? — I’m Kim Minji. Nice to meet you.' },
    { title:'기차가 몇 시에 출발해요?', response:'오후 세 시 십 분에 출발해요.', explanation:'Asking about a train: What time does it leave? — It leaves at 3:10 p.m.' },
    { title:'오늘 날씨가 참 좋네요.', response:'네, 산책하기 딱 좋은 날씨예요.', explanation:'Making small talk: The weather is lovely today. — Yes, it is perfect for a walk.' },
    { title:'도와주셔서 정말 감사합니다.', response:'별말씀을요. 도움이 돼서 기뻐요.', explanation:'Responding politely: Thank you so much for your help. — You’re welcome. I’m glad I could help.' }
  ].map(pair => ({ type:'Speaking', ...pair, audioText:`${pair.title} ${pair.response}`, instruction:'Listen to both lines, then repeat the response aloud.' }));
  const readItSentences = [
    '오늘은 일찍 출근했어요.',
    '식당이 조용하고 좋아요.',
    '약속에 조금 늦을 것 같아요.',
    '주말에 산에 갔어요.',
    '비가 그치고 날이 맑아요.',
    '자료를 이메일로 보내 주세요.',
    '이 서점은 오래됐어요.',
    '은행에 잠깐 다녀올게요.',
    '계획을 먼저 세워 봐요.',
    '창문을 열어 주세요.',
    '이번 달엔 돈을 아껴요.',
    '직원이 잘 설명해 줬어요.',
    '공항에서 짐을 찾았어요.',
    '봄이 와서 꽃이 폈어요.',
    '오늘은 집에서 저녁을 먹어요.',
    '회의 내용을 공유해 주세요.',
    '정류장에서 친구를 기다려요.',
    '매일 한국어를 연습해요.',
    '택배가 아직 안 왔어요.',
    '기차표를 미리 샀어요.',
    '저는 새 음식을 좋아해요.',
    '도서관에서는 조용히 해 주세요.',
    '오후에 병원에 갈 거예요.',
    '휴대전화를 충전해야 해요.',
    '우체국은 은행 맞은편에 있어요.',
    '주말에 영화를 보기로 했어요.',
    '장소가 바뀌면 알려 주세요.',
    '점심을 늦게 먹었어요.',
    '가방에 열쇠가 있어요?',
    '저녁엔 겉옷을 챙기세요.',
    '이 식당은 맛있고 저렴해요.',
    '출근길에 음악을 들어요.',
    '공원에서 매일 걸어요.',
    '시장에서 과일을 샀어요.',
    '신청서를 금요일까지 내세요.',
    '창가 자리에 앉았어요.',
    '책을 이번 주에 돌려주세요.',
    '기다려 주셔서 감사합니다.',
    '출발 전에 날씨를 확인해요.',
    '연습하니 더 쉬워졌어요.',
    '목도리를 선물로 샀어요.',
    '조용한 카페를 찾고 있어요.',
    '퇴근 후 마트에 갔어요.',
    '다음 역에서 갈아타세요.',
    '자료를 다시 확인할게요.',
    '빵집은 일찍 문을 열어요.',
    '다음 달에 수업이 시작돼요.',
    '가족과 바닷가에 갔어요.',
    '집에 가서 일기를 써요.',
    '천천히 말씀해 주세요.'
  ].map(sentence => ({ type:'ReadIt', sentence, title:'', instruction:'Read the sentence aloud. Press and hold the mic while you speak.' }));

  const initialJamo = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
  const vowelJamo = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'];
  const finalJamo = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
  const doubleInitial = new Map([['ㄱㄱ', 'ㄲ'], ['ㄷㄷ', 'ㄸ'], ['ㅂㅂ', 'ㅃ'], ['ㅅㅅ', 'ㅆ'], ['ㅈㅈ', 'ㅉ']]);
  const doubleVowel = new Map([['ㅗㅏ', 'ㅘ'], ['ㅗㅐ', 'ㅙ'], ['ㅗㅣ', 'ㅚ'], ['ㅜㅓ', 'ㅝ'], ['ㅜㅔ', 'ㅞ'], ['ㅜㅣ', 'ㅟ'], ['ㅡㅣ', 'ㅢ']]);
  const doubleFinal = new Map([['ㄱㅅ', 'ㄳ'], ['ㄴㅈ', 'ㄵ'], ['ㄴㅎ', 'ㄶ'], ['ㄹㄱ', 'ㄺ'], ['ㄹㅁ', 'ㄻ'], ['ㄹㅂ', 'ㄼ'], ['ㄹㅅ', 'ㄽ'], ['ㄹㅌ', 'ㄾ'], ['ㄹㅍ', 'ㄿ'], ['ㄹㅎ', 'ㅀ'], ['ㅂㅅ', 'ㅄ']]);
  const splitFinal = new Map([['ㄳ', ['ㄱ', 'ㅅ']], ['ㄵ', ['ㄴ', 'ㅈ']], ['ㄶ', ['ㄴ', 'ㅎ']], ['ㄺ', ['ㄹ', 'ㄱ']], ['ㄻ', ['ㄹ', 'ㅁ']], ['ㄼ', ['ㄹ', 'ㅂ']], ['ㄽ', ['ㄹ', 'ㅅ']], ['ㄾ', ['ㄹ', 'ㅌ']], ['ㄿ', ['ㄹ', 'ㅍ']], ['ㅀ', ['ㄹ', 'ㅎ']], ['ㅄ', ['ㅂ', 'ㅅ']]]);
  const keyRows = ['ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ', 'ㅋㅌㅊㅍㅠㅜㅡ'];
  const readout = document.querySelector('#korean-answer');
  const keyboard = document.querySelector('#hangul-keyboard');
  let examQuestions = [];
  let typedKeys = [];
  let position = 0;
  let score = 0;
  let mistakes = [];
  let selected = null;
  let checked = false;
  let speech = null;
  let audioContext = null;
  let activeMode = 'Situation';
  let readRecognition = null;
  let readTranscript = '';
  let readError = '';
  let readIsHeld = false;
  let readSessionText = '';
  let readRestartTimer = null;

  function shuffle(items) {
    const output = [...items];
    for (let i = output.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [output[i], output[j]] = [output[j], output[i]];
    }
    return output;
  }

  function sayKorean(text, button) {
    if (!(window.speechSynthesis && window.SpeechSynthesisUtterance)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ko-KR';
    utterance.rate = 0.84;
    const voice = window.speechSynthesis.getVoices().find(item => item.lang.toLowerCase().startsWith('ko'));
    if (voice) utterance.voice = voice;
    speech = utterance;
    if (button) {
      button.classList.add('playing');
      utterance.onend = () => button.classList.remove('playing');
      utterance.onerror = () => button.classList.remove('playing');
    }
    window.speechSynthesis.speak(utterance);
  }

  document.querySelector('#play-audio').addEventListener('click', event => {
    const item = examQuestions[position];
    if (item.audioText) sayKorean(item.audioText, event.currentTarget);
  });

  function makeSyllable(l, v, t) {
    if (!initialJamo.includes(l) || !vowelJamo.includes(v)) return l + (v || '') + (t || '');
    const code = 0xac00 + (initialJamo.indexOf(l) * 21 + vowelJamo.indexOf(v)) * 28 + (t ? finalJamo.indexOf(t) : 0);
    return String.fromCharCode(code);
  }

  function composeJamo(raw) {
    let output = '';
    let state = { l: null, v: null, t: null };
    const flush = () => {
      if (state.l && state.v) output += makeSyllable(state.l, state.v, state.t);
      else if (state.l) output += state.l;
      else if (state.v) output += state.v;
      state = { l: null, v: null, t: null };
    };
    for (const character of raw) {
      if (character === ' ') { flush(); output += ' '; continue; }
      const isConsonant = initialJamo.includes(character) && !vowelJamo.includes(character);
      const isVowel = vowelJamo.includes(character);
      if (!isConsonant && !isVowel) { flush(); output += character; continue; }
      if (isConsonant) {
        if (!state.l) state.l = character;
        else if (!state.v) {
          const paired = doubleInitial.get(state.l + character);
          if (paired) state.l = paired;
          else { output += state.l; state.l = character; }
        } else if (!state.t) {
          if (finalJamo.includes(character)) state.t = character;
          else { flush(); state.l = character; }
        } else {
          const paired = doubleFinal.get(state.t + character);
          if (paired) state.t = paired;
          else { flush(); state.l = character; }
        }
      } else if (!state.l) {
        state.l = 'ㅇ'; state.v = character;
      } else if (!state.v) state.v = character;
      else if (!state.t) {
        const paired = doubleVowel.get(state.v + character);
        if (paired) state.v = paired;
        else { flush(); state.l = 'ㅇ'; state.v = character; }
      } else {
        const [keptFinal, nextInitial] = splitFinal.get(state.t) || ['', state.t];
        state.t = keptFinal || null;
        flush();
        state.l = nextInitial;
        state.v = character;
      }
    }
    flush();
    return output;
  }

  function syncInput() {
    readout.value = composeJamo(typedKeys.join(''));
    if (examQuestions[position]?.type === 'Dictation' && !checked) document.querySelector('#submit-answer').disabled = !readout.value.trim();
  }

  readout.addEventListener('input', () => {
    typedKeys = Array.from(readout.value);
    if (examQuestions[position]?.type === 'Dictation' && !checked) document.querySelector('#submit-answer').disabled = !readout.value.trim();
  });
  function insertJamo(character) { typedKeys.push(character); syncInput(); readout.focus(); }
  function erase() { typedKeys.pop(); syncInput(); readout.focus(); }
  keyRows.forEach(row => {
    const rowNode = document.createElement('div');
    rowNode.className = 'key-row';
    Array.from(row).forEach(character => {
      const key = document.createElement('button');
      key.type = 'button'; key.className = 'hangul-key'; key.textContent = character; key.setAttribute('aria-label', `Enter Hangul ${character}`);
      key.addEventListener('click', () => insertJamo(character));
      rowNode.append(key);
    });
    keyboard.append(rowNode);
  });
  document.querySelector('#space-key').addEventListener('click', () => { typedKeys.push(' '); syncInput(); });
  document.querySelector('#backspace-key').addEventListener('click', erase);
  document.querySelector('#clear-key').addEventListener('click', () => { typedKeys = []; syncInput(); });

  function show(view) {
    document.querySelector('#exam-start').hidden = view !== 'start';
    document.querySelector('#question-view').hidden = view !== 'question';
    document.querySelector('#exam-result').hidden = view !== 'result';
  }

  function renderQuestion() {
    const item = examQuestions[position];
    selected = null; checked = false;
    document.querySelector('#question-number').textContent = `Question ${position + 1} / ${examQuestions.length}`;
    document.querySelector('#progress-fill').style.width = `${(position / examQuestions.length) * 100}%`;
    document.querySelector('#question-kind').textContent = ({ Situation:'Situation Q&A', Listening:'Listening', Dictation:'Dictation', Speaking:'Listen & repeat', ReadIt:'Read it' })[item.type] || item.type;
    document.querySelector('#question-instruction').textContent = item.instruction;
    const questionTitle = document.querySelector('#question-title');
    questionTitle.textContent = item.title;
    questionTitle.hidden = item.type === 'ReadIt';
    const scenario = document.querySelector('#scenario');
    scenario.replaceChildren();
    scenario.hidden = !item.scenario;
    (item.scenario || []).forEach(line => {
      const paragraph = document.createElement('div'); paragraph.className = 'scenario-line'; paragraph.textContent = line; scenario.append(paragraph);
    });
    const player = document.querySelector('#listening-player');
    player.hidden = !item.audioText;
    document.querySelector('#listening-title').textContent = item.type === 'Dictation' ? 'Sentence dictation' : item.type === 'Speaking' ? 'Question and response' : 'Korean listening';
    document.querySelector('#listening-instruction').textContent = item.type === 'Speaking' ? 'Listen to both lines, then repeat the response.' : item.type === 'Dictation' ? 'Listen to the sentence and type what you hear.' : 'Listen to the audio and choose an answer.';
    const playButton = document.querySelector('#play-audio');
    playButton.classList.remove('playing');
    const choiceList = document.querySelector('#choice-list');
    const dictation = document.querySelector('#dictation-area');
    const speaking = document.querySelector('#speaking-practice');
    const readAloud = document.querySelector('#read-aloud-practice');
    choiceList.replaceChildren();
    choiceList.hidden = item.type === 'Dictation' || item.type === 'Speaking' || item.type === 'ReadIt';
    dictation.hidden = item.type !== 'Dictation';
    speaking.hidden = item.type !== 'Speaking';
    readAloud.hidden = item.type !== 'ReadIt';
    document.querySelector('#read-aloud-sentence').textContent = item.sentence || '';
    const readFeedback = document.querySelector('#read-aloud-feedback');
    readFeedback.className = 'read-aloud-feedback';
    readFeedback.textContent = 'Press and hold the mic while you read.';
    document.querySelector('#hold-to-read').disabled = false;
    document.querySelector('#hold-label').textContent = 'Hold to read';
    document.querySelector('#spoken-response').textContent = item.response || '';
    document.querySelector('#speech-feedback').textContent = '';
    document.querySelector('#record-speech').disabled = false;
    document.querySelector('#mark-spoken').disabled = false;
    readout.disabled = false; typedKeys = [];
    readout.value = '';
    document.querySelector('#answer-feedback').hidden = true;
    const footerHint = document.querySelector('#footer-hint');
    footerHint.textContent = item.type === 'Dictation' ? 'Use the on-screen keyboard or type directly.' : item.type === 'Speaking' ? 'Listen, repeat, or try the microphone.' : item.type === 'ReadIt' ? 'Read the sentence without audio guidance.' : 'Select an answer.';
    const submit = document.querySelector('#submit-answer');
    submit.hidden = item.type === 'ReadIt';
    submit.disabled = item.type !== 'Dictation' || !readout.value.trim();
    submit.innerHTML = item.type === 'Speaking' ? 'Next phrase <span>→</span>' : item.type === 'Dictation' ? 'Check answer <span>→</span>' : 'Check answer <span>→</span>';
    if (item.type !== 'Dictation' && item.type !== 'Speaking' && item.type !== 'ReadIt') {
      shuffle(item.choices).forEach((choice, i) => {
        const option = document.createElement('button'); option.type = 'button'; option.className = 'choice-option';
        const label = document.createElement('span'); label.className = 'choice-letter'; label.textContent = 'ABCD'[i];
        const text = document.createElement('span'); text.textContent = choice;
        option.append(label, text);
        option.addEventListener('click', () => {
          if (checked) return;
          selected = choice;
          choiceList.querySelectorAll('.choice-option').forEach(node => node.classList.toggle('selected', node === option));
          submit.disabled = false;
        });
        choiceList.append(option);
      });
    }
  }

  function finishSpeakingPractice(message) {
    if (checked) return;
    checked = true;
    score += 1;
    document.querySelector('#speech-feedback').textContent = message;
    document.querySelector('#record-speech').disabled = true;
    document.querySelector('#mark-spoken').disabled = true;
    document.querySelector('#footer-hint').textContent = 'Phrase completed. Continue when ready.';
    const submit = document.querySelector('#submit-answer');
    submit.disabled = false;
    submit.innerHTML = position === examQuestions.length - 1 ? 'See results <span>→</span>' : 'Next phrase <span>→</span>';
  }

  function recordSpeakingPractice() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const feedback = document.querySelector('#speech-feedback');
    if (!Recognition) {
      feedback.textContent = 'Voice checking is not supported in this browser. Listen and repeat, then select “I practiced this phrase.”';
      return;
    }
    const recognition = new Recognition();
    recognition.lang = 'ko-KR';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    const button = document.querySelector('#record-speech');
    button.classList.add('recording');
    button.textContent = 'Listening…';
    feedback.textContent = 'Speak the Korean response now.';
    recognition.onresult = event => {
      const heard = event.results[0][0].transcript;
      const normalize = text => text.normalize('NFC').replace(/[\s.,!?，。！？]/g, '');
      if (normalize(heard) === normalize(examQuestions[position].response)) {
        finishSpeakingPractice(`Great pronunciation! I heard: ${heard}`);
      } else {
        feedback.textContent = `I heard “${heard}”. Listen once more and try again, or mark it as practiced.`;
      }
    };
    recognition.onerror = () => { feedback.textContent = 'Microphone access was unavailable. You can still repeat the phrase and mark it as practiced.'; };
    recognition.onend = () => { button.classList.remove('recording'); button.textContent = '🎙 Record your voice'; };
    try { recognition.start(); }
    catch { button.classList.remove('recording'); button.textContent = '🎙 Record your voice'; feedback.textContent = 'Could not start voice input. You can still repeat the phrase and mark it as practiced.'; }
  }

  document.querySelector('#record-speech').addEventListener('click', recordSpeakingPractice);
  document.querySelector('#mark-spoken').addEventListener('click', () => finishSpeakingPractice('Phrase marked as practiced. Keep working on the rhythm and sounds.'));

  function beginReadAloud() {
    if (activeMode !== 'ReadIt' || checked || readIsHeld) return;
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const feedback = document.querySelector('#read-aloud-feedback');
    const button = document.querySelector('#hold-to-read');
    if (!Recognition) {
      feedback.classList.add('error');
      feedback.textContent = 'Speech recognition is not available in this browser. Try this mode in a supported browser and allow microphone access.';
      return;
    }
    readTranscript = '';
    readError = '';
    readSessionText = '';
    readIsHeld = true;
    feedback.classList.remove('error', 'success');
    button.classList.add('recording');
    button.setAttribute('aria-pressed', 'true');
    document.querySelector('#hold-label').textContent = 'Connecting…';

    const startRecognitionSession = () => {
      if (!readIsHeld) return;
      const recognition = new Recognition();
      readRecognition = recognition;
      readSessionText = '';
      recognition.lang = 'ko-KR';
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      recognition.onstart = () => {
        document.querySelector('#hold-label').textContent = 'Listening…';
        feedback.textContent = 'Keep holding and read the full sentence aloud.';
      };
      recognition.onresult = event => {
        readSessionText = Array.from(event.results).map(result => result[0].transcript).join('');
        const liveText = `${readTranscript}${readTranscript && readSessionText ? ' ' : ''}${readSessionText}`.trim();
        if (liveText) feedback.textContent = `I hear: ${liveText}`;
      };
      recognition.onerror = event => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed' || event.error === 'audio-capture') {
          readError = event.error === 'not-allowed' || event.error === 'service-not-allowed'
            ? 'Microphone access is blocked. Allow microphone access, then try again.'
            : 'No microphone was found. Check your microphone and try again.';
          readIsHeld = false;
          feedback.classList.add('error');
        } else if (event.error !== 'no-speech') {
          readError = event.error === 'network'
            ? 'Speech recognition lost its connection. Check your connection, then try again.'
            : 'Speech recognition stopped. Please hold the mic and try again.';
          readIsHeld = false;
          feedback.classList.add('error');
        }
      };
      recognition.onend = () => {
        if (readRecognition !== recognition) return;
        readRecognition = null;
        if (readSessionText.trim()) readTranscript += `${readTranscript ? ' ' : ''}${readSessionText.trim()}`;
        if (readIsHeld) {
          document.querySelector('#hold-label').textContent = 'Listening…';
          if (!readError) feedback.textContent = 'Still holding — keep reading. Reconnecting…';
          readRestartTimer = window.setTimeout(() => {
            readRestartTimer = null;
            startRecognitionSession();
          }, 180);
          return;
        }
        button.classList.remove('recording');
        button.setAttribute('aria-pressed', 'false');
        document.querySelector('#hold-label').textContent = 'Hold to read';
        if (readTranscript.trim()) evaluateReadAloud(readTranscript);
        else { feedback.classList.add('error'); feedback.textContent = readError || 'I did not catch the sentence. Hold the mic and try again.'; }
      };
      try { recognition.start(); }
      catch {
        if (readRecognition === recognition) readRecognition = null;
        readIsHeld = false;
        button.classList.remove('recording');
        button.setAttribute('aria-pressed', 'false');
        document.querySelector('#hold-label').textContent = 'Hold to read';
        feedback.classList.add('error');
        feedback.textContent = 'Could not start microphone input. Check microphone access and try again.';
      }
    };
    startRecognitionSession();
  }

  function endReadAloud() {
    if (!readIsHeld && !readRecognition) return;
    readIsHeld = false;
    if (readRestartTimer) {
      window.clearTimeout(readRestartTimer);
      readRestartTimer = null;
    }
    if (!readRecognition) {
      const button = document.querySelector('#hold-to-read');
      const feedback = document.querySelector('#read-aloud-feedback');
      button.classList.remove('recording');
      button.setAttribute('aria-pressed', 'false');
      document.querySelector('#hold-label').textContent = 'Hold to read';
      if (readTranscript.trim()) evaluateReadAloud(readTranscript);
      else { feedback.classList.add('error'); feedback.textContent = readError || 'I did not catch the sentence. Hold the mic and try again.'; }
      return;
    }
    try { readRecognition.stop(); } catch { /* The recognition session may already have ended. */ }
  }

  function evaluateReadAloud(transcript) {
    const normalize = text => text.normalize('NFC').replace(/[\s.,!?，。！？]/g, '');
    const feedback = document.querySelector('#read-aloud-feedback');
    const button = document.querySelector('#hold-to-read');
    if (normalize(transcript) !== normalize(examQuestions[position].sentence)) {
      feedback.classList.remove('success');
      feedback.classList.add('error');
      feedback.textContent = readError || 'Not quite. Try reading the same sentence again.';
      return;
    }
    checked = true;
    score += 1;
    button.disabled = true;
    button.classList.add('read-correct');
    feedback.classList.remove('error');
    feedback.classList.add('success');
    feedback.textContent = 'Great reading! Moving to the next sentence…';
    window.setTimeout(() => {
      button.classList.remove('read-correct');
      position += 1;
      if (position >= examQuestions.length) finish();
      else renderQuestion();
    }, 750);
  }

  const holdButton = document.querySelector('#hold-to-read');
  holdButton.addEventListener('pointerdown', event => {
    event.preventDefault();
    try { holdButton.setPointerCapture(event.pointerId); } catch { /* Pointer capture is optional. */ }
    beginReadAloud();
  });
  holdButton.addEventListener('pointerup', endReadAloud);
  holdButton.addEventListener('pointercancel', endReadAloud);
  holdButton.addEventListener('lostpointercapture', endReadAloud);

  document.addEventListener('keydown', event => {
    const questionView = document.querySelector('#question-view');
    const target = event.target;
    const isTextEntry = target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
    if (activeMode === 'ReadIt' && !questionView.hidden && event.code === 'Space' && !isTextEntry) {
      event.preventDefault();
      if (!event.repeat) beginReadAloud();
      return;
    }
    if (event.key !== 'Enter' || event.repeat || questionView.hidden || event.isComposing || event.shiftKey) return;
    if (target instanceof HTMLElement && target.closest('#hold-to-read, #record-speech, #mark-spoken, #play-audio, .hangul-key, #space-key, #backspace-key, #clear-key, #exit-exam, #submit-answer')) return;
    const submit = document.querySelector('#submit-answer');
    if (!submit.hidden && !submit.disabled) {
      event.preventDefault();
      submit.click();
    }
  });
  document.addEventListener('keyup', event => {
    if (event.code === 'Space' && activeMode === 'ReadIt' && !document.querySelector('#question-view').hidden) endReadAloud();
  });

  function playFeedback(correct) {
    const AudioContextType = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextType) return;
    try {
      audioContext ||= new AudioContextType();
      if (audioContext.state === 'suspended') audioContext.resume();
      const now = audioContext.currentTime;
      (correct ? [660, 880] : [280, 210]).forEach((frequency, i) => {
        const oscillator = audioContext.createOscillator(); const gain = audioContext.createGain(); const at = now + i * 0.1;
        oscillator.type = correct ? 'sine' : 'triangle'; oscillator.frequency.setValueAtTime(frequency, at);
        gain.gain.setValueAtTime(0.0001, at); gain.gain.exponentialRampToValueAtTime(0.04, at + 0.02); gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.15);
        oscillator.connect(gain); gain.connect(audioContext.destination); oscillator.start(at); oscillator.stop(at + 0.16);
      });
    } catch { /* Visual feedback remains available without audio. */ }
  }

  function checkAnswer() {
    const item = examQuestions[position];
    if (checked) {
      position += 1;
      if (position >= examQuestions.length) finish(); else renderQuestion();
      return;
    }
    let correct = false;
    const choiceList = document.querySelector('#choice-list');
    const submit = document.querySelector('#submit-answer');
    if (item.type === 'Dictation') {
      const normalize = text => text.normalize('NFC').trim().replace(/[.,!?，。！？\s]/g, '');
      correct = normalize(readout.value) === normalize(item.expected);
      readout.disabled = true;
    } else {
      if (selected === null) return;
      correct = selected === item.choices[item.answer];
      [...choiceList.children].forEach(option => {
        const choice = option.lastElementChild.textContent;
        option.disabled = true;
        if (choice === selected) option.classList.add(correct ? 'correct' : 'incorrect');
        if (!correct && choice === item.choices[item.answer]) option.classList.add('correct');
      });
    }
    checked = true;
    if (correct) score += 1;
    else mistakes.push({ title: item.title, answer: item.type === 'Dictation' ? item.expected : item.choices[item.answer], explanation: item.explanation });
    playFeedback(correct);
    const feedback = document.querySelector('#answer-feedback');
    feedback.hidden = false;
    feedback.classList.toggle('wrong', !correct);
    feedback.textContent = correct ? `Correct. ${item.explanation}` : `Not quite. Correct answer: “${item.type === 'Dictation' ? item.expected : item.choices[item.answer]}”. ${item.explanation}`;
    document.querySelector('#footer-hint').textContent = correct ? 'Well done!' : 'Review the answer, then continue.';
    submit.disabled = false;
    submit.innerHTML = position === examQuestions.length - 1 ? 'See results <span>→</span>' : 'Next question <span>→</span>';
  }

  function finish() {
    const percent = Math.round(score / examQuestions.length * 100);
    show('result');
    document.querySelector('#score-value').textContent = `${score} / ${examQuestions.length}`;
    document.querySelector('#score-percent').textContent = `${percent}%`;
    document.querySelector('#score-label').textContent = activeMode === 'Speaking' ? 'Phrases practiced' : activeMode === 'ReadIt' ? 'Sentences read' : 'Correct';
    document.querySelector('#percent-label').textContent = activeMode === 'Speaking' || activeMode === 'ReadIt' ? 'Completion' : 'Score';
    document.querySelector('#score-level').textContent = activeMode === 'Speaking' ? 'Pronunciation practice' : activeMode === 'ReadIt' ? 'Reading practice' : percent >= 85 ? 'Excellent' : percent >= 65 ? 'Good progress' : 'Keep practicing';
    document.querySelector('#result-title').textContent = activeMode === 'Speaking' ? 'Great speaking practice!' : activeMode === 'ReadIt' ? 'Reading set complete!' : percent >= 85 ? 'Excellent work!' : 'Practice complete!';
    document.querySelector('#result-message').textContent = activeMode === 'Speaking'
      ? `You practiced ${score} of ${examQuestions.length} responses. Repeat the phrases again whenever you want to work on your pronunciation.`
      : activeMode === 'ReadIt'
        ? `You read all ${score} of ${examQuestions.length} sentences aloud. Keep practicing to build a smoother, more confident reading voice.`
        : `You answered ${score} of ${examQuestions.length} questions correctly. Review any missed answers below and keep building your Korean skills.`;
    const review = document.querySelector('#mistake-review'); const list = document.querySelector('#mistake-list');
    list.replaceChildren(); review.hidden = mistakes.length === 0 || activeMode === 'Speaking' || activeMode === 'ReadIt';
    mistakes.forEach(item => {
      const entry = document.createElement('div'); entry.className = 'mistake-item';
      const heading = document.createElement('strong'); heading.textContent = item.title;
      const answer = document.createElement('span'); answer.textContent = `Correct answer: ${item.answer}`;
      const explanation = document.createElement('div'); explanation.textContent = item.explanation;
      entry.append(heading, answer, explanation); list.append(entry);
    });
    try {
      const saved = JSON.parse(localStorage.getItem('hangeul-learning-data')) || {};
      localStorage.setItem('hangeul-learning-data', JSON.stringify({ ...saved, intermediatePractice: { mode: activeMode, score, total: examQuestions.length, percent, completedAt: new Date().toISOString() } }));
    } catch { /* Keep the result visible even without local storage. */ }
  }

  function startExam(mode = activeMode) {
    activeMode = mode;
    const allQuestions = [...questions, ...extraQuestions];
    const modeQuestions = activeMode === 'Speaking' ? speakingQuestions : activeMode === 'ReadIt' ? readItSentences : allQuestions.filter(item => item.type === activeMode);
    examQuestions = shuffle(modeQuestions.map(item => {
      if (!item.choices) return { ...item };
      const answers = shuffle(item.choices.map((choice, index) => ({ choice, correct: index === item.answer })));
      return { ...item, choices: answers.map(answer => answer.choice), answer: answers.findIndex(answer => answer.correct) };
    }));
    position = 0; score = 0; mistakes = [];
    show('question');
    renderQuestion();
  }

  document.querySelectorAll('.mode-option').forEach(button => button.addEventListener('click', () => startExam(button.dataset.mode)));
  document.querySelector('#try-again').addEventListener('click', () => startExam(activeMode));
  document.querySelector('#exit-exam').addEventListener('click', () => show('start'));
  document.querySelector('#submit-answer').addEventListener('click', checkAnswer);
})();
