/* Blueskies Korean Study — Korean Numbers & Counters (free web tool 02)
   Vanilla JS, no dependencies. */
(function () {
  'use strict';

  var LINKS = {
    sheet: 'https://blueskies34.gumroad.com/l/korean-numbers-counters',
    sample: 'https://blueskies34.gumroad.com/l/korean-numbers-counters-free-sample',
    store: 'https://blueskies34.gumroad.com'
  };

  /* ------------------------------------------------------------------ */
  /* Korean number engines                                               */
  /* ------------------------------------------------------------------ */

  var SINO_D = ['영', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  var NAT_D = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'];
  var NAT_T = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'];
  var NAT_ATTR_D = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉'];
  var MONTHS = ['', '일월', '이월', '삼월', '사월', '오월', '유월', '칠월', '팔월', '구월', '시월', '십일월', '십이월'];

  function sinoGroup(n) {
    var s = '';
    var th = Math.floor(n / 1000), h = Math.floor((n % 1000) / 100), t = Math.floor((n % 100) / 10), o = n % 10;
    if (th === 1) s += '천'; else if (th > 1) s += SINO_D[th] + '천';
    if (h === 1) s += '백'; else if (h > 1) s += SINO_D[h] + '백';
    if (t === 1) s += '십'; else if (t > 1) s += SINO_D[t] + '십';
    if (o > 0) s += SINO_D[o];
    return s;
  }

  // 0 – 99,999. 10,000 = 만 (not 일만); groups after 만 take a space: 이만 오천.
  function sino(n) {
    if (n === 0) return '영';
    var man = Math.floor(n / 10000), rest = n % 10000;
    var s = '';
    if (man === 1) s = '만'; else if (man > 1) s = SINO_D[man] + '만';
    if (rest > 0) s += (man > 0 ? ' ' : '') + sinoGroup(rest);
    return s;
  }

  // 1 – 99, standalone (하나, 둘, 셋 …)
  function native(n) {
    if (n < 1 || n > 99) return null;
    var t = Math.floor(n / 10), o = n % 10;
    return NAT_T[t] + (o ? NAT_D[o] : '');
  }

  // 1 – 99, determiner form before a counter (한, 두, 세, 네, 스무 …)
  function nativeAttr(n) {
    if (n < 1 || n > 99) return null;
    var t = Math.floor(n / 10), o = n % 10;
    if (n === 20) return '스무';
    return NAT_T[t] + (o ? NAT_ATTR_D[o] : '');
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function comma(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------ */
  /* Counters (converter)                                                */
  /* ------------------------------------------------------------------ */

  var COUNTERS = [
    { ko: '개', word: '사과', desc: { en: 'general objects — the default counter', ja: '物全般の基本の助数詞', es: 'objetos en general: el contador por defecto' }, gloss: { en: '{n} apples', ja: 'りんご{n}個', es: '{n} manzanas' } },
    { ko: '명', word: '학생', desc: { en: 'people (honorific: 분)', ja: '人（丁寧：분）', es: 'personas (honorífico: 분)' }, gloss: { en: '{n} students', ja: '学生{n}人', es: '{n} estudiantes' } },
    { ko: '잔', word: '커피', desc: { en: 'cups and glasses', ja: '杯・グラス', es: 'tazas y vasos' }, gloss: { en: '{n} cups of coffee', ja: 'コーヒー{n}杯', es: '{n} tazas de café' } },
    { ko: '마리', word: '고양이', desc: { en: 'animals', ja: '動物', es: 'animales' }, gloss: { en: '{n} cats', ja: '猫{n}匹', es: '{n} gatos' } },
    { ko: '병', word: '맥주', desc: { en: 'bottles', ja: 'びん・ボトル', es: 'botellas' }, gloss: { en: '{n} bottles of beer', ja: 'ビール{n}本', es: '{n} botellas de cerveza' } },
    { ko: '권', word: '책', desc: { en: 'books', ja: '本', es: 'libros' }, gloss: { en: '{n} books', ja: '本{n}冊', es: '{n} libros' } },
    { ko: '장', word: '표', desc: { en: 'flat sheets: paper, tickets, photos', ja: '薄いもの（紙・チケット・写真）', es: 'cosas planas: papel, entradas, fotos' }, gloss: { en: '{n} tickets', ja: 'チケット{n}枚', es: '{n} entradas' } },
    { ko: '대', word: '자동차', desc: { en: 'vehicles and machines', ja: '乗り物・機械', es: 'vehículos y máquinas' }, gloss: { en: '{n} cars', ja: '車{n}台', es: '{n} coches' } },
    { ko: '층', word: '3층', desc: { en: 'floors — Sino-Korean (일 층, 이 층)', ja: '階 — 漢字語数詞（일 층）', es: 'pisos — sino-coreano (일 층)' }, gloss: null },
    { ko: '번', word: '3번', desc: { en: 'number labels use Sino (삼 번); “times” uses native (세 번)', ja: '番号は漢字語（삼 번）、回数は固有語（세 번）', es: 'los números de rótulo usan sino (삼 번); «veces» usa nativo (세 번)' }, gloss: null }
  ];

  /* ------------------------------------------------------------------ */
  /* i18n                                                                */
  /* ------------------------------------------------------------------ */

  var I18N = {
    en: {
      brandSub: 'Korean Numbers & Counters',
      navKiosk: '← Café Kiosk',
      navSound: 'Sound',
      navKiip: 'KIIP CBT',
      heroKicker: 'FREE WEB TOOL · 02',
      heroTitle: 'Korean Numbers & Counters',
      heroLead: 'Koreans count with two number systems — one for people, hours and objects, one for money, minutes, dates and floors. Type a number and see how it really sounds.',
      ruleNativeLabel: 'Native · 고유어', ruleNativeText: 'people · hours · things',
      ruleSinoLabel: 'Sino · 한자어', ruleSinoText: 'money · minutes · dates · floors',
      convKicker: '01 — CONVERTER',
      convTitle: 'Type a number',
      numRange: '0 – 99,999',
      quickLabel: 'Quick picks',
      lblNative: 'Native number',
      lblSino: 'Sino-Korean number',
      lblCounter: 'With a counter',
      counterSub: '단위 명사 · 10 everyday counters',
      lblMoney: 'Money',
      lblAge: 'Age',
      lblMonth: 'Month',
      nativeAttr: 'Before a counter: ',
      nativeNone100: 'Native numbers stop at 99.',
      nativeNone0: '0 has no native form.',
      noteSino: 'Also used for money, minutes, dates, floors and phone numbers.',
      noteMoneyHtml: 'Ten thousands group with 만 — 25,000 = <b>이만 오천 원</b>. 10,000 = 만 원, 12,500 = 만 이천오백 원.',
      ageFormal: 'formal · legal',
      noteAge: '살 takes native numbers (스무 살); 세 is the Sino-Korean form (만 20세).',
      noteMonthHtml: 'The only two irregular months: <b>6월 = 유월</b> · <b>10월 = 시월</b>.',
      noteMonthOut: 'Months run from 1 to 12.',
      monthBadge: 'IRREGULAR',
      counterNote100: 'From 100 up, counters switch to Sino-Korean numbers.',
      floorEg: '1층 = 일 층 (not 한 층)',
      timesLine: '“{n} times” — 횟수',
      timeKicker: '02 — TELLING TIME',
      timeTitle: '시 + 분',
      timeLead: 'Hours take native numbers, minutes take Sino-Korean — both in one breath.',
      hourLabel: 'Hour', minuteLabel: 'Minute',
      timePresetsLabel: 'Try',
      timeNote: '시 = native (세 시) · 분 = Sino-Korean (이십오 분)',
      timeOnHour: 'on the hour · 정각',
      timeHalf: '30 minutes = 반 — also {x}',
      notesKicker: 'FIELD NOTES',
      notesTitle: 'Four traps to remember',
      notes: [
        { ko: '3:25 = 세 시 이십오 분', txt: 'The hour takes native numbers; the minute takes Sino-Korean.' },
        { ko: '20살 = 스무 살', txt: '스물 becomes 스무 before a counter.' },
        { ko: '6월 = 유월 · 10월 = 시월', txt: 'The only two irregular months.' },
        { ko: '10,000원 = 만 원', txt: 'Everyday prices drop the 일: 만 원, not 일만 원.' }
      ],
      quizKicker: '03 — SPEED QUIZ',
      quizTitle: '10-second speed quiz',
      quizLead: '5 random questions. 10 seconds each. How many can you get right?',
      quizStart: 'Start the quiz',
      quizStartMeta: '5 questions · 10 seconds each',
      quizQuestionOf: 'Question {i} of {n}',
      quizScoreLabel: 'Score',
      quizCorrect: 'Correct',
      quizWrong: 'Not quite',
      quizTimeUp: 'Time’s up',
      quizAnswerWas: 'Answer: {a}',
      quizNext: 'Next →',
      quizSeeResult: 'See result →',
      quizRetry: 'Try again',
      quizResultLabel: 'YOUR SCORE',
      badge5: 'Numbers Master', badge5sub: 'Both number systems, no hesitation.',
      badge34: 'Almost there', badge34sub: 'Review the traps in the converter and go again.',
      badge02: 'Keep practicing', badge02sub: 'Read the tiles above, then run the quiz again.',
      quizResultCtaLabel: 'Want the whole chart?',
      quizResultCtaPaid: 'Get the $3.99 cheat sheet →',
      quizResultCtaFree: 'Free 5-page sample',
      ctaKicker: 'CHEAT SHEET',
      ctaTitle: 'The whole system, on one page.',
      ctaBody: 'Korean Numbers & Counters — 24-Page Master Cheat Sheet (A4 PDF): native vs Sino-Korean side by side, telling time, dates (유월 · 시월), age 살 vs 세, money, 24 counters, the 12 traps, and 51 practice questions with answers.',
      ctaPaidTag: 'PAID · $3.99 · 24-PAGE PDF',
      ctaPaidTitle: 'Korean Numbers & Counters — Master Cheat Sheet',
      ctaPaidDesc: '24 A4 pages · 24 counters · 4 practice sets · answer key · tear-out one-page chart.',
      ctaPaidBtn: 'Get the cheat sheet →',
      ctaFreeTag: 'FREE · 5-PAGE SAMPLE',
      ctaFreeTitle: 'Numbers & Counters — Free Sample',
      ctaFreeDesc: 'Native vs Sino-Korean, telling time, and a taste of the counter tables.',
      ctaFreeBtn: 'Download the free sample →',
      ctaExtraLabel: 'All products:',
      footerNote: 'Free practice · No account needed',
      footerKiosk: '☕ Café Kiosk Simulator',
      footerSound: 'Pronunciation Converter',
      footerKiip: 'KIIP CBT Practice',
      footerStore: 'Gumroad store'
    },
    ja: {
      brandSub: '韓国語の数字と助数詞',
      navKiosk: '← カフェ キオスク',
      navSound: '発音',
      navKiip: 'KIIP CBT',
      heroKicker: '無料 WEB ツール · 02',
      heroTitle: '韓国語の数字と助数詞',
      heroLead: '韓国語の数え方は2種類あります。人・時間・ものを数える固有数詞と、お金・分・日付・階に使う漢字語数詞。数字を入れると、実際の言い方がすぐ分かります。',
      ruleNativeLabel: '固有数詞 · 고유어', ruleNativeText: '人・時間・もの',
      ruleSinoLabel: '漢字語数詞 · 한자어', ruleSinoText: 'お金・分・日付・階',
      convKicker: '01 — 変換',
      convTitle: '数字を入力',
      numRange: '0 – 99,999',
      quickLabel: 'クイック入力',
      lblNative: '固有数詞',
      lblSino: '漢字語数詞',
      lblCounter: '助数詞をつける',
      counterSub: '단위 명사 · よく使う10の助数詞',
      lblMoney: 'お金',
      lblAge: '年齢',
      lblMonth: '月',
      nativeAttr: '助数詞の前：',
      nativeNone100: '固有数詞は99までです。',
      nativeNone0: '0には固有数詞がありません。',
      noteSino: 'お金・分・日付・階・電話番号にも使います。',
      noteMoneyHtml: '1万は「만」でまとめます — 25,000 = <b>이만 오천 원</b>。10,000 = 만 원、12,500 = 만 이천오백 원。',
      ageFormal: '改まった形・法的',
      noteAge: '「살」は固有数詞（스무 살）、「세」は漢字語数詞（만 20세）。',
      noteMonthHtml: '不規則な月は2つだけ：<b>6월 = 유월</b> · <b>10월 = 시월</b>。',
      noteMonthOut: '月は1〜12です。',
      monthBadge: '不規則',
      counterNote100: '100以上は漢字語数詞に変わります。',
      floorEg: '1층 = 일 층（「한 층」は誤り）',
      timesLine: '「{n}回」— 回数',
      timeKicker: '02 — 時刻の読み方',
      timeTitle: '시 + 분',
      timeLead: '「時」は固有数詞、「分」は漢字語数詞。1つの時刻で2つの数え方が混ざります。',
      hourLabel: '時', minuteLabel: '分',
      timePresetsLabel: '例',
      timeNote: '시 = 固有数詞（세 시）· 분 = 漢字語数詞（이십오 분）',
      timeOnHour: 'ちょうど · 정각',
      timeHalf: '30分は「반」— {x} とも言います',
      notesKicker: 'FIELD NOTES',
      notesTitle: '覚えておきたい4つの落とし穴',
      notes: [
        { ko: '3:25 = 세 시 이십오 분', txt: '時は固有数詞、分は漢字語数詞。' },
        { ko: '20살 = 스무 살', txt: '助数詞の前で「스물」→「스무」。' },
        { ko: '6월 = 유월 · 10월 = 시월', txt: '不規則な月はこの2つだけ。' },
        { ko: '10,000원 = 만 원', txt: 'ふだんの値段は「일」を省いて「만 원」。' }
      ],
      quizKicker: '03 — スピードクイズ',
      quizTitle: '10秒スピードクイズ',
      quizLead: 'ランダム5問、1問10秒。何問正解できる？',
      quizStart: 'クイズを始める',
      quizStartMeta: '全5問 · 1問10秒',
      quizQuestionOf: '第{i}問 / {n}',
      quizScoreLabel: '正解',
      quizCorrect: '正解！',
      quizWrong: '惜しい',
      quizTimeUp: '時間切れ',
      quizAnswerWas: '正解：{a}',
      quizNext: '次へ →',
      quizSeeResult: '結果を見る →',
      quizRetry: 'もう一度',
      quizResultLabel: 'スコア',
      badge5: '数字マスター', badge5sub: '2つの数体系を迷わず使いこなせます。',
      badge34: 'あと一歩', badge34sub: '変換タブの落とし穴を見直してもう一度。',
      badge02: 'もう一度チャレンジ', badge02sub: '上の変換タイルを読んでから再挑戦。',
      quizResultCtaLabel: '全体を1枚にまとめたい？',
      quizResultCtaPaid: '$3.99 チートシートを見る →',
      quizResultCtaFree: '無料サンプル5ページ',
      ctaKicker: 'チートシート',
      ctaTitle: '全体を、1枚に。',
      ctaBody: 'Korean Numbers & Counters — 24ページ マスター・チートシート（A4 PDF）：固有数詞と漢字語数詞の対照、時刻、日付（유월 · 시월）、年齢の살と세、お金、24の助数詞、12の落とし穴、練習51問と解答付き。',
      ctaPaidTag: '有料 · $3.99 · 24ページ PDF',
      ctaPaidTitle: 'Korean Numbers & Counters — Master Cheat Sheet',
      ctaPaidDesc: 'A4 24ページ · 助数詞24 · 練習4セット · 解答 · 切り離せる1ページ早見表。',
      ctaPaidBtn: 'チートシートを購入 →',
      ctaFreeTag: '無料 · 5ページ サンプル',
      ctaFreeTitle: 'Numbers & Counters — Free Sample',
      ctaFreeDesc: '固有数詞と漢字語数詞の比較、時刻の読み方、助数詞表のお試し。',
      ctaFreeBtn: '無料サンプルをダウンロード →',
      ctaExtraLabel: 'すべての商品：',
      footerNote: '無料で練習 · 登録不要',
      footerKiosk: '☕ カフェ キオスク',
      footerSound: '発音コンバーター',
      footerKiip: 'KIIP CBT 模擬試験',
      footerStore: 'Gumroad ストア'
    },
    es: {
      brandSub: 'Números y contadores',
      navKiosk: '← Kiosco de café',
      navSound: 'Pronunciación',
      navKiip: 'KIIP CBT',
      heroKicker: 'HERRAMIENTA WEB GRATIS · 02',
      heroTitle: 'Números y contadores en coreano',
      heroLead: 'En coreano se cuentan dos sistemas: uno para personas, horas y objetos, y otro para dinero, minutos, fechas y pisos. Escribe un número y mira cómo se dice de verdad.',
      ruleNativeLabel: 'Nativo · 고유어', ruleNativeText: 'personas · horas · cosas',
      ruleSinoLabel: 'Sino · 한자어', ruleSinoText: 'dinero · minutos · fechas · pisos',
      convKicker: '01 — CONVERSOR',
      convTitle: 'Escribe un número',
      numRange: '0 – 99,999',
      quickLabel: 'Atajos',
      lblNative: 'Número nativo',
      lblSino: 'Número sino-coreano',
      lblCounter: 'Con un contador',
      counterSub: '단위 명사 · 10 contadores de uso diario',
      lblMoney: 'Dinero',
      lblAge: 'Edad',
      lblMonth: 'Mes',
      nativeAttr: 'Ante un contador: ',
      nativeNone100: 'Los números nativos llegan hasta 99.',
      nativeNone0: 'El 0 no tiene forma nativa.',
      noteSino: 'También se usa para dinero, minutos, fechas, pisos y teléfonos.',
      noteMoneyHtml: 'Las decenas de mil se agrupan con 만 — 25,000 = <b>이만 오천 원</b>. 10,000 = 만 원, 12,500 = 만 이천오백 원.',
      ageFormal: 'formal · legal',
      noteAge: '살 usa números nativos (스무 살); 세 es la forma sino-coreana (만 20세).',
      noteMonthHtml: 'Solo dos meses irregulares: <b>6월 = 유월</b> · <b>10월 = 시월</b>.',
      noteMonthOut: 'Los meses van del 1 al 12.',
      monthBadge: 'IRREGULAR',
      counterNote100: 'Desde 100 se usan los números sino-coreanos.',
      floorEg: '1층 = 일 층 (no 한 층)',
      timesLine: '«{n} veces» — veces',
      timeKicker: '02 — LA HORA',
      timeTitle: '시 + 분',
      timeLead: 'Las horas usan números nativos y los minutos, sino-coreanos: los dos en la misma frase.',
      hourLabel: 'Hora', minuteLabel: 'Minuto',
      timePresetsLabel: 'Prueba',
      timeNote: '시 = nativo (세 시) · 분 = sino-coreano (이십오 분)',
      timeOnHour: 'en punto · 정각',
      timeHalf: '30 minutos = 반 — también {x}',
      notesKicker: 'FIELD NOTES',
      notesTitle: 'Cuatro trampas que recordar',
      notes: [
        { ko: '3:25 = 세 시 이십오 분', txt: 'La hora usa números nativos; el minuto, sino-coreanos.' },
        { ko: '20살 = 스무 살', txt: 'Ante un contador, 스물 se convierte en 스무.' },
        { ko: '6월 = 유월 · 10월 = 시월', txt: 'Los dos únicos meses irregulares.' },
        { ko: '10,000원 = 만 원', txt: 'En los precios cotidianos se omite 일: 만 원, no 일만 원.' }
      ],
      quizKicker: '03 — QUIZ RÁPIDO',
      quizTitle: 'Quiz rápido de 10 segundos',
      quizLead: '5 preguntas al azar. 10 segundos cada una. ¿Cuántas aciertas?',
      quizStart: 'Empezar el quiz',
      quizStartMeta: '5 preguntas · 10 segundos cada una',
      quizQuestionOf: 'Pregunta {i} de {n}',
      quizScoreLabel: 'Aciertos',
      quizCorrect: '¡Correcto!',
      quizWrong: 'Casi',
      quizTimeUp: 'Se acabó el tiempo',
      quizAnswerWas: 'Respuesta: {a}',
      quizNext: 'Siguiente →',
      quizSeeResult: 'Ver resultado →',
      quizRetry: 'Intentar de nuevo',
      quizResultLabel: 'TU PUNTAJE',
      badge5: 'Maestro de los números', badge5sub: 'Los dos sistemas, sin dudar.',
      badge34: 'Casi lo tienes', badge34sub: 'Repasa las trampas en el conversor y vuelve a intentarlo.',
      badge02: 'Sigue practicando', badge02sub: 'Lee los recuadros de arriba y repite el quiz.',
      quizResultCtaLabel: '¿Quieres toda la tabla?',
      quizResultCtaPaid: 'Ver la hoja de $3.99 →',
      quizResultCtaFree: 'Muestra gratis de 5 páginas',
      ctaKicker: 'HOJA DE RESUMEN',
      ctaTitle: 'Todo el sistema, en una página.',
      ctaBody: 'Korean Numbers & Counters — Master Cheat Sheet de 24 páginas (PDF A4): nativos y sino-coreanos lado a lado, la hora, fechas (유월 · 시월), edad 살 vs 세, dinero, 24 contadores, las 12 trampas y 51 ejercicios con respuestas.',
      ctaPaidTag: 'PAGO · $3.99 · PDF DE 24 PÁGINAS',
      ctaPaidTitle: 'Korean Numbers & Counters — Master Cheat Sheet',
      ctaPaidDesc: '24 páginas A4 · 24 contadores · 4 sets de práctica · respuestas · hoja resumen de una página.',
      ctaPaidBtn: 'Comprar la hoja de resumen →',
      ctaFreeTag: 'GRATIS · MUESTRA DE 5 PÁGINAS',
      ctaFreeTitle: 'Numbers & Counters — Free Sample',
      ctaFreeDesc: 'Nativo vs sino-coreano, la hora y una muestra de las tablas de contadores.',
      ctaFreeBtn: 'Descargar la muestra gratis →',
      ctaExtraLabel: 'Todos los productos:',
      footerNote: 'Práctica gratuita · Sin cuenta',
      footerKiosk: '☕ Kiosco de café',
      footerSound: 'Conversor de pronunciación',
      footerKiip: 'Simulacro KIIP CBT',
      footerStore: 'Tienda Gumroad'
    }
  };

  /* ------------------------------------------------------------------ */
  /* State                                                               */
  /* ------------------------------------------------------------------ */

  var state = {
    lang: 'en',
    n: 6,
    counterIndex: 0,
    hour: 3,
    min: 25,
    quiz: null
  };

  var QUICK = [1, 3, 6, 10, 20, 25, 57, 100, 25000];
  var TIME_PRESETS = [[3, 25], [7, 45], [12, 30], [9, 5]];

  function ui() { return I18N[state.lang]; }
  function $(id) { return document.getElementById(id); }

  /* ------------------------------------------------------------------ */
  /* Chrome (language-dependent static text)                             */
  /* ------------------------------------------------------------------ */

  function setText(id, text) {
    var el = $(id);
    if (el) el.textContent = text;
  }

  function renderChrome() {
    var t = ui();
    document.documentElement.lang = state.lang;
    document.title = t.heroTitle + ' — Blueskies Korean Study';

    setText('brandSub', t.brandSub);
    setText('navKiosk', t.navKiosk);
    setText('navSound', t.navSound);
    setText('navKiip', t.navKiip);
    setText('heroKicker', t.heroKicker);
    setText('heroTitle', t.heroTitle);
    setText('heroLead', t.heroLead);
    setText('ruleNativeLabel', t.ruleNativeLabel);
    setText('ruleNativeText', t.ruleNativeText);
    setText('ruleSinoLabel', t.ruleSinoLabel);
    setText('ruleSinoText', t.ruleSinoText);

    setText('convKicker', t.convKicker);
    setText('convTitle', t.convTitle);
    setText('numRange', t.numRange);
    setText('quickLabel', t.quickLabel);
    setText('lblNative', t.lblNative);
    setText('lblSino', t.lblSino);
    setText('lblCounter', t.lblCounter);
    setText('counterSub', t.counterSub);
    setText('lblMoney', t.lblMoney);
    setText('lblAge', t.lblAge);
    setText('lblMonth', t.lblMonth);
    setText('monthBadge', t.monthBadge);
    setText('noteSino', t.noteSino);
    $('noteMoney').innerHTML = t.noteMoneyHtml;

    setText('timeKicker', t.timeKicker);
    setText('timeTitle', t.timeTitle);
    setText('timeLead', t.timeLead);
    setText('hourLabel', t.hourLabel);
    setText('minuteLabel', t.minuteLabel);
    setText('timePresetsLabel', t.timePresetsLabel);
    setText('timeNote', t.timeNote);

    setText('quizKicker', t.quizKicker);
    setText('quizTitle', t.quizTitle);
    setText('notesKicker', t.notesKicker);
    setText('notesTitle', t.notesTitle);
    var notesHtml = '';
    for (var ni = 0; ni < t.notes.length; ni++) {
      notesHtml += '<li><div class="notes-ko">' + esc(t.notes[ni].ko) + '</div><div class="notes-txt">' + esc(t.notes[ni].txt) + '</div></li>';
    }
    $('notesList').innerHTML = notesHtml;

    setText('ctaKicker', t.ctaKicker);
    setText('ctaTitle', t.ctaTitle);
    setText('ctaBody', t.ctaBody);
    setText('ctaPaidTag', t.ctaPaidTag);
    setText('ctaPaidTitle', t.ctaPaidTitle);
    setText('ctaPaidDesc', t.ctaPaidDesc);
    setText('ctaPaidBtn', t.ctaPaidBtn);
    setText('ctaFreeTag', t.ctaFreeTag);
    setText('ctaFreeTitle', t.ctaFreeTitle);
    setText('ctaFreeDesc', t.ctaFreeDesc);
    setText('ctaFreeBtn', t.ctaFreeBtn);
    setText('ctaExtraLabel', t.ctaExtraLabel);

    setText('footerKiosk', t.footerKiosk);
    setText('footerSound', t.footerSound);
    setText('footerKiip', t.footerKiip);
    setText('footerStore', t.footerStore);
    setText('footerNote', t.footerNote);

    var langBtns = document.querySelectorAll('.lang-switch button');
    for (var i = 0; i < langBtns.length; i++) {
      var b = langBtns[i];
      var active = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    $('hourSel').setAttribute('aria-label', t.hourLabel);
    $('minSel').setAttribute('aria-label', t.minuteLabel);
    $('numInput').setAttribute('aria-label', t.convTitle + ' ' + t.numRange);
  }

  /* ------------------------------------------------------------------ */
  /* Converter                                                           */
  /* ------------------------------------------------------------------ */

  function buildQuickChips() {
    var html = '';
    for (var i = 0; i < QUICK.length; i++) {
      var n = QUICK[i];
      html += '<button type="button" class="chip-btn" data-quick="' + n + '">' + comma(n) + '</button>';
    }
    $('quickChips').innerHTML = html;

    var chtml = '';
    for (var j = 0; j < COUNTERS.length; j++) {
      chtml += '<button type="button" class="cchip" data-counter="' + j + '">' + COUNTERS[j].ko + '</button>';
    }
    $('counterChips').innerHTML = chtml;
  }

  function syncQuick() {
    var btns = $('quickChips').querySelectorAll('.chip-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', Number(btns[i].getAttribute('data-quick')) === state.n);
    }
  }

  function syncCounter() {
    var btns = $('counterChips').querySelectorAll('.cchip');
    for (var i = 0; i < btns.length; i++) {
      var on = i === state.counterIndex;
      btns[i].classList.toggle('active', on);
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function setMain(el, text, isNone) {
    el.textContent = text;
    el.classList.toggle('is-none', !!isNone);
  }

  function renderConverter() {
    var t = ui();
    var lang = state.lang;
    var n = state.n; // number or null

    syncQuick();
    syncCounter();

    /* Native */
    var outNative = $('outNative');
    var chips = $('nativeChips');
    var noteNative = $('noteNative');
    chips.innerHTML = '';
    noteNative.textContent = '';
    if (n === null) {
      setMain(outNative, '—', true);
    } else if (n === 0) {
      setMain(outNative, '—', true);
      noteNative.textContent = t.nativeNone0;
    } else if (n > 99) {
      setMain(outNative, '—', true);
      noteNative.textContent = t.nativeNone100;
    } else {
      var base = native(n), attr = nativeAttr(n);
      setMain(outNative, base, false);
      if (attr !== base) {
        chips.innerHTML = '<span class="chip-attr">' + esc(t.nativeAttr) + esc(attr) + '</span>';
      }
    }

    /* Sino */
    var outSino = $('outSino');
    if (n === null) setMain(outSino, '—', true);
    else setMain(outSino, sino(n), false);

    /* Counter */
    var c = COUNTERS[state.counterIndex];
    var outCounter = $('outCounter');
    var outCounterSecond = $('outCounterSecond');
    var outCounterNote = $('outCounterNote');
    outCounterSecond.textContent = '';
    outCounterNote.textContent = c.desc[lang];
    if (n === null) {
      setMain(outCounter, '—', true);
    } else if (c.ko === '층') {
      setMain(outCounter, n === 0 ? '영 층' : sino(n) + ' 층', false);
      outCounterSecond.textContent = t.floorEg;
    } else if (c.ko === '번') {
      setMain(outCounter, sino(n) + ' 번', false);
      if (n >= 1 && n <= 99) {
        outCounterSecond.textContent = nativeAttr(n) + ' 번 — ' + t.timesLine.replace('{n}', n);
      }
    } else if (n === 0) {
      setMain(outCounter, '영 ' + c.ko, false);
    } else if (n <= 99) {
      var phrase = nativeAttr(n) + ' ' + c.ko;
      setMain(outCounter, phrase, false);
      outCounterSecond.textContent = c.word + ' ' + phrase + ' — ' + c.gloss[lang].replace('{n}', comma(n));
    } else {
      var phrase2 = sino(n) + ' ' + c.ko;
      setMain(outCounter, phrase2, false);
      outCounterSecond.textContent = c.gloss[lang].replace('{n}', comma(n));
      outCounterNote.textContent = c.desc[lang] + '. ' + t.counterNote100;
    }

    /* Money */
    var outMoney = $('outMoney');
    if (n === null) setMain(outMoney, '—', true);
    else setMain(outMoney, sino(n) + ' 원', false);

    /* Age */
    var outAge = $('outAge');
    var outAgeSecond = $('outAgeSecond');
    outAgeSecond.textContent = '';
    if (n === null || n === 0) {
      setMain(outAge, '—', true);
    } else if (n <= 99) {
      setMain(outAge, nativeAttr(n) + ' 살', false);
      outAgeSecond.textContent = sino(n) + ' 세 · ' + t.ageFormal;
    } else {
      setMain(outAge, sino(n) + ' 살', false);
      outAgeSecond.textContent = sino(n) + ' 세 · ' + t.ageFormal;
    }
    setText('noteAge', t.noteAge);

    /* Month */
    var outMonth = $('outMonth');
    var badge = $('monthBadge');
    var noteMonth = $('noteMonth');
    if (n === null) {
      setMain(outMonth, '—', true);
      badge.hidden = true;
      noteMonth.innerHTML = t.noteMonthHtml;
    } else if (n >= 1 && n <= 12) {
      setMain(outMonth, MONTHS[n], false);
      badge.hidden = !(n === 6 || n === 10);
      noteMonth.innerHTML = t.noteMonthHtml;
    } else {
      setMain(outMonth, '—', true);
      badge.hidden = true;
      noteMonth.textContent = t.noteMonthOut;
    }
  }

  /* ------------------------------------------------------------------ */
  /* Time                                                                */
  /* ------------------------------------------------------------------ */

  function buildTimeSelects() {
    var h = '';
    for (var i = 1; i <= 12; i++) h += '<option value="' + i + '">' + i + '</option>';
    $('hourSel').innerHTML = h;
    var m = '';
    for (var j = 0; j < 60; j++) m += '<option value="' + j + '">' + pad2(j) + '</option>';
    $('minSel').innerHTML = m;

    var p = '';
    for (var k = 0; k < TIME_PRESETS.length; k++) {
      var hh = TIME_PRESETS[k][0], mm = TIME_PRESETS[k][1];
      p += '<button type="button" class="chip-btn" data-time="' + hh + ':' + mm + '">' + hh + ':' + pad2(mm) + '</button>';
    }
    $('timePresets').innerHTML = p;
  }

  function renderTime() {
    var t = ui();
    var h = state.hour, m = state.min;
    $('hourSel').value = String(h);
    $('minSel').value = String(m);

    var hourPart = nativeAttr(h) + ' 시';
    var main = hourPart;
    if (m > 0) main += ' ' + sino(m) + ' 분';
    $('timeOut').textContent = main;

    var extra = '';
    if (m === 0) extra = t.timeOnHour;
    else if (m === 30) extra = t.timeHalf.replace('{x}', hourPart + ' 반');
    $('timeExtra').textContent = extra;

    var btns = $('timePresets').querySelectorAll('.chip-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].getAttribute('data-time') === h + ':' + pad2(m));
    }
  }

  /* ------------------------------------------------------------------ */
  /* Quiz                                                                */
  /* ------------------------------------------------------------------ */

  var QUIZ_COUNTERS = [
    { ko: '개', word: '사과', en: '{n} apples', ja: 'りんご{n}個', es: '{n} manzanas' },
    { ko: '명', word: '학생', en: '{n} students', ja: '学生{n}人', es: '{n} estudiantes' },
    { ko: '잔', word: '커피', en: '{n} cups of coffee', ja: 'コーヒー{n}杯', es: '{n} tazas de café' },
    { ko: '마리', word: '고양이', en: '{n} cats', ja: '猫{n}匹', es: '{n} gatos' },
    { ko: '병', word: '맥주', en: '{n} bottles of beer', ja: 'ビール{n}本', es: '{n} botellas de cerveza' },
    { ko: '권', word: '책', en: '{n} books', ja: '本{n}冊', es: '{n} libros' },
    { ko: '장', word: '표', en: '{n} tickets', ja: 'チケット{n}枚', es: '{n} entradas' },
    { ko: '대', word: '자동차', en: '{n} cars', ja: '車{n}台', es: '{n} coches' }
  ];

  var COUNTER_Q_N = [1, 2, 3, 4, 11, 12, 13, 14, 20, 21, 22, 23, 24, 31, 32, 33, 34];
  var MONEY_Q = [10000, 12000, 15000, 18000, 20000, 25000, 30000, 35000, 45000, 50000, 75000, 99000];
  var AGE_Q_N = [1, 2, 3, 4, 20, 21, 22, 23, 24, 31, 32, 33, 34, 41, 42];

  function randInt(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(arr) { return arr[randInt(0, arr.length - 1)]; }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = randInt(0, i);
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function uniqueShuffled(arr) {
    var seen = {}, out = [];
    for (var i = 0; i < arr.length; i++) {
      if (!seen[arr[i]]) { seen[arr[i]] = true; out.push(arr[i]); }
    }
    return shuffle(out);
  }

  function buildTimeQ() {
    var h = pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    var m = pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
    var answer = nativeAttr(h) + ' 시 ' + sino(m) + ' 분';
    var opts = [
      answer,
      sino(h) + ' 시 ' + sino(m) + ' 분',
      nativeAttr(h) + ' 시 ' + native(m) + ' 분',
      sino(h) + ' 시 ' + native(m) + ' 분'
    ];
    return {
      type: 'time',
      cue: h + ':' + pad2(m),
      prompt: {
        en: 'How do you say this time in Korean?',
        ja: 'この時刻は韓国語で？',
        es: '¿Cómo se dice esta hora en coreano?'
      },
      options: uniqueShuffled(opts),
      answer: answer
    };
  }

  function buildCounterQ() {
    var c = pick(QUIZ_COUNTERS);
    var n = pick(COUNTER_Q_N);
    var answer = nativeAttr(n) + ' ' + c.ko;
    var opts = [
      answer,
      native(n) + ' ' + c.ko,
      sino(n) + ' ' + c.ko,
      nativeAttr(n + 1) + ' ' + c.ko
    ];
    return {
      type: 'counter',
      cue: c.word + ' ' + n + c.ko,
      prompt: {
        en: 'How do you say “' + c.en.replace('{n}', n) + '” in Korean?',
        ja: '「' + c.ja.replace('{n}', n) + '」は韓国語で？',
        es: '¿Cómo se dice «' + c.es.replace('{n}', n) + '» en coreano?'
      },
      options: uniqueShuffled(opts),
      answer: answer
    };
  }

  function buildMonthQ() {
    var m = pick([1, 2, 3, 4, 5, 6, 6, 7, 8, 9, 10, 10, 11, 12]);
    var answer = MONTHS[m];
    var opts;
    if (m === 6) opts = [answer, '육월', native(6) + ' 월', native(6) + ' 달'];
    else if (m === 10) opts = [answer, '십월', native(10) + ' 월', native(10) + ' 달'];
    else opts = [answer, nativeAttr(m) + ' 월', sino(m) + ' 달', nativeAttr(m) + ' 달'];
    return {
      type: 'month',
      cue: m + '월',
      prompt: {
        en: 'How do you read this month?',
        ja: 'この月は何と読みますか？',
        es: '¿Cómo se lee este mes?'
      },
      options: uniqueShuffled(opts),
      answer: answer
    };
  }

  function buildMoneyQ() {
    var amt = pick(MONEY_Q);
    var answer = sino(amt) + ' 원';
    var opts = [
      answer,
      sino(amt / 1000) + '천 원',
      sino(amt / 10) + ' 원',
      sino(amt / 1000) + '만 원'
    ];
    return {
      type: 'money',
      cue: '₩' + comma(amt),
      prompt: {
        en: 'How do you say this amount in Korean?',
        ja: 'この金額は韓国語で？',
        es: '¿Cómo se dice esta cantidad en coreano?'
      },
      options: uniqueShuffled(opts),
      answer: answer
    };
  }

  function buildAgeQ() {
    var n = pick(AGE_Q_N);
    var answer = nativeAttr(n) + ' 살';
    var opts = [answer, native(n) + ' 살', sino(n) + ' 살', sino(n) + ' 세'];
    return {
      type: 'age',
      cue: n + '살',
      prompt: {
        en: 'How do you say this age with 살?',
        ja: 'この年齢を「살」で言うと？',
        es: '¿Cómo se dice esta edad con 살?'
      },
      options: uniqueShuffled(opts),
      answer: answer
    };
  }

  function buildSinoQ() {
    var t = pick([2, 3, 4, 5, 6, 7, 8, 9]);
    var o = pick([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    var n = t * 10 + o;
    var answer = sino(n);
    var opts = [answer, SINO_D[t] + SINO_D[o], native(n), NAT_T[t] + SINO_D[o]];
    return {
      type: 'sino',
      cue: String(n),
      prompt: {
        en: 'Which is the Sino-Korean reading of ' + n + '?',
        ja: '「' + n + '」の漢字語数詞は？',
        es: '¿Cuál es la lectura sino-coreana de ' + n + '?'
      },
      options: uniqueShuffled(opts),
      answer: answer
    };
  }

  var BUILDERS = {
    time: buildTimeQ,
    counter: buildCounterQ,
    month: buildMonthQ,
    money: buildMoneyQ,
    age: buildAgeQ,
    sino: buildSinoQ
  };

  var QUIZ_TAG = {
    time: { en: 'TIME', ja: '時刻', es: 'HORA' },
    counter: { en: 'COUNTER', ja: '助数詞', es: 'CONTADOR' },
    month: { en: 'MONTH', ja: '月', es: 'MES' },
    money: { en: 'MONEY', ja: 'お金', es: 'DINERO' },
    age: { en: 'AGE', ja: '年齢', es: 'EDAD' },
    sino: { en: 'SINO-KOREAN', ja: '漢字語数詞', es: 'SINO-COREANO' }
  };

  var QUIZ_LEN = 5;
  var QUESTION_MS = 10000;
  var timerInterval = null;
  var autoNextTimer = null;

  function startTimerLoop() {
    if (timerInterval) return;
    timerInterval = setInterval(tickTimer, 100);
  }
  function stopTimerLoop() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  }
  function clearAutoNext() {
    if (autoNextTimer) { clearTimeout(autoNextTimer); autoNextTimer = null; }
  }

  function paintTimer(left) {
    var bar = $('qTimerBar');
    var num = $('qTimerNum');
    if (!bar) return;
    var pct = Math.max(0, Math.min(100, (left / (QUESTION_MS / 1000)) * 100));
    bar.style.width = pct + '%';
    bar.classList.toggle('low', left <= 3);
    if (num) num.textContent = Math.max(0, left).toFixed(1);
  }

  function tickTimer() {
    var q = state.quiz;
    if (!q || !q.active || q.done || q.answered) return;
    var left = Math.max(0, (q.deadline - performance.now()) / 1000);
    paintTimer(left);
    if (left <= 0) answerQuestion(-1);
  }

  function startQuiz() {
    clearAutoNext();
    var core = shuffle(['time', 'counter', 'month']);
    var extra = shuffle(['money', 'age', 'sino']).slice(0, 2);
    var order = shuffle(core.concat(extra));
    var qs = [];
    for (var i = 0; i < order.length; i++) qs.push(BUILDERS[order[i]]());
    state.quiz = {
      active: true,
      done: false,
      qs: qs,
      idx: 0,
      score: 0,
      answered: false,
      picked: null,
      deadline: 0
    };
    showQuestion();
  }

  function showQuestion() {
    var q = state.quiz;
    q.answered = false;
    q.picked = null;
    q.deadline = performance.now() + QUESTION_MS;
    renderQuiz();
    startTimerLoop();
  }

  function answerQuestion(idx) {
    var q = state.quiz;
    if (!q || !q.active || q.done || q.answered) return;
    var cur = q.qs[q.idx];
    q.answered = true;
    q.picked = idx;
    var ok = idx >= 0 && cur.options[idx] === cur.answer;
    if (ok) q.score++;
    renderQuiz();
    clearAutoNext();
    autoNextTimer = setTimeout(nextQuestion, ok ? 1100 : 1600);
  }

  function nextQuestion() {
    clearAutoNext();
    var q = state.quiz;
    if (!q || !q.active || q.done) return;
    if (q.idx >= q.qs.length - 1) {
      q.done = true;
      q.active = false;
      stopTimerLoop();
      renderQuiz();
      return;
    }
    q.idx++;
    showQuestion();
  }

  function resetQuiz() {
    clearAutoNext();
    stopTimerLoop();
    state.quiz = null;
    renderQuiz();
  }

  function renderQuiz() {
    var t = ui();
    var lang = state.lang;
    var body = $('quizBody');
    var q = state.quiz;

    if (!q) {
      body.innerHTML =
        '<p class="quiz-lead">' + esc(t.quizLead) + '</p>' +
        '<button type="button" class="btn-primary" id="quizStart">' + esc(t.quizStart) + '</button>' +
        '<div class="q-meta">' + esc(t.quizStartMeta) + '</div>';
      return;
    }

    if (q.done) {
      var tier = q.score === 5 ? 'master' : (q.score >= 3 ? 'mid' : 'low');
      var badge = q.score === 5 ? t.badge5 : (q.score >= 3 ? t.badge34 : t.badge02);
      var sub = q.score === 5 ? t.badge5sub : (q.score >= 3 ? t.badge34sub : t.badge02sub);
      body.innerHTML =
        '<div class="q-result">' +
          '<div class="q-result-label">' + esc(t.quizResultLabel) + '</div>' +
          '<div class="q-result-score">' + q.score + '<span>/ ' + QUIZ_LEN + '</span></div>' +
          '<div class="q-badge ' + tier + '">' + esc(badge) + '</div>' +
          '<p class="q-result-sub">' + esc(sub) + '</p>' +
          '<div class="q-result-cta">' +
            '<div class="q-result-cta-label">' + esc(t.quizResultCtaLabel) + '</div>' +
            '<a class="q-cta-primary" href="' + LINKS.sheet + '" target="_blank" rel="noopener">' + esc(t.quizResultCtaPaid) + '</a>' +
            '<a class="q-cta-secondary" href="' + LINKS.sample + '" target="_blank" rel="noopener">' + esc(t.quizResultCtaFree) + '</a>' +
          '</div>' +
          '<button type="button" class="btn-ghost" id="quizRetry">' + esc(t.quizRetry) + '</button>' +
        '</div>';
      return;
    }

    var cur = q.qs[q.idx];
    var answered = q.answered;
    var correctIdx = cur.options.indexOf(cur.answer);
    var keys = ['A', 'B', 'C', 'D'];
    var optsHtml = '';
    for (var i = 0; i < cur.options.length; i++) {
      var cls = 'q-opt';
      if (answered) {
        if (i === correctIdx) cls += ' correct';
        else if (i === q.picked) cls += ' wrong';
        else cls += ' dim';
      }
      optsHtml += '<button type="button" class="' + cls + '" data-opt="' + i + '"' + (answered ? ' disabled' : '') + '>' +
        '<span class="q-key">' + keys[i] + '</span><span class="q-val">' + esc(cur.options[i]) + '</span></button>';
    }

    var fb = '';
    if (answered) {
      var ok = q.picked >= 0 && cur.options[q.picked] === cur.answer;
      var head = ok ? ('✓ ' + esc(t.quizCorrect)) : (q.picked < 0 ? ('⏱ ' + esc(t.quizTimeUp)) : ('✗ ' + esc(t.quizWrong)));
      var ans = ok ? '' : '<span class="q-ans">' + esc(t.quizAnswerWas.replace('{a}', cur.answer)) + '</span>';
      var last = q.idx === q.qs.length - 1;
      fb = '<div class="q-fb ' + (ok ? 'ok' : 'bad') + '" aria-live="polite"><span>' + head + (ans ? ' · ' + ans : '') + '</span>' +
        '<button type="button" class="q-next" id="quizNext">' + esc(last ? t.quizSeeResult : t.quizNext) + '</button></div>';
    }

    var left = answered ? 0 : Math.max(0, (q.deadline - performance.now()) / 1000);

    body.innerHTML =
      '<div class="q-top"><span>' + esc(t.quizQuestionOf.replace('{i}', q.idx + 1).replace('{n}', QUIZ_LEN)) + '</span>' +
        '<span class="q-score">' + esc(t.quizScoreLabel) + ' ' + q.score + ' / ' + QUIZ_LEN + '</span></div>' +
      '<div class="q-timer"><div class="q-timer-bar" id="qTimerBar"></div></div>' +
      '<div class="q-timer-row"><span>⏱ ' + (QUESTION_MS / 1000) + 's</span><span><span id="qTimerNum">' + (left ? left.toFixed(1) : '0.0') + '</span>s</span></div>' +
      '<div class="q-tag">' + esc(QUIZ_TAG[cur.type][lang]) + '</div>' +
      '<div class="q-cue">' + esc(cur.cue) + '</div>' +
      '<div class="q-prompt">' + esc(cur.prompt[lang]) + '</div>' +
      '<div class="q-opts">' + optsHtml + '</div>' +
      fb;

    if (!answered) paintTimer(left);
  }

  /* ------------------------------------------------------------------ */
  /* Events                                                              */
  /* ------------------------------------------------------------------ */

  function setNumber(n) {
    state.n = n;
    $('numInput').value = n === null ? '' : String(n);
    renderConverter();
  }

  function setTime(h, m) {
    state.hour = h;
    state.min = m;
    renderTime();
  }

  function setLang(lang) {
    if (!I18N[lang]) return;
    state.lang = lang;
    try { localStorage.setItem('numbers.lang', lang); } catch (e) {}
    renderChrome();
    renderConverter();
    renderTime();
    renderQuiz();
  }

  function pickInitialLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && I18N[q]) return q;
    var saved = null;
    try { saved = localStorage.getItem('numbers.lang'); } catch (e) {}
    if (saved && I18N[saved]) return saved;
    var nav = (navigator.language || 'en').toLowerCase();
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('es') === 0) return 'es';
    return 'en';
  }

  function bindEvents() {
    $('numInput').addEventListener('input', function (e) {
      var el = e.target;
      var digits = el.value.replace(/[^0-9]/g, '').slice(0, 5);
      if (digits !== el.value) el.value = digits;
      if (digits === '') { state.n = null; renderConverter(); return; }
      var n = parseInt(digits, 10);
      if (n > 99999) n = 99999;
      state.n = n;
      renderConverter();
    });

    $('quickChips').addEventListener('click', function (e) {
      var b = e.target.closest('[data-quick]');
      if (!b) return;
      setNumber(Number(b.getAttribute('data-quick')));
    });

    $('counterChips').addEventListener('click', function (e) {
      var b = e.target.closest('[data-counter]');
      if (!b) return;
      state.counterIndex = Number(b.getAttribute('data-counter'));
      renderConverter();
    });

    $('hourSel').addEventListener('change', function (e) {
      state.hour = Number(e.target.value);
      renderTime();
    });
    $('minSel').addEventListener('change', function (e) {
      state.min = Number(e.target.value);
      renderTime();
    });
    $('timePresets').addEventListener('click', function (e) {
      var b = e.target.closest('[data-time]');
      if (!b) return;
      var parts = b.getAttribute('data-time').split(':');
      setTime(Number(parts[0]), Number(parts[1]));
    });

    $('quizBody').addEventListener('click', function (e) {
      var opt = e.target.closest('[data-opt]');
      if (opt) { answerQuestion(Number(opt.getAttribute('data-opt'))); return; }
      if (e.target.closest('#quizStart') || e.target.closest('#quizRetry')) { startQuiz(); return; }
      if (e.target.closest('#quizNext')) { nextQuestion(); return; }
    });

    var langBtns = document.querySelectorAll('.lang-switch button');
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener('click', function (e) {
        setLang(e.currentTarget.getAttribute('data-lang'));
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Init                                                                */
  /* ------------------------------------------------------------------ */

  function init() {
    state.lang = pickInitialLang();
    buildQuickChips();
    buildTimeSelects();
    bindEvents();
    renderChrome();
    renderConverter();
    renderTime();
    renderQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
