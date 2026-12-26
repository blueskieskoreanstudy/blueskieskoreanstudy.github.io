/* Blueskies Korean Study — Korean Pronunciation Converter (free web tool 03)
   Vanilla JS, no dependencies. Sound-change engine: Hangul -> [pronunciation]. */
(function () {
  'use strict';

  var LINKS = {
    drill: 'https://blueskies34.gumroad.com/l/korean-pronunciation-drill',
    sample: 'https://blueskies34.gumroad.com/l/korean-pronunciation-drill-free-sample',
    store: 'https://blueskies34.gumroad.com'
  };

  /* ================================================================== */
  /* 1. Hangul decomposition / composition                               */
  /* ================================================================== */

  var CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'.split('');
  var JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'.split('');
  var JONG = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];

  function isHangul(ch) {
    var c = ch.charCodeAt(0);
    return c >= 0xAC00 && c <= 0xD7A3;
  }

  function decompose(ch) {
    var code = ch.charCodeAt(0) - 0xAC00;
    return {
      cho: CHO[Math.floor(code / 588)],
      jung: JUNG[Math.floor((code % 588) / 28)],
      jong: JONG[code % 28]
    };
  }

  function compose(cho, jung, jong) {
    var ci = CHO.indexOf(cho), vi = JUNG.indexOf(jung), fi = JONG.indexOf(jong);
    return String.fromCharCode(0xAC00 + (ci * 21 + vi) * 28 + fi);
  }

  /* ================================================================== */
  /* 2. Sound-change rule tables                                         */
  /* ================================================================== */

  // 겹받침 → representative sound before a consonant / at the end of a word
  var CLUSTER_REP = {
    'ㄳ': 'ㄱ', 'ㄵ': 'ㄴ', 'ㄶ': 'ㄴ', 'ㄺ': 'ㄱ', 'ㄻ': 'ㅁ', 'ㄼ': 'ㄹ',
    'ㄽ': 'ㄹ', 'ㄾ': 'ㄹ', 'ㄿ': 'ㅂ', 'ㅀ': 'ㄹ', 'ㅄ': 'ㅂ'
  };
  // 겹받침 split before a vowel: [coda stays, next initial, original second letter]
  var CLUSTER_SPLIT = {
    'ㄳ': ['ㄱ', 'ㅆ', 'ㅅ'], 'ㄵ': ['ㄴ', 'ㅈ', 'ㅈ'], 'ㄺ': ['ㄹ', 'ㄱ', 'ㄱ'],
    'ㄻ': ['ㄹ', 'ㅁ', 'ㅁ'], 'ㄼ': ['ㄹ', 'ㅂ', 'ㅂ'], 'ㄽ': ['ㄹ', 'ㅆ', 'ㅅ'],
    'ㄾ': ['ㄹ', 'ㅌ', 'ㅌ'], 'ㄿ': ['ㄹ', 'ㅍ', 'ㅍ'], 'ㅄ': ['ㅂ', 'ㅆ', 'ㅅ']
  };
  // single 받침 → 대표 받침 7소리 (only letters that change)
  var SINGLE_REP = { 'ㄲ': 'ㄱ', 'ㅋ': 'ㄱ', 'ㅅ': 'ㄷ', 'ㅆ': 'ㄷ', 'ㅈ': 'ㄷ', 'ㅊ': 'ㄷ', 'ㅌ': 'ㄷ', 'ㅎ': 'ㄷ', 'ㅍ': 'ㅂ' };
  var STOP_TO_NASAL = { 'ㄱ': 'ㅇ', 'ㄷ': 'ㄴ', 'ㅂ': 'ㅁ' };
  var TENSE_MAP = { 'ㄱ': 'ㄲ', 'ㄷ': 'ㄸ', 'ㅂ': 'ㅃ', 'ㅅ': 'ㅆ', 'ㅈ': 'ㅉ' };
  var ASP_MAP = { 'ㄱ': 'ㅋ', 'ㄷ': 'ㅌ', 'ㅂ': 'ㅍ', 'ㅈ': 'ㅊ' }; // ㅎ + ㄱ/ㄷ/ㅂ/ㅈ
  var ASP_FROM_STOP = { 'ㄱ': 'ㅋ', 'ㄷ': 'ㅌ', 'ㅂ': 'ㅍ' };     // ㄱ/ㄷ/ㅂ + ㅎ

  // ㄴ 첨가 (n-insertion) — fixed compound words, 0-based syllable position where ㄴ is inserted
  var NA_ADD = {
    '내복약': [2], '꽃잎': [1], '솜이불': [1], '홑이불': [1], '막일': [1], '삯일': [1],
    '색연필': [1], '담요': [1], '눈요기': [1], '한여름': [1], '식용유': [2], '맨입': [1],
    '앞일': [1], '나뭇잎': [2], '깻잎': [1], '물약': [1], '알약': [1], '콩엿': [1],
    '서울역': [2], '물엿': [1], '옛일': [1], '첫인상': [1]
  };

  // exact word first, then the same compound with a particle attached (내복약을, 식용유를 …)
  function naPositionsFor(word) {
    if (NA_ADD[word]) return NA_ADD[word];
    for (var key in NA_ADD) {
      if (Object.prototype.hasOwnProperty.call(NA_ADD, key) && word.length > key.length && word.indexOf(key) === 0) return NA_ADD[key];
    }
    return null;
  }

  // Fixed words (표준 발음법이 규칙과 다르게 정한 단어 · 어간 활용형)
  var FIXED = {
    '히읗이': '히으시',
    '넓죽하다': '넙쭈카다',
    '넓둥글다': '넙뚱글다',
    '결단력': '결딴녁',
    '의견란': '의견난',
    '생산량': '생산냥',
    '상견례': '상견녜',
    '안고': '안꼬',
    '안다': '안따',
    '신고': '신꼬'
  };

  /* ================================================================== */
  /* 3. The rule engine                                                  */
  /* ================================================================== */

  function renderSyl(arr) {
    var s = '';
    for (var i = 0; i < arr.length; i++) s += compose(arr[i].cho, arr[i].jung, arr[i].jong);
    return s;
  }

  // "국물 → 궁물" snippet for a step at syllable i covering len syllables
  function snippet(word, syl, i, len) {
    var before = word.substr(i, len);
    var after = '';
    for (var k = i; k < i + len && k < syl.length; k++) after += compose(syl[k].cho, syl[k].jung, syl[k].jong);
    return before + ' → ' + after;
  }

  function addStep(steps, type, i, len, word, syl, detail) {
    var affected = [];
    for (var k = i; k < i + len; k++) affected.push(k);
    steps.push({
      type: type,
      i: i,
      detail: detail || snippet(word, syl, i, len),
      affected: affected
    });
  }

  function convertWord(word) {
    var n = word.length;
    var fixedOut = FIXED[word];
    if (fixedOut) {
      var aff = [], chars = [];
      for (var z = 0; z < n; z++) { aff.push(z); chars.push(fixedOut.charAt(z)); }
      return {
        out: fixedOut,
        chars: chars,
        steps: [{ type: 'fixed', i: 0, detail: word + ' → ' + fixedOut, affected: aff }]
      };
    }

    var syl = [];
    for (var k0 = 0; k0 < n; k0++) {
      var d = decompose(word.charAt(k0));
      syl.push({ cho: d.cho, jung: d.jung, jong: d.jong, orig: word.charAt(k0) });
    }
    var steps = [];
    var naPos = naPositionsFor(word) || [];

    for (var i = 0; i < n; i++) {
      var c = syl[i].jong;
      if (!c) continue;
      var j = (i + 1 < n) ? syl[i + 1] : null;

      // ---- ㄴ 첨가: insert ㄴ before the next syllable -----------------
      if (j && naPos.indexOf(i + 1) >= 0 && j.cho === 'ㅇ') {
        j.cho = 'ㄴ';
        addStep(steps, 'ninsert', i, 2, word, syl);
      }

      // ---- end of word: 대표 받침 / 겹받침 ------------------------------
      if (!j) {
        if (CLUSTER_REP[c]) {
          syl[i].jong = CLUSTER_REP[c];
          addStep(steps, 'cluster', i, 1, word, syl);
        } else if (SINGLE_REP[c]) {
          syl[i].jong = SINGLE_REP[c];
          addStep(steps, 'neutral', i, 1, word, syl);
        }
        continue;
      }

      var nc = j.cho;
      var nv = j.jung;

      // ---- next syllable starts with ㅇ (a vowel) ----------------------
      if (nc === 'ㅇ') {
        if (c === 'ㅎ') { syl[i].jong = ''; addStep(steps, 'hdrop', i, 2, word, syl); continue; }
        if (c === 'ㄶ') { syl[i].jong = ''; j.cho = 'ㄴ'; addStep(steps, 'hdrop', i, 2, word, syl); continue; }
        if (c === 'ㅀ') { syl[i].jong = ''; j.cho = 'ㄹ'; addStep(steps, 'hdrop', i, 2, word, syl); continue; }
        // 구개음화: ㄷ/ㅌ + 이 → 지/치
        if ((c === 'ㄷ' || c === 'ㅌ') && nv === 'ㅣ') {
          syl[i].jong = '';
          j.cho = (c === 'ㄷ') ? 'ㅈ' : 'ㅊ';
          addStep(steps, 'palatal', i, 2, word, syl);
          continue;
        }
        // ㅇ 받침 stays: 강이 [강이]
        if (c === 'ㅇ') continue;
        // 겹받침 split + 연음
        if (CLUSTER_SPLIT[c]) {
          var sp = CLUSTER_SPLIT[c];
          steps.push({ type: 'cluster', i: i, detail: c + ' → ' + sp[0] + ' + ' + sp[2], affected: [i, i + 1] });
          syl[i].jong = sp[0];
          j.cho = sp[1];
          addStep(steps, 'link', i, 2, word, syl);
          continue;
        }
        // single 받침 hops over (연음)
        j.cho = c;
        syl[i].jong = '';
        addStep(steps, 'link', i, 2, word, syl);
        continue;
      }

      // ---- next syllable starts with a consonant -----------------------

      // ㅎ series
      if (c === 'ㅎ') {
        if (ASP_MAP[nc]) { syl[i].jong = ''; j.cho = ASP_MAP[nc]; addStep(steps, 'aspirate', i, 2, word, syl); continue; }
        if (nc === 'ㅅ') { syl[i].jong = ''; j.cho = 'ㅆ'; addStep(steps, 'aspirate', i, 2, word, syl); continue; }
        if (nc === 'ㄴ' || nc === 'ㅁ') { syl[i].jong = 'ㄴ'; addStep(steps, 'nasal', i, 2, word, syl); continue; }
        syl[i].jong = 'ㄷ'; addStep(steps, 'neutral', i, 1, word, syl); c = 'ㄷ';
      } else if (c === 'ㄶ' || c === 'ㅀ') {
        var keep = (c === 'ㄶ') ? 'ㄴ' : 'ㄹ';
        if (ASP_MAP[nc]) { syl[i].jong = keep; j.cho = ASP_MAP[nc]; addStep(steps, 'aspirate', i, 2, word, syl); continue; }
        if (nc === 'ㅅ') { syl[i].jong = keep; j.cho = 'ㅆ'; addStep(steps, 'aspirate', i, 2, word, syl); continue; }
        if (nc === 'ㅎ') { syl[i].jong = keep; addStep(steps, 'hdrop', i, 1, word, syl); continue; }
        syl[i].jong = keep; addStep(steps, 'hdrop', i, 1, word, syl); c = keep;
      }

      // next is ㅎ → aspiration from the left
      if (nc === 'ㅎ') {
        if (c === 'ㄺ') { // 밝히다 [발키다]
          steps.push({ type: 'cluster', i: i, detail: 'ㄺ → ㄹ', affected: [i, i + 1] });
          syl[i].jong = 'ㄹ'; j.cho = 'ㅋ';
          addStep(steps, 'aspirate', i, 2, word, syl);
          continue;
        }
        if (c === 'ㅊ') { // 축하 [추카]
          syl[i].jong = ''; j.cho = 'ㅋ';
          addStep(steps, 'aspirate', i, 2, word, syl);
          continue;
        }
        var rc0 = SINGLE_REP[c] || c;
        if (rc0 !== c) { syl[i].jong = rc0; addStep(steps, 'neutral', i, 1, word, syl); c = rc0; }
        if (c === 'ㄱ' || c === 'ㄷ' || c === 'ㅂ') {
          if (c === 'ㄷ' && nv === 'ㅣ') { // 굳히다 [구치다], 닫히다 [다치다]
            j.cho = 'ㅊ'; syl[i].jong = '';
            addStep(steps, 'palatal', i, 2, word, syl);
          } else {
            j.cho = ASP_FROM_STOP[c]; syl[i].jong = '';
            addStep(steps, 'aspirate', i, 2, word, syl);
          }
          continue;
        }
        continue; // ㅇ/ㅁ/ㄴ/ㄹ + ㅎ: no change
      }

      // 겹받침 before a consonant
      var wasCluster = false;
      if (c === 'ㄺ' && nc === 'ㄱ') { // 읽고 [일꼬], 맑게 [말께]
        steps.push({ type: 'cluster', i: i, detail: 'ㄺ → ㄹ', affected: [i, i + 1] });
        syl[i].jong = 'ㄹ'; j.cho = 'ㄲ';
        addStep(steps, 'tensify', i, 2, word, syl);
        continue;
      }
      if (c === 'ㄼ' && nc === 'ㄱ' && syl[i].orig !== '밟') { // 넓게 [널께]
        steps.push({ type: 'cluster', i: i, detail: 'ㄼ → ㄹ', affected: [i, i + 1] });
        syl[i].jong = 'ㄹ'; j.cho = 'ㄲ';
        addStep(steps, 'tensify', i, 2, word, syl);
        continue;
      }
      if (c === 'ㄼ' && syl[i].orig === '밟') { // 밟다 [밥따] — the one ㄼ that keeps ㅂ
        steps.push({ type: 'cluster', i: i, detail: 'ㄼ → ㅂ (밟)', affected: [i] });
        syl[i].jong = 'ㅂ'; c = 'ㅂ';
      } else if (CLUSTER_REP[c]) {
        syl[i].jong = CLUSTER_REP[c];
        addStep(steps, 'cluster', i, 1, word, syl);
        c = syl[i].jong;
        wasCluster = true;
      } else if (SINGLE_REP[c]) {
        syl[i].jong = SINGLE_REP[c];
        addStep(steps, 'neutral', i, 1, word, syl);
        c = syl[i].jong;
      }

      // c is now one of ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ
      if (c === 'ㄴ' && nc === 'ㄹ') { syl[i].jong = 'ㄹ'; j.cho = 'ㄹ'; addStep(steps, 'lateral', i, 2, word, syl); continue; }
      if (c === 'ㄹ' && nc === 'ㄴ') { j.cho = 'ㄹ'; addStep(steps, 'lateral', i, 2, word, syl); continue; }

      if ((c === 'ㄱ' || c === 'ㄷ' || c === 'ㅂ') && nc === 'ㄹ') { // 국립 [궁닙]
        syl[i].jong = STOP_TO_NASAL[c]; j.cho = 'ㄴ';
        addStep(steps, 'nasal', i, 2, word, syl);
        continue;
      }
      if ((c === 'ㅇ' || c === 'ㅁ') && nc === 'ㄹ') { // 대통령 [대통녕], 함량 [함냥]
        j.cho = 'ㄴ';
        addStep(steps, 'nasal', i, 2, word, syl);
        continue;
      }
      if (nc === 'ㄴ' || nc === 'ㅁ') { // 비음화
        if (STOP_TO_NASAL[c]) {
          syl[i].jong = STOP_TO_NASAL[c];
          addStep(steps, 'nasal', i, 2, word, syl);
        }
        continue;
      }
      if (TENSE_MAP[nc]) {
        if (c === 'ㄱ' || c === 'ㄷ' || c === 'ㅂ') { // 학교 [학꾜]
          j.cho = TENSE_MAP[nc];
          addStep(steps, 'tensify', i, 2, word, syl);
          continue;
        }
        if (c === 'ㄹ' && (nc === 'ㄷ' || nc === 'ㅅ' || nc === 'ㅈ')) { // 갈등 [갈뜽], 살다 [살따]
          j.cho = TENSE_MAP[nc];
          addStep(steps, 'tensify', i, 2, word, syl);
          continue;
        }
        if (wasCluster && (c === 'ㄴ' || c === 'ㅁ') && (nc === 'ㄷ' || nc === 'ㅅ' || nc === 'ㅈ')) { // 앉다 [안따], 젊다 [점따]
          j.cho = TENSE_MAP[nc];
          addStep(steps, 'tensify', i, 2, word, syl);
          continue;
        }
      }
    }

    var chars = [];
    for (var q = 0; q < n; q++) chars.push(compose(syl[q].cho, syl[q].jung, syl[q].jong));
    return { out: renderSyl(syl), chars: chars, steps: steps };
  }

  /* ================================================================== */
  /* 4. Phrase conversion & romanization                                 */
  /* ================================================================== */

  function convertPhrase(text) {
    var s = String(text == null ? '' : text);
    var words = [];
    var outParts = [];
    var allSteps = [];
    var hasHangul = false;
    var i = 0;
    while (i < s.length) {
      var ch = s.charAt(i);
      if (isHangul(ch)) {
        var j = i;
        while (j < s.length && isHangul(s.charAt(j))) j++;
        var w = s.slice(i, j);
        hasHangul = true;
        var r = convertWord(w);
        var syls = [];
        for (var k = 0; k < w.length; k++) syls.push({ orig: w.charAt(k), out: r.chars[k], types: [] });
        for (var si = 0; si < r.steps.length; si++) {
          var st = r.steps[si];
          allSteps.push(st);
          for (var a = 0; a < st.affected.length; a++) {
            var idx = st.affected[a];
            if (syls[idx] && syls[idx].types.indexOf(st.type) < 0) syls[idx].types.push(st.type);
          }
        }
        words.push({ orig: w, out: r.out, chars: r.chars, steps: r.steps, syls: syls });
        outParts.push(r.out);
        i = j;
      } else {
        outParts.push(ch);
        i++;
      }
    }
    var out = outParts.join('');
    return {
      text: s,
      out: out,
      rom: romanize(out),
      words: words,
      steps: allSteps,
      hasHangul: hasHangul
    };
  }

  var R_CHO = { 'ㄱ': 'g', 'ㄲ': 'kk', 'ㄴ': 'n', 'ㄷ': 'd', 'ㄸ': 'tt', 'ㄹ': 'r', 'ㅁ': 'm', 'ㅂ': 'b', 'ㅃ': 'pp', 'ㅅ': 's', 'ㅆ': 'ss', 'ㅇ': '', 'ㅈ': 'j', 'ㅉ': 'jj', 'ㅊ': 'ch', 'ㅋ': 'k', 'ㅌ': 't', 'ㅍ': 'p', 'ㅎ': 'h' };
  var R_JUNG = { 'ㅏ': 'a', 'ㅐ': 'ae', 'ㅑ': 'ya', 'ㅒ': 'yae', 'ㅓ': 'eo', 'ㅔ': 'e', 'ㅕ': 'yeo', 'ㅖ': 'ye', 'ㅗ': 'o', 'ㅘ': 'wa', 'ㅙ': 'wae', 'ㅚ': 'oe', 'ㅛ': 'yo', 'ㅜ': 'u', 'ㅝ': 'wo', 'ㅞ': 'we', 'ㅟ': 'wi', 'ㅠ': 'yu', 'ㅡ': 'eu', 'ㅢ': 'ui', 'ㅣ': 'i' };
  var R_JONG = { '': '', 'ㄱ': 'k', 'ㄲ': 'k', 'ㄴ': 'n', 'ㄷ': 't', 'ㄹ': 'l', 'ㅁ': 'm', 'ㅂ': 'p', 'ㅅ': 't', 'ㅆ': 't', 'ㅇ': 'ng', 'ㅈ': 't', 'ㅊ': 't', 'ㅋ': 'k', 'ㅌ': 't', 'ㅍ': 'p', 'ㅎ': 't' };

  function romanize(text) {
    var res = '';
    var prevJong = '';
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      if (!isHangul(ch)) { res += ch; prevJong = ''; continue; }
      var d = decompose(ch);
      var cho = R_CHO[d.cho] || '';
      if (d.cho === 'ㄹ' && prevJong === 'ㄹ') cho = 'l';
      res += cho + (R_JUNG[d.jung] || '') + (R_JONG[d.jong] || '');
      prevJong = d.jong;
    }
    return res;
  }

  /* ================================================================== */
  /* 5. Word chips and quiz bank                                         */
  /* ================================================================== */

  var CHIPS = ['신라', '국물', '내복약', '학교', '같이', '놓다', '좋아', '읽다', '닭', '값', '앉다', '옷이'];

  var QUIZ_BANK = [
    { word: '신라', pron: '실라', wrong: ['신라', '실나', '씰라'] },
    { word: '논리', pron: '놀리', wrong: ['논리', '논니', '롤리'] },
    { word: '국물', pron: '궁물', wrong: ['국물', '궁묻', '굼물'] },
    { word: '학년', pron: '항년', wrong: ['학년', '항연', '핵년'] },
    { word: '국립', pron: '궁닙', wrong: ['국립', '굴립', '궁릴'] },
    { word: '칼날', pron: '칼랄', wrong: ['칼날', '칼란', '갈랄'] },
    { word: '물난리', pron: '물랄리', wrong: ['물난리', '물날리', '물랄니'] },
    { word: '한라산', pron: '할라산', wrong: ['한라산', '할란산', '한나산'] },
    { word: '내복약', pron: '내봉냑', wrong: ['내복약', '내보갹', '내봉약'] },
    { word: '한국어', pron: '한구거', wrong: ['한국어', '한구어', '항구거'] },
    { word: '학교', pron: '학꾜', wrong: ['학교', '핫꾜', '학쿄'] },
    { word: '국수', pron: '국쑤', wrong: ['국수', '구꾸', '궁수'] },
    { word: '옷고름', pron: '옫꼬름', wrong: ['옷고름', '옷꼬름', '오꼬름'] },
    { word: '꽃다발', pron: '꼳따발', wrong: ['꽃다발', '꼳다발', '꼬따발'] },
    { word: '갈등', pron: '갈뜽', wrong: ['갈등', '갈뜸', '갈틍'] },
    { word: '같이', pron: '가치', wrong: ['같이', '가티', '가시'] },
    { word: '굳이', pron: '구지', wrong: ['굳이', '구디', '꾸지'] },
    { word: '밭이', pron: '바치', wrong: ['밭이', '바티', '바지'] },
    { word: '붙이다', pron: '부치다', wrong: ['붙이다', '부티다', '부지다'] },
    { word: '놓다', pron: '노타', wrong: ['놓다', '노다', '놋다'] },
    { word: '좋다', pron: '조타', wrong: ['좋다', '조다', '좋따'] },
    { word: '축하', pron: '추카', wrong: ['축하', '추하', '축카'] },
    { word: '입학', pron: '이팍', wrong: ['입학', '이박', '입칵'] },
    { word: '맏형', pron: '마텽', wrong: ['맏형', '마형', '맏텽'] },
    { word: '많다', pron: '만타', wrong: ['많다', '만다', '많따'] },
    { word: '싫다', pron: '실타', wrong: ['싫다', '실다', '싫따'] },
    { word: '좋아', pron: '조아', wrong: ['좋아', '조타', '조하'] },
    { word: '싫어', pron: '시러', wrong: ['싫어', '실어', '시서'] },
    { word: '많아', pron: '마나', wrong: ['많아', '만아', '만타'] },
    { word: '괜찮아요', pron: '괜차나요', wrong: ['괜찮아요', '괜찬아요', '괜차아요'] },
    { word: '읽다', pron: '익따', wrong: ['읽다', '일따', '익다'] },
    { word: '읽고', pron: '일꼬', wrong: ['읽고', '익꼬', '일고'] },
    { word: '앉다', pron: '안따', wrong: ['앉다', '안타', '안다'] },
    { word: '값이', pron: '갑씨', wrong: ['값이', '갑시', '갑지'] },
    { word: '넋이', pron: '넉씨', wrong: ['넋이', '넉시', '넉찌'] },
    { word: '삶이', pron: '살미', wrong: ['삶이', '삼이', '살비'] },
    { word: '여덟', pron: '여덜', wrong: ['여덟', '여덥', '여들'] },
    { word: '밟다', pron: '밥따', wrong: ['밟다', '발따', '바따'] },
    { word: '넓다', pron: '널따', wrong: ['넓다', '넙따', '널다'] },
    { word: '맑게', pron: '말께', wrong: ['맑게', '막께', '말게'] },
    { word: '핥다', pron: '할따', wrong: ['핥다', '할다', '핥따'] },
    { word: '젊다', pron: '점따', wrong: ['젊다', '절따', '점다'] },
    { word: '솜이불', pron: '솜니불', wrong: ['솜이불', '소미불', '솜리불'] },
    { word: '담요', pron: '담뇨', wrong: ['담요', '다묘', '단뇨'] },
    { word: '식용유', pron: '시굥뉴', wrong: ['식용유', '시용유', '식용뉴'] },
    { word: '꽃잎', pron: '꼰닙', wrong: ['꽃잎', '꼬칩', '꼰입'] },
    { word: '생각하다', pron: '생가카다', wrong: ['생각하다', '생간하다', '생가하다'] },
    { word: '행복해요', pron: '행보캐요', wrong: ['행복해요', '행보카요', '행뽀캐요'] },
    { word: '대통령', pron: '대통녕', wrong: ['대통령', '대통녘', '대톨령'] },
    { word: '물약', pron: '물략', wrong: ['물약', '무략', '물냑'] },
    { word: '없어', pron: '업써', wrong: ['없어', '업서', '엄써'] },
    { word: '있어', pron: '이써', wrong: ['있어', '잇어', '이서'] }
  ];

  /* ================================================================== */
  /* 6. Rule metadata and i18n                                           */
  /* ================================================================== */

  var RULES = [
    { type: 'link', ko: '연음', eg: '옷이 [오시] · 밥을 [바블]' },
    { type: 'cluster', ko: '겹받침', eg: '닭 [닥] · 값이 [갑씨] · 읽다 [익따]' },
    { type: 'neutral', ko: '받침 대표음', eg: '꽃 [꼳] · 옷 [옫] · 앞 [압]' },
    { type: 'nasal', ko: '비음화', eg: '국물 [궁물] · 학년 [항년]' },
    { type: 'lateral', ko: '유음화', eg: '신라 [실라] · 칼날 [칼랄]' },
    { type: 'tensify', ko: '경음화', eg: '학교 [학꾜] · 국수 [국쑤]' },
    { type: 'aspirate', ko: '격음화', eg: '놓다 [노타] · 입학 [이팍]' },
    { type: 'hdrop', ko: 'ㅎ 탈락', eg: '좋아 [조아] · 싫어 [시러]' },
    { type: 'palatal', ko: '구개음화', eg: '같이 [가치] · 굳이 [구지]' },
    { type: 'ninsert', ko: 'ㄴ 첨가', eg: '내복약 [내봉냑] · 솜이불 [솜니불]' }
  ];
  var RULE_KO = { fixed: '예외 단어' };
  for (var ri = 0; ri < RULES.length; ri++) RULE_KO[RULES[ri].type] = RULES[ri].ko;

  var I18N = {
    en: {
      brandSub: 'Korean Pronunciation',
      navKiosk: '← Café Kiosk',
      navNumbers: '123 Numbers',
      navKiip: 'KIIP CBT',
      heroKicker: 'FREE WEB TOOL · 03',
      heroTitle: 'Korean Pronunciation Converter',
      heroLead: 'Type any Korean word and see how it is really said. Batchim, double batchim, linking, nasalization, lateralization, tensification, aspiration, ㅎ-dropping and palatalization — applied step by step.',
      ruleSevenLabel: '7 받침 sounds', ruleSevenText: 'ㄱ · ㄴ · ㄷ · ㄹ · ㅁ · ㅂ · ㅇ',
      ruleDoubleLabel: '11 double batchim', ruleDoubleText: 'ㄳ ㄵ ㄶ ㄺ ㄻ ㄼ ㄽ ㄾ ㄿ ㅀ ㅄ',
      convKicker: '01 — CONVERTER', convTitle: 'Type a Korean word',
      inputAria: 'Korean word or short phrase',
      chipsLabel: 'Try one',
      srcLabel: 'Word', sylLabel: 'Syllable by syllable', badgesLabel: 'Rules applied',
      emptyMsg: 'Type a Korean word — for example 국물, 같이 or 읽다.',
      noteApplied: 'Brackets mark the standard pronunciation (표준 발음법). The spelling never changes.',
      noChange: 'Read as spelled — no sound change.',
      notesKicker: 'FIELD NOTES', notesTitle: 'Four traps to remember',
      notes: [
        { ko: '같이 [가치] · 밭에 [바테]', txt: 'Only the vowel 이 palatalizes ㄷ and ㅌ. Other vowels just link.' },
        { ko: '읽고 [일꼬] · 읽다 [익따]', txt: 'ㄺ keeps its ㄹ only before ㄱ. Before other consonants the ㄹ is silent.' },
        { ko: '밟다 [밥따] · 넓다 [널따]', txt: '밟- is the one ㄼ that keeps the [ㅂ] sound.' },
        { ko: '값 [갑] · 값이 [갑씨]', txt: 'Before a vowel the ㅅ hops over — and stays tense.' }
      ],
      quizKicker: '02 — SPEED QUIZ', quizTitle: '10-second pronunciation quiz',
      quizLead: '5 random words. 10 seconds each. Pick how each one is really said.',
      quizStart: 'Start the quiz', quizStartMeta: '5 questions · 10 seconds each',
      quizQuestionOf: 'Question {i} of {n}',
      quizPrompt: 'How is this word pronounced?',
      quizScoreLabel: 'Score',
      quizCorrect: 'Correct', quizWrong: 'Not quite', quizTimeUp: 'Time’s up',
      quizAnswerWas: 'Answer: [{a}]', quizNext: 'Next →', quizSeeResult: 'See result →', quizRetry: 'Try again',
      quizResultLabel: 'YOUR SCORE',
      badge5: 'Pronunciation Master', badge5sub: 'Every sound change, no hesitation.',
      badge34: 'Almost there', badge34sub: 'Review the rules in the converter and go again.',
      badge02: 'Keep practicing', badge02sub: 'Try the word chips above, then run the quiz again.',
      quizResultCtaLabel: 'Want all 32 pages?',
      quizResultCtaPaid: 'Get Korean Pronunciation Drill Book — $4.99 →', quizResultCtaFree: 'Free 5-page sample',
      keyKicker: 'RULE KEY', keyTitle: 'Rule badges',
      ctaKicker: 'DRILL BOOK',
      ctaTitle: 'Every rule, drilled on paper.',
      ctaBody: 'Korean Pronunciation Rules & Drill Book — a 32-page A4 PDF: the 7 batchim sounds, the 11 double batchim and six sound-change rules (linking, nasalization, lateralization, tensification, aspiration, ㅎ-dropping & palatalization), each with a one-page principle, real words with romanization, a 12-word drill, answer key and a one-page master sheet.',
      ctaPaidTag: 'PAID · $4.99 · 32-PAGE PDF', ctaPaidTitle: 'Korean Pronunciation Rules & Drill Book',
      ctaPaidDesc: '32 A4 pages · 238 drills · answer key · weekly recording log · tear-out master sheet.',
      ctaPaidBtn: 'Get the drill book →',
      ctaFreeTag: 'FREE · 5-PAGE SAMPLE', ctaFreeTitle: 'Pronunciation Rules — Free Sample',
      ctaFreeDesc: 'The 7 batchim sounds, linking and nasalization, with a mini drill.',
      ctaFreeBtn: 'Download the free sample →',
      ctaExtraLabel: 'All products:',
      footerNote: 'Free practice · No account needed',
      footerKiosk: '☕ Café Kiosk Simulator', footerNumbers: '123 Numbers & Counters', footerKiip: 'KIIP CBT Practice', footerStore: 'Gumroad store',
      ruleNames: { link: 'Linking', cluster: 'Double batchim', neutral: 'Final sound', nasal: 'Nasalization', lateral: 'Lateralization', tensify: 'Tensification', aspirate: 'Aspiration', hdrop: 'H-drop', palatal: 'Palatalization', ninsert: 'N-insertion', fixed: 'Fixed word' }
    },
    ja: {
      brandSub: '韓国語の発音',
      navKiosk: '← カフェ キオスク',
      navNumbers: '123 数字',
      navKiip: 'KIIP CBT',
      heroKicker: '無料 WEB ツール · 03',
      heroTitle: '韓国語 発音コンバーター',
      heroLead: '韓国語の単語や短いフレーズを入力すると、実際の発音が分かります。パッチム、二重パッチム、連音、鼻音化、流音化、濃音化、激音化、ㅎ脱落、口蓋音化を段階ごとに適用します。',
      ruleSevenLabel: '7つの代表音', ruleSevenText: 'ㄱ · ㄴ · ㄷ · ㄹ · ㅁ · ㅂ · ㅇ',
      ruleDoubleLabel: '11の二重パッチム', ruleDoubleText: 'ㄳ ㄵ ㄶ ㄺ ㄻ ㄼ ㄽ ㄾ ㄿ ㅀ ㅄ',
      convKicker: '01 — 変換', convTitle: '韓国語の単語を入力',
      inputAria: '韓国語の単語または短いフレーズ',
      chipsLabel: '例で試す',
      srcLabel: '単語', sylLabel: '音節ごと', badgesLabel: '適用されたルール',
      emptyMsg: '韓国語の単語を入力してください（例：국물、같이、읽다）。',
      noteApplied: 'カッコ内は標準発音（표준 발음법）です。つづりは変わりません。',
      noChange: 'つづりどおりに読みます — 音の変化なし。',
      notesKicker: 'FIELD NOTES', notesTitle: '覚えておきたい4つの落とし穴',
      notes: [
        { ko: '같이 [가치] · 밭에 [바테]', txt: '口蓋音化はㅣの前だけ。他の母音では連音だけが起きます。' },
        { ko: '읽고 [일꼬] · 읽다 [익따]', txt: 'ㄺのㄹが残るのはㄱの前だけ。ほかの子音の前ではㄹは消えます。' },
        { ko: '밟다 [밥따] · 넓다 [널따]', txt: '밟-だけが[ㅂ]の音を保つ例外的なㄼです。' },
        { ko: '값 [갑] · 값이 [갑씨]', txt: '母音の前でㅅが移り、濃音のまま残ります。' }
      ],
      quizKicker: '02 — スピードクイズ', quizTitle: '10秒 発音クイズ',
      quizLead: 'ランダム5問、1問10秒。実際の発音を選んでください。',
      quizStart: 'クイズを始める', quizStartMeta: '全5問 · 1問10秒',
      quizQuestionOf: '第{i}問 / {n}問',
      quizPrompt: 'この単語はどう発音する？',
      quizScoreLabel: '正解',
      quizCorrect: '正解！', quizWrong: '惜しい', quizTimeUp: '時間切れ',
      quizAnswerWas: '正解：{a}', quizNext: '次へ →', quizSeeResult: '結果を見る →', quizRetry: 'もう一度',
      quizResultLabel: 'スコア',
      badge5: '発音マスター', badge5sub: '音の変化を迷わず言えます。',
      badge34: 'あと一歩', badge34sub: '変換タブでルールを見直してもう一度。',
      badge02: 'もう一度チャレンジ', badge02sub: '上の単語チップで練習してから再挑戦。',
      quizResultCtaLabel: '32ページ全部が欲しい？',
      quizResultCtaPaid: 'Korean Pronunciation Drill Book（$4.99）→', quizResultCtaFree: '無料サンプル5ページ',
      keyKicker: 'ルール凡例', keyTitle: 'ルールバッジ',
      ctaKicker: 'ドリルブック',
      ctaTitle: 'ルールを、紙で反復練習。',
      ctaBody: 'Korean Pronunciation Rules & Drill Book — A4 32ページのPDF。7つの代表音、11の二重パッチム、6つの音韻ルール（連音・鼻音化・流音化・濃音化・激音化・ㅎ脱落と口蓋音化）を、1ルール1ページの原理＋実単語とローマ字＋12語ドリル＋解答＋1ページ早見表で。',
      ctaPaidTag: '有料 · $4.99 · 32ページ PDF', ctaPaidTitle: 'Korean Pronunciation Rules & Drill Book',
      ctaPaidDesc: 'A4 32ページ · 238問ドリル · 解答 · 週間録音ログ · 切り離せる早見表。',
      ctaPaidBtn: 'ドリルブックを購入 →',
      ctaFreeTag: '無料 · 5ページ サンプル', ctaFreeTitle: 'Pronunciation Rules — Free Sample',
      ctaFreeDesc: '7つの代表音、連音、鼻音化とミニドリル。',
      ctaFreeBtn: '無料サンプルをダウンロード →',
      ctaExtraLabel: 'すべての商品：',
      footerNote: '無料で練習 · 登録不要',
      footerKiosk: '☕ カフェ キオスク', footerNumbers: '123 数字・助数詞', footerKiip: 'KIIP CBT 模擬試験', footerStore: 'Gumroad ストア',
      ruleNames: { link: '連音', cluster: '二重パッチム', neutral: '代表音', nasal: '鼻音化', lateral: '流音化', tensify: '濃音化', aspirate: '激音化', hdrop: 'ㅎ脱落', palatal: '口蓋音化', ninsert: 'ㄴ添加', fixed: '例外語' }
    },
    es: {
      brandSub: 'Pronunciación coreana',
      navKiosk: '← Kiosco de café',
      navNumbers: '123 Números',
      navKiip: 'KIIP CBT',
      heroKicker: 'HERRAMIENTA WEB GRATIS · 03',
      heroTitle: 'Conversor de pronunciación coreana',
      heroLead: 'Escribe una palabra coreana y mira cómo se dice de verdad. Batchim, batchim doble, enlace, nasalización, lateralización, tensificación, aspiración, pérdida de ㅎ y palatalización — paso a paso.',
      ruleSevenLabel: '7 sonidos finales', ruleSevenText: 'ㄱ · ㄴ · ㄷ · ㄹ · ㅁ · ㅂ · ㅇ',
      ruleDoubleLabel: '11 batchim dobles', ruleDoubleText: 'ㄳ ㄵ ㄶ ㄺ ㄻ ㄼ ㄽ ㄾ ㄿ ㅀ ㅄ',
      convKicker: '01 — CONVERSOR', convTitle: 'Escribe una palabra coreana',
      inputAria: 'Palabra o frase corta en coreano',
      chipsLabel: 'Prueba',
      srcLabel: 'Palabra', sylLabel: 'Sílaba a sílaba', badgesLabel: 'Reglas aplicadas',
      emptyMsg: 'Escribe una palabra coreana, por ejemplo 국물, 같이 o 읽다.',
      noteApplied: 'Los corchetes marcan la pronunciación estándar (표준 발음법). La ortografía no cambia.',
      noChange: 'Se lee como está escrito — sin cambio de sonido.',
      notesKicker: 'FIELD NOTES', notesTitle: 'Cuatro trampas que recordar',
      notes: [
        { ko: '같이 [가치] · 밭에 [바테]', txt: 'Solo la vocal 이 palataliza ㄷ y ㅌ. Las demás vocales solo enlazan.' },
        { ko: '읽고 [일꼬] · 읽다 [익따]', txt: 'ㄺ conserva la ㄹ solo antes de ㄱ. Ante otras consonantes, la ㄹ es muda.' },
        { ko: '밟다 [밥따] · 넓다 [널따]', txt: '밟- es el único ㄼ que conserva el sonido [ㅂ].' },
        { ko: '값 [갑] · 값이 [갑씨]', txt: 'Ante vocal, la ㅅ pasa a la sílaba siguiente y se mantiene tensa.' }
      ],
      quizKicker: '02 — QUIZ RÁPIDO', quizTitle: 'Quiz de pronunciación en 10 segundos',
      quizLead: '5 palabras al azar. 10 segundos cada una. Elige cómo se dice.',
      quizStart: 'Empezar el quiz', quizStartMeta: '5 preguntas · 10 segundos cada una',
      quizQuestionOf: 'Pregunta {i} de {n}',
      quizPrompt: '¿Cómo se pronuncia esta palabra?',
      quizScoreLabel: 'Aciertos',
      quizCorrect: '¡Correcto!', quizWrong: 'Casi', quizTimeUp: 'Se acabó el tiempo',
      quizAnswerWas: 'Respuesta: [{a}]', quizNext: 'Siguiente →', quizSeeResult: 'Ver resultado →', quizRetry: 'Intentar de nuevo',
      quizResultLabel: 'TU PUNTAJE',
      badge5: 'Maestro de la pronunciación', badge5sub: 'Todos los cambios de sonido, sin dudar.',
      badge34: 'Casi lo tienes', badge34sub: 'Repasa las reglas en el conversor y vuelve a intentarlo.',
      badge02: 'Sigue practicando', badge02sub: 'Prueba las palabras de arriba y repite el quiz.',
      quizResultCtaLabel: '¿Quieres las 32 páginas?',
      quizResultCtaPaid: 'Ver Korean Pronunciation Drill Book — $4.99 →', quizResultCtaFree: 'Muestra gratis de 5 páginas',
      keyKicker: 'CLAVE DE REGLAS', keyTitle: 'Insignias de reglas',
      ctaKicker: 'LIBRO DE EJERCICIOS',
      ctaTitle: 'Todas las reglas, con ejercicios.',
      ctaBody: 'Korean Pronunciation Rules & Drill Book — PDF A4 de 32 páginas: los 7 sonidos finales, los 11 batchim dobles y seis reglas de cambio de sonido (enlace, nasalización, lateralización, tensificación, aspiración, pérdida de ㅎ y palatalización), cada una con una página de principio, palabras reales con romanización, 12 ejercicios, respuestas y una hoja resumen.',
      ctaPaidTag: 'PAGO · $4.99 · PDF DE 32 PÁGINAS', ctaPaidTitle: 'Korean Pronunciation Rules & Drill Book',
      ctaPaidDesc: '32 páginas A4 · 238 ejercicios · respuestas · registro semanal de grabación · hoja resumen.',
      ctaPaidBtn: 'Comprar el libro →',
      ctaFreeTag: 'GRATIS · MUESTRA DE 5 PÁGINAS', ctaFreeTitle: 'Pronunciation Rules — Free Sample',
      ctaFreeDesc: 'Los 7 sonidos finales, enlace y nasalización, con un mini ejercicio.',
      ctaFreeBtn: 'Descargar la muestra gratis →',
      ctaExtraLabel: 'Todos los productos:',
      footerNote: 'Práctica gratuita · Sin cuenta',
      footerKiosk: '☕ Kiosco de café', footerNumbers: '123 Números y contadores', footerKiip: 'Simulacro KIIP CBT', footerStore: 'Tienda Gumroad',
      ruleNames: { link: 'Enlace', cluster: 'Batchim doble', neutral: 'Sonido final', nasal: 'Nasalización', lateral: 'Lateralización', tensify: 'Tensificación', aspirate: 'Aspiración', hdrop: 'Pérdida de ㅎ', palatal: 'Palatalización', ninsert: 'Inserción de ㄴ', fixed: 'Palabra fija' }
    }
  };

  /* ================================================================== */
  /* 7. State and helpers                                                */
  /* ================================================================== */

  var state = { lang: 'en', text: '국물', quiz: null };
  var QUIZ_LEN = 5;
  var QUESTION_MS = 10000;
  var timerId = null;
  var autoNextTimer = null;

  function ui() { return I18N[state.lang]; }
  function $(id) { return document.getElementById(id); }
  function setText(id, text) { var el = $(id); if (el) el.textContent = text; }
  function ruleName(type) { var rn = ui().ruleNames; return rn[type] || type; }
  function ruleKo(type) { return RULE_KO[type] || type; }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ================================================================== */
  /* 8. Chrome (language-dependent static text)                          */
  /* ================================================================== */

  function renderChrome() {
    var t = ui();
    document.documentElement.lang = state.lang;
    document.title = t.heroTitle + ' — Blueskies Korean Study';

    setText('brandSub', t.brandSub);
    setText('navKiosk', t.navKiosk);
    setText('navNumbers', t.navNumbers);
    setText('navKiip', t.navKiip);
    setText('heroKicker', t.heroKicker);
    setText('heroTitle', t.heroTitle);
    setText('heroLead', t.heroLead);
    setText('ruleSevenLabel', t.ruleSevenLabel);
    setText('ruleSevenText', t.ruleSevenText);
    setText('ruleDoubleLabel', t.ruleDoubleLabel);
    setText('ruleDoubleText', t.ruleDoubleText);

    setText('convKicker', t.convKicker);
    setText('convTitle', t.convTitle);
    var inp = $('soundInput');
    if (inp) inp.setAttribute('aria-label', t.inputAria);
    setText('chipsLabel', t.chipsLabel);
    setText('srcLabel', t.srcLabel);
    setText('sylLabel', t.sylLabel);
    setText('badgesLabel', t.badgesLabel);

    setText('notesKicker', t.notesKicker);
    setText('notesTitle', t.notesTitle);
    var notesHtml = '';
    for (var ni = 0; ni < t.notes.length; ni++) {
      notesHtml += '<li><div class="notes-ko">' + esc(t.notes[ni].ko) + '</div><div class="notes-txt">' + esc(t.notes[ni].txt) + '</div></li>';
    }
    $('notesList').innerHTML = notesHtml;

    setText('quizKicker', t.quizKicker);
    setText('quizTitle', t.quizTitle);

    setText('keyKicker', t.keyKicker);
    setText('keyTitle', t.keyTitle);
    var keyHtml = '';
    for (var ki = 0; ki < RULES.length; ki++) {
      var r = RULES[ki];
      keyHtml += '<li class="t-' + r.type + '"><div class="key-head"><span class="key-dot" aria-hidden="true"></span><span class="key-ko">' + esc(r.ko) + '</span><span class="key-loc">' + esc(t.ruleNames[r.type] || '') + '</span></div><div class="key-eg">' + esc(r.eg) + '</div></li>';
    }
    $('keyList').innerHTML = keyHtml;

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
    setText('footerNumbers', t.footerNumbers);
    setText('footerKiip', t.footerKiip);
    setText('footerStore', t.footerStore);
    setText('footerNote', t.footerNote);

    var btns = document.querySelectorAll('.lang-switch button');
    for (var b = 0; b < btns.length; b++) {
      var on = btns[b].getAttribute('data-lang') === state.lang;
      btns[b].classList.toggle('active', on);
      btns[b].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  /* ================================================================== */
  /* 9. Converter rendering                                              */
  /* ================================================================== */

  function renderChips() {
    var html = '';
    var cur = state.text.trim();
    for (var i = 0; i < CHIPS.length; i++) {
      html += '<button type="button" class="chip-btn' + (cur === CHIPS[i] ? ' active' : '') + '" data-word="' + esc(CHIPS[i]) + '" lang="ko">' + esc(CHIPS[i]) + '</button>';
    }
    $('wordChips').innerHTML = html;
  }

  function renderConverter() {
    var t = ui();
    var raw = state.text;
    var res = convertPhrase(raw.trim());
    renderChips();
    if (!res.hasHangul) {
      $('resultBlock').hidden = true;
      $('emptyMsg').hidden = false;
      $('emptyMsg').textContent = t.emptyMsg;
      return;
    }
    $('resultBlock').hidden = false;
    $('emptyMsg').hidden = true;

    $('srcOut').textContent = raw.trim();
    $('pronOut').textContent = '[' + res.out + ']';
    $('romOut').textContent = res.rom;

    // syllable strip
    var sylHtml = '';
    for (var wi = 0; wi < res.words.length; wi++) {
      if (wi > 0) sylHtml += '<span class="syl-space" aria-hidden="true"></span>';
      var w = res.words[wi];
      for (var k = 0; k < w.syls.length; k++) {
        var s = w.syls[k];
        var changed = s.out !== s.orig;
        var cls = 'syl-chip' + (changed ? ' changed' : '');
        var inner = '';
        if (changed) inner += '<span class="sc-orig">' + esc(s.orig) + '</span><span class="sc-arrow" aria-hidden="true">→</span>';
        inner += '<span class="sc-pron">' + esc(s.out) + '</span>';
        if (changed && s.types.length) {
          var names = [];
          for (var ti = 0; ti < s.types.length; ti++) names.push(ruleName(s.types[ti]));
          inner += '<span class="sc-rule">' + esc(names.join(' · ')) + '</span>';
        }
        sylHtml += '<span class="' + cls + '">' + inner + '</span>';
      }
    }
    $('sylStrip').innerHTML = sylHtml;

    // rule badges (step by step)
    var badgesHtml = '';
    if (res.steps.length) {
      for (var si = 0; si < res.steps.length; si++) {
        var st = res.steps[si];
        badgesHtml += '<span class="rb t-' + st.type + '" data-rule="' + esc(st.type) + '">' +
          '<span class="rb-row"><i class="rb-num">' + (si + 1) + '</i><b class="rb-ko" lang="ko">' + esc(ruleKo(st.type)) + '</b><em class="rb-loc">' + esc(ruleName(st.type)) + '</em></span>' +
          '<span class="rb-detail" lang="ko">' + esc(st.detail) + '</span></span>';
      }
    } else {
      badgesHtml = '<span class="rb t-neutral" data-rule="none"><span class="rb-row"><i class="rb-num">✓</i><b class="rb-ko">' + esc(t.noChange) + '</b></span></span>';
    }
    $('ruleBadges').innerHTML = badgesHtml;
    $('ruleNote').textContent = t.noteApplied;
  }

  /* ================================================================== */
  /* 10. Quiz                                                            */
  /* ================================================================== */

  function quizExplanation(word) {
    var r = convertWord(word);
    var parts = [];
    for (var i = 0; i < r.steps.length; i++) {
      var st = r.steps[i];
      parts.push(esc(ruleName(st.type)) + ' · ' + esc(st.detail));
    }
    return parts.join(' &nbsp;·&nbsp; ');
  }

  function buildQuestions() {
    var pool = shuffle(QUIZ_BANK).slice(0, QUIZ_LEN);
    var qs = [];
    for (var i = 0; i < pool.length; i++) {
      var item = pool[i];
      var opts = shuffle([item.pron].concat(item.wrong));
      qs.push({
        word: item.word,
        answer: item.pron,
        options: opts
      });
    }
    return qs;
  }

  function startQuiz() {
    clearAutoNext();
    stopTimerLoop();
    state.quiz = { active: true, done: false, qs: buildQuestions(), idx: 0, score: 0, answered: false, picked: null, deadline: 0 };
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
    stopTimerLoop();
    renderQuiz();
    clearAutoNext();
    autoNextTimer = setTimeout(nextQuestion, ok ? 1200 : 1900);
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

  function clearAutoNext() {
    if (autoNextTimer) { clearTimeout(autoNextTimer); autoNextTimer = null; }
  }

  function startTimerLoop() {
    stopTimerLoop();
    timerId = setInterval(tickTimer, 100);
  }

  function stopTimerLoop() {
    if (timerId) { clearInterval(timerId); timerId = null; }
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

  function renderQuiz() {
    var t = ui();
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
            '<a class="q-cta-primary" href="' + LINKS.drill + '" target="_blank" rel="noopener">' + esc(t.quizResultCtaPaid) + '</a>' +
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
      optsHtml += '<button type="button" class="' + cls + '" data-opt="' + i + '" lang="ko"' + (answered ? ' disabled' : '') + '>' +
        '<span class="q-key">' + keys[i] + '</span><span class="q-val">[' + esc(cur.options[i]) + ']</span></button>';
    }

    var fb = '';
    if (answered) {
      var ok = q.picked >= 0 && cur.options[q.picked] === cur.answer;
      var head = ok ? ('✓ ' + esc(t.quizCorrect)) : (q.picked < 0 ? ('⏱ ' + esc(t.quizTimeUp)) : ('✗ ' + esc(t.quizWrong)));
      var ans = ok ? '' : '<span class="q-ans">' + esc(t.quizAnswerWas.replace('{a}', cur.answer)) + '</span>';
      var last = q.idx === q.qs.length - 1;
      fb = '<div class="q-fb ' + (ok ? 'ok' : 'bad') + '" aria-live="polite"><span>' + head + (ans ? ' · ' + ans : '') + '</span>' +
        '<button type="button" class="q-next" id="quizNext">' + esc(last ? t.quizSeeResult : t.quizNext) + '</button></div>' +
        '<div class="q-exp">' + quizExplanation(cur.word) + '</div>';
    }

    var left = answered ? 0 : Math.max(0, (q.deadline - performance.now()) / 1000);

    body.innerHTML =
      '<div class="q-top"><span>' + esc(t.quizQuestionOf.replace('{i}', q.idx + 1).replace('{n}', QUIZ_LEN)) + '</span>' +
        '<span class="q-score">' + esc(t.quizScoreLabel) + ' ' + q.score + ' / ' + QUIZ_LEN + '</span></div>' +
      '<div class="q-timer"><div class="q-timer-bar" id="qTimerBar"></div></div>' +
      '<div class="q-timer-row"><span>⏱ ' + (QUESTION_MS / 1000) + 's</span><span><span id="qTimerNum">' + (left ? left.toFixed(1) : '0.0') + '</span>s</span></div>' +
      '<div class="q-tag">' + esc(t.quizPrompt) + '</div>' +
      '<div class="q-cue is-word" lang="ko">' + esc(cur.word) + '</div>' +
      '<div class="q-opts">' + optsHtml + '</div>' +
      fb;

    if (!answered) paintTimer(left);
  }

  /* ================================================================== */
  /* 11. Events & init                                                   */
  /* ================================================================== */

  function setText2(text) {
    state.text = text;
    var inp = $('soundInput');
    if (inp.value !== text) inp.value = text;
    renderConverter();
  }

  function setLang(lang) {
    if (!I18N[lang]) return;
    state.lang = lang;
    try { localStorage.setItem('sound.lang', lang); } catch (e) {}
    renderChrome();
    renderConverter();
    renderQuiz();
  }

  function pickInitialLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && I18N[q]) return q;
    var saved = null;
    try { saved = localStorage.getItem('sound.lang'); } catch (e) {}
    if (saved && I18N[saved]) return saved;
    var nav = (navigator.language || 'en').toLowerCase();
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('es') === 0) return 'es';
    return 'en';
  }

  function bindEvents() {
    var inp = $('soundInput');
    inp.addEventListener('input', function () {
      state.text = inp.value;
      renderConverter();
    });
    $('clearBtn').addEventListener('click', function () {
      setText2('');
      inp.focus();
    });
    $('wordChips').addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.chip-btn') : null;
      if (!btn) return;
      setText2(btn.getAttribute('data-word') || '');
    });
    var langBtns = document.querySelectorAll('.lang-switch button');
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener('click', function (e) {
        setLang(e.currentTarget.getAttribute('data-lang'));
      });
    }
    $('quizBody').addEventListener('click', function (e) {
      var tgt = e.target;
      if (!tgt || !tgt.closest) return;
      if (tgt.closest('#quizStart')) { startQuiz(); return; }
      if (tgt.closest('#quizRetry')) { startQuiz(); return; }
      if (tgt.closest('#quizNext')) { nextQuestion(); return; }
      var opt = tgt.closest('.q-opt');
      if (opt) {
        var idx = parseInt(opt.getAttribute('data-opt'), 10);
        if (!isNaN(idx)) answerQuestion(idx);
      }
    });
  }

  function init() {
    state.text = $('soundInput').value;
    state.lang = pickInitialLang();
    bindEvents();
    renderChrome();
    renderConverter();
    renderQuiz();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  // Exposed for automated tests and reuse in the console
  window.KorPron = {
    convert: convertPhrase,
    convertWord: convertWord,
    romanize: romanize,
    QUIZ_BANK: QUIZ_BANK,
    CHIPS: CHIPS,
    RULES: RULES
  };
})();
