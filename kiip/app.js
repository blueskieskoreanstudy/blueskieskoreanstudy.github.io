/* Blueskies Korean Study — KIIP Citizenship CBT Practice (free web tool 04)
   Vanilla JS, no dependencies, no external API.
   All questions are ORIGINAL items written from objective facts about the Republic of Korea
   (constitution, history, geography, society, culture, economy). No past or sample exam items
   from the Ministry of Justice / KIIP are copied or adapted. */
(function () {
  'use strict';

  var LINKS = {
    prep: 'https://blueskies34.gumroad.com/l/kiip-citizenship-prep',
    sample: 'https://blueskies34.gumroad.com/l/kiip-citizenship-prep-free-sample',
    store: 'https://blueskies34.gumroad.com',
    official: 'https://www.kiiptest.org/guide/compre-evaluation'
  };

  var DISCLAIMER = 'Independent study aid · Not affiliated with the Ministry of Justice or KIIP · Unofficial original practice questions.';

  /* ================================================================== */
  /* 1. Subjects & question bank (original items, objective facts)       */
  /* ================================================================== */

  var SUBJECTS = [
    { id: 'korean',  ko: '한국어',        en: 'Korean Language',     chip: '한국어' },
    { id: 'general', ko: '대한민국 일반',  en: 'Korea General',       chip: '대한민국 일반' },
    { id: 'geo',     ko: '지리와 기후',    en: 'Geography & Climate', chip: '지리·기후' },
    { id: 'society', ko: '사회',          en: 'Society',             chip: '사회' },
    { id: 'culture', ko: '문화',          en: 'Culture',             chip: '문화' },
    { id: 'history', ko: '역사',          en: 'History',             chip: '역사' },
    { id: 'law',     ko: '법과 정치',      en: 'Law & Politics',      chip: '법·정치' },
    { id: 'economy', ko: '경제',          en: 'Economy',             chip: '경제' }
  ];

  var SUBJECT_BY_ID = {};
  SUBJECTS.forEach(function (s) { SUBJECT_BY_ID[s.id] = s; });

  /* --- 64 multiple-choice items (8 per subject) --- */
  var MCQ = [
    /* 한국어 */
    { s: 'korean', q: '대한민국에서 한국어를 적을 때 쓰는 문자는 무엇인가요?', qEn: 'Which writing system is used to write Korean?',
      o: ['한글', '로마자', '가나', '한자'], oEn: ['Hangul', 'Roman letters', 'Kana', 'Hanja'], a: 0,
      e: '한글은 세종대왕 때 만들어졌어요.', eEn: 'Hangul was created during the reign of King Sejong.' },
    { s: 'korean', q: '‘밥’을 높여 이르는 말은 무엇인가요?', qEn: 'What is the honorific word for “meal”?',
      o: ['진지', '댁', '연세', '성함'], oEn: ['jinji (honorific meal)', 'daek (honorific house)', 'yeonse (honorific age)', 'seongham (honorific name)'], a: 0,
      e: '‘밥’의 높임말은 ‘진지’예요.', eEn: 'The honorific form of bap (meal) is jinji.' },
    { s: 'korean', q: '‘나이’를 높여 이르는 말은 무엇인가요?', qEn: 'What is the honorific word for “age”?',
      o: ['연세', '진지', '댁', '성함'], oEn: ['yeonse', 'jinji', 'daek', 'seongham'], a: 0,
      e: '‘나이’의 높임말은 ‘연세’예요.', eEn: 'The honorific form of nai (age) is yeonse.' },
    { s: 'korean', q: '다른 사람의 ‘집’을 높여 이르는 말은 무엇인가요?', qEn: 'What is the honorific word for another person’s “house”?',
      o: ['댁', '진지', '연세', '성함'], oEn: ['daek', 'jinji', 'yeonse', 'seongham'], a: 0,
      e: '다른 사람의 집은 ‘댁’이라고 높여 말해요.', eEn: 'Another person’s house is called daek in honorific speech.' },
    { s: 'korean', q: '한글의 기본 자음은 모두 몇 개인가요?', qEn: 'How many basic consonants does Hangul have?',
      o: ['10개', '14개', '19개', '24개'], oEn: ['10', '14', '19', '24'], a: 1,
      e: '기본 자음은 14개, 기본 모음은 10개예요.', eEn: 'There are 14 basic consonants and 10 basic vowels.' },
    { s: 'korean', q: '다음 중 주어를 나타내는 조사는 무엇인가요?', qEn: 'Which particle marks the subject of a sentence?',
      o: ['이/가', '을/를', '에서', '와/과'], oEn: ['i/ga', 'eul/reul', 'eseo', 'wa/gwa'], a: 0,
      e: '‘이/가’는 주격 조사, ‘을/를’은 목적격 조사예요.', eEn: 'i/ga is the subject particle; eul/reul is the object particle.' },
    { s: 'korean', q: '‘먹다’의 과거형은 무엇인가요?', qEn: 'What is the past tense form of “먹다 (eat)”?',
      o: ['먹는다', '먹었다', '먹겠다', '먹어라'], oEn: ['meongneunda (present)', 'meogeotda (past)', 'meokgetda (future)', 'meogeora (imperative)'], a: 1,
      e: '‘-었다/았다’를 붙이면 과거를 나타내요. 먹다 → 먹었다.', eEn: 'Add -eotda/atda to show the past: meokda → meogeotda.' },
    { s: 'korean', q: '다음 중 반대말(반의어)이 바르게 짝지어진 것은 무엇인가요?', qEn: 'Which pair is a correct pair of opposites?',
      o: ['크다–작다', '많다–많다', '오다–왔다', '좋다–좋아하다'], oEn: ['big–small', 'many–many', 'come–came', 'good–like'], a: 0,
      e: '‘크다’의 반대말은 ‘작다’예요.', eEn: 'The opposite of keuda (big) is jakda (small).' },

    /* 대한민국 일반 */
    { s: 'general', q: '대한민국의 수도는 어디인가요?', qEn: 'What is the capital of the Republic of Korea?',
      o: ['부산', '서울', '인천', '대전'], oEn: ['Busan', 'Seoul', 'Incheon', 'Daejeon'], a: 1,
      e: '대한민국의 수도는 서울특별시예요.', eEn: 'The capital is Seoul, a special city.' },
    { s: 'general', q: '대한민국의 국화는 무엇인가요?', qEn: 'What is the national flower of Korea?',
      o: ['무궁화', '진달래', '개나리', '벚꽃'], oEn: ['Mugunghwa (rose of Sharon)', 'Azalea', 'Forsythia', 'Cherry blossom'], a: 0,
      e: '무궁화는 대한민국의 국화예요.', eEn: 'Mugunghwa, the rose of Sharon, is the national flower.' },
    { s: 'general', q: '대한민국의 국가(國歌)는 무엇인가요?', qEn: 'What is the national anthem of Korea?',
      o: ['아리랑', '애국가', '도라지타령', '새타령'], oEn: ['Arirang', 'Aegukga', 'Doraji Taryeong', 'Sae Taryeong'], a: 1,
      e: '대한민국의 국가는 애국가예요.', eEn: 'The national anthem is Aegukga.' },
    { s: 'general', q: '다음 중 대한민국의 국경일이 아닌 것은 무엇인가요?', qEn: 'Which of these is NOT a national holiday (국경일) of Korea?',
      o: ['3·1절', '광복절', '어린이날', '한글날'], oEn: ['March 1 Independence Movement Day', 'Liberation Day (Aug 15)', 'Children’s Day (May 5)', 'Hangul Day (Oct 9)'], a: 2,
      e: '5대 국경일은 3·1절, 제헌절, 광복절, 개천절, 한글날이에요. 어린이날은 국경일이 아니에요.', eEn: 'The five national holidays are March 1, Constitution Day, Liberation Day, National Foundation Day and Hangul Day. Children’s Day is not one of them.' },
    { s: 'general', q: '광복절은 언제인가요?', qEn: 'When is Liberation Day?',
      o: ['3월 1일', '7월 17일', '8월 15일', '10월 3일'], oEn: ['March 1', 'July 17', 'August 15', 'October 3'], a: 2,
      e: '광복절은 8월 15일이에요.', eEn: 'Liberation Day is August 15.' },
    { s: 'general', q: '대한민국 정부가 수립된 날은 언제인가요?', qEn: 'When was the government of the Republic of Korea established?',
      o: ['1919년 4월 11일', '1945년 8월 15일', '1948년 8월 15일', '1950년 6월 25일'], oEn: ['April 11, 1919', 'August 15, 1945', 'August 15, 1948', 'June 25, 1950'], a: 2,
      e: '대한민국 정부는 1948년 8월 15일에 수립되었어요.', eEn: 'The government was established on August 15, 1948.' },
    { s: 'general', q: '태극기의 네 모서리에 있는 네 괘는 무엇인가요?', qEn: 'What are the four trigrams in the corners of the Taegeukgi?',
      o: ['건·곤·감·리', '수·화·목·금', '봄·여름·가을·겨울', '동·서·남·북'], oEn: ['Geon, Gon, Gam, Ri', 'Water, Fire, Wood, Metal', 'Spring, Summer, Autumn, Winter', 'East, West, South, North'], a: 0,
      e: '건(하늘), 곤(땅), 감(물), 리(불)를 뜻해요.', eEn: 'They represent heaven (geon), earth (gon), water (gam) and fire (ri).' },
    { s: 'general', q: '한글날은 언제인가요?', qEn: 'When is Hangul Day?',
      o: ['10월 3일', '10월 9일', '3월 1일', '8월 15일'], oEn: ['October 3', 'October 9', 'March 1', 'August 15'], a: 1,
      e: '한글날은 10월 9일이에요. 10월 3일은 개천절이에요.', eEn: 'Hangul Day is October 9. October 3 is National Foundation Day.' },

    /* 지리와 기후 */
    { s: 'geo', q: '대한민국에서 가장 높은 산은 어디인가요?', qEn: 'What is the highest mountain in Korea?',
      o: ['한라산', '지리산', '설악산', '태백산'], oEn: ['Hallasan', 'Jirisan', 'Seoraksan', 'Taebaeksan'], a: 0,
      e: '제주도에 있는 한라산이 1,947m로 가장 높아요.', eEn: 'Hallasan on Jeju Island is the highest, at 1,947 m.' },
    { s: 'geo', q: '대한민국(남한)에서 가장 긴 강은 어디인가요?', qEn: 'Which is the longest river in South Korea?',
      o: ['한강', '금강', '낙동강', '영산강'], oEn: ['Han River', 'Geum River', 'Nakdong River', 'Yeongsan River'], a: 2,
      e: '낙동강이 약 510km로 가장 길어요.', eEn: 'The Nakdong River is the longest, at about 510 km.' },
    { s: 'geo', q: '서울의 중심을 흐르는 강은 어디인가요?', qEn: 'Which river flows through the center of Seoul?',
      o: ['대동강', '한강', '금강', '섬진강'], oEn: ['Taedong River', 'Han River', 'Geum River', 'Seomjin River'], a: 1,
      e: '한강이 서울을 가로질러 흘러요.', eEn: 'The Han River runs through Seoul.' },
    { s: 'geo', q: '대한민국의 동쪽 바다는 어디인가요?', qEn: 'What is the sea to the east of Korea?',
      o: ['서해', '남해', '동해', '황해'], oEn: ['West Sea', 'South Sea', 'East Sea', 'Yellow Sea'], a: 2,
      e: '동쪽은 동해, 서쪽은 서해, 남쪽은 남해예요.', eEn: 'The east is the East Sea, the west the West Sea, and the south the South Sea.' },
    { s: 'geo', q: '다음 중 제주도의 특징으로 맞는 것은 무엇인가요?', qEn: 'Which is a correct feature of Jeju Island?',
      o: ['화산 활동으로 만들어진 섬이다', '모래로만 이루어진 인공 섬이다', '빙하가 녹아 만들어진 섬이다', '사막 한가운데 있는 섬이다'],
      oEn: ['It is an island formed by volcanic activity', 'It is an artificial island made of sand', 'It is an island formed by melting glaciers', 'It is an island in the middle of a desert'], a: 0,
      e: '제주도는 화산 활동으로 형성되었고, 한라산이 중심에 있어요.', eEn: 'Jeju was formed by volcanic activity, with Hallasan at its center.' },
    { s: 'geo', q: '대한민국의 행정구역 중 가장 큰 섬은 어디인가요?', qEn: 'What is the largest island in Korea?',
      o: ['거제도', '강화도', '제주도', '울릉도'], oEn: ['Geojedo', 'Ganghwado', 'Jejudo', 'Ulleungdo'], a: 2,
      e: '제주도가 대한민국에서 가장 큰 섬이에요.', eEn: 'Jejudo is the largest island in Korea.' },
    { s: 'geo', q: '대한민국의 인구가 가장 많은 도(道)는 어디인가요?', qEn: 'Which province has the largest population?',
      o: ['경기도', '강원도', '전라남도', '충청북도'], oEn: ['Gyeonggi-do', 'Gangwon-do', 'Jeollanam-do', 'Chungcheongbuk-do'], a: 0,
      e: '경기도에 전체 인구의 많은 부분이 모여 살아요.', eEn: 'Gyeonggi-do is home to the largest share of the population.' },
    { s: 'geo', q: '독도는 행정구역상 어디에 속하나요?', qEn: 'Which administrative district does Dokdo belong to?',
      o: ['경상북도 울릉군', '강원도 속초시', '제주특별자치도', '전라남도 신안군'], oEn: ['Ulleung-gun, Gyeongsangbuk-do', 'Sokcho-si, Gangwon-do', 'Jeju Special Self-Governing Province', 'Sinan-gun, Jeollanam-do'], a: 0,
      e: '독도는 경상북도 울릉군 울릉읍 독도리에 속해요.', eEn: 'Dokdo belongs to Dokdo-ri, Ulleung-eup, Ulleung-gun, Gyeongsangbuk-do.' },

    /* 사회 */
    { s: 'society', q: '다음 중 대한민국의 4대 사회보험에 해당하지 않는 것은 무엇인가요?', qEn: 'Which is NOT one of the four major social insurances in Korea?',
      o: ['국민연금', '건강보험', '고용보험', '화재보험'], oEn: ['National Pension', 'Health Insurance', 'Employment Insurance', 'Fire Insurance'], a: 3,
      e: '4대 사회보험은 국민연금, 건강보험, 고용보험, 산업재해보상보험이에요.', eEn: 'The four are the National Pension, Health Insurance, Employment Insurance and Industrial Accident Compensation Insurance.' },
    { s: 'society', q: '대한민국의 의무 교육은 모두 몇 년인가요?', qEn: 'How many years of education are compulsory in Korea?',
      o: ['3년', '6년', '9년', '12년'], oEn: ['3 years', '6 years', '9 years', '12 years'], a: 2,
      e: '초등학교 6년과 중학교 3년, 모두 9년이 의무 교육이에요.', eEn: 'Six years of elementary school plus three years of middle school make nine compulsory years.' },
    { s: 'society', q: '대한민국 선거에서 투표할 수 있는 나이는 몇 세 이상인가요?', qEn: 'From what age can a person vote in Korean elections?',
      o: ['만 16세', '만 17세', '만 18세', '만 20세'], oEn: ['16', '17', '18', '20'], a: 2,
      e: '공직선거법상 선거권은 만 18세 이상에게 있어요.', eEn: 'By election law, citizens aged 18 or older have the right to vote.' },
    { s: 'society', q: '외국인이 출생 외에 대한민국 국적을 취득하는 방법은 무엇인가요?', qEn: 'Besides birth, how can a foreigner acquire Korean nationality?',
      o: ['귀화', '유학', '취업', '이민'], oEn: ['Naturalization', 'Studying abroad', 'Employment', 'Migration'], a: 0,
      e: '국적법상 국적 취득 방법에는 출생, 인지, 귀화, 수반취득이 있어요.', eEn: 'Under the Nationality Act, nationality can be acquired by birth, recognition, naturalization or acquisition with a parent.' },
    { s: 'society', q: '국민이 주소를 시·군·구에 등록하는 제도는 무엇인가요?', qEn: 'What is the system where residents register their address with the local government?',
      o: ['주민등록제도', '국민연금제도', '건강보험제도', '주택청약제도'], oEn: ['Resident registration system', 'National Pension system', 'Health Insurance system', 'Housing subscription system'], a: 0,
      e: '주민등록제도는 국민의 거주 관계를 시·군·구에 등록하는 제도예요.', eEn: 'The resident registration system records where people live with their city, county or district.' },
    { s: 'society', q: '법무부가 외국인의 한국 사회 적응을 돕기 위해 운영하는 프로그램은 무엇인가요?', qEn: 'Which program does the Ministry of Justice run to help immigrants adapt to Korean society?',
      o: ['사회통합프로그램(KIIP)', '주민등록제도', '국민기초생활보장', '주택청약제도'], oEn: ['Social Integration Program (KIIP)', 'Resident registration system', 'Basic Livelihood Security', 'Housing subscription system'], a: 0,
      e: '사회통합프로그램(KIIP)은 법무부가 운영하고 한국이민재단이 평가를 맡아요.', eEn: 'The Ministry of Justice runs KIIP, and the Korea Immigration Foundation handles its assessments.' },
    { s: 'society', q: '대한민국에서 시장·군수·구청장은 어떻게 선출되나요?', qEn: 'How are mayors and district heads elected in Korea?',
      o: ['대통령이 임명한다', '국회가 뽑는다', '주민이 직접 선거로 뽑는다', '도지사가 임명한다'], oEn: ['The President appoints them', 'The National Assembly elects them', 'Residents elect them directly', 'The provincial governor appoints them'], a: 2,
      e: '지방자치단체장은 주민의 직접 선거로 선출돼요.', eEn: 'Local government heads are chosen by direct election of residents.' },
    { s: 'society', q: '국가인권위원회의 역할은 무엇인가요?', qEn: 'What is the role of the National Human Rights Commission of Korea?',
      o: ['인권 침해를 조사하고 구제를 권고한다', '세금을 걷는다', '선거를 관리한다', '물가를 정한다'], oEn: ['It investigates human rights violations and recommends remedies', 'It collects taxes', 'It runs elections', 'It sets prices'], a: 0,
      e: '국가인권위원회는 인권 침해를 조사하고 구제를 권고하는 국가기관이에요.', eEn: 'It is the national body that investigates rights violations and recommends remedies.' },

    /* 문화 */
    { s: 'culture', q: '설날에 먹는 대표 음식은 무엇인가요?', qEn: 'What is the representative food eaten on Seollal (Lunar New Year)?',
      o: ['떡국', '송편', '삼계탕', '팥죽'], oEn: ['Tteokguk (rice cake soup)', 'Songpyeon (rice cakes)', 'Samgyetang (ginseng chicken soup)', 'Patjuk (red bean porridge)'], a: 0,
      e: '설날에는 떡국을 먹고, 추석에는 송편을 먹어요.', eEn: 'People eat tteokguk on Seollal and songpyeon on Chuseok.' },
    { s: 'culture', q: '추석은 음력으로 언제인가요?', qEn: 'When is Chuseok on the lunar calendar?',
      o: ['1월 1일', '5월 5일', '8월 15일', '12월 31일'], oEn: ['January 1', 'May 5', 'August 15', 'December 31'], a: 2,
      e: '추석은 음력 8월 15일이에요.', eEn: 'Chuseok falls on the 15th day of the 8th lunar month.' },
    { s: 'culture', q: '대한민국의 전통 의상은 무엇인가요?', qEn: 'What is the traditional clothing of Korea?',
      o: ['한복', '기모노', '치파오', '아오자이'], oEn: ['Hanbok', 'Kimono', 'Qipao', 'Ao dai'], a: 0,
      e: '한복은 대한민국의 전통 의상이에요.', eEn: 'Hanbok is the traditional Korean clothing.' },
    { s: 'culture', q: '한옥에서 겨울철 방을 따뜻하게 하는 전통 난방 방식은 무엇인가요?', qEn: 'What is the traditional heating method that warms rooms in a hanok?',
      o: ['온돌', '에어컨', '벽난로', '태양열'], oEn: ['Ondol (floor heating)', 'Air conditioner', 'Fireplace', 'Solar heating'], a: 0,
      e: '한옥은 온돌로 방을 따뜻하게 하고, 마루로 여름을 시원하게 보내요.', eEn: 'Hanok homes use ondol floor heating in winter and wooden maru floors in summer.' },
    { s: 'culture', q: '대한민국을 대표하는 발효 음식으로, 주로 배추에 양념을 버무려 만드는 것은 무엇인가요?', qEn: 'Which Korean fermented food is made mainly by seasoning cabbage?',
      o: ['김치', '비빔밥', '불고기', '냉면'], oEn: ['Kimchi', 'Bibimbap', 'Bulgogi', 'Naengmyeon'], a: 0,
      e: '김치는 채소를 소금에 절여 양념과 함께 발효시킨 음식이에요.', eEn: 'Kimchi is made by salting vegetables and fermenting them with seasoning.' },
    { s: 'culture', q: '대한민국의 전통 무예에서 발전해 올림픽 정식 종목이 된 스포츠는 무엇인가요?', qEn: 'Which sport grew from a Korean martial art and became an official Olympic sport?',
      o: ['태권도', '유도', '씨름', '검도'], oEn: ['Taekwondo', 'Judo', 'Ssireum', 'Kendo'], a: 0,
      e: '태권도는 2000년 시드니 올림픽부터 정식 종목이 되었어요.', eEn: 'Taekwondo became an official Olympic medal sport at Sydney 2000.' },
    { s: 'culture', q: '다음 중 한국의 전통 현악기는 무엇인가요?', qEn: 'Which of these is a traditional Korean string instrument?',
      o: ['가야금', '장구', '꽹과리', '징'], oEn: ['Gayageum', 'Janggu (drum)', 'Kkwaenggwari (gong)', 'Jing (gong)'], a: 0,
      e: '가야금은 현악기이고, 장구·꽹과리·징은 타악기예요.', eEn: 'The gayageum is a string instrument; janggu, kkwaenggwari and jing are percussion.' },
    { s: 'culture', q: '다음 중 대한민국의 전통 명절이 아닌 것은 무엇인가요?', qEn: 'Which of these is NOT a traditional Korean holiday?',
      o: ['설날', '추석', '단오', '크리스마스'], oEn: ['Seollal', 'Chuseok', 'Dano', 'Christmas'], a: 3,
      e: '설날, 추석, 단오는 한국의 전통 명절이에요.', eEn: 'Seollal, Chuseok and Dano are traditional Korean holidays.' },

    /* 역사 */
    { s: 'history', q: '3·1 운동이 일어난 해는 언제인가요?', qEn: 'In what year did the March 1st Movement take place?',
      o: ['1905년', '1919년', '1945년', '1950년'], oEn: ['1905', '1919', '1945', '1950'], a: 1,
      e: '1919년 3월 1일에 전국에서 독립을 외친 운동이었어요.', eEn: 'On March 1, 1919, people across Korea called for independence.' },
    { s: 'history', q: '광복을 맞은 해는 언제인가요?', qEn: 'In what year did Korea gain liberation?',
      o: ['1910년', '1919년', '1945년', '1948년'], oEn: ['1910', '1919', '1945', '1948'], a: 2,
      e: '1945년 8월 15일 일본이 항복하면서 광복을 맞았어요.', eEn: 'Korea was liberated on August 15, 1945, when Japan surrendered.' },
    { s: 'history', q: '한국전쟁이 일어난 해는 언제인가요?', qEn: 'In what year did the Korean War begin?',
      o: ['1948년', '1950년', '1953년', '1960년'], oEn: ['1948', '1950', '1953', '1960'], a: 1,
      e: '한국전쟁은 1950년 6월 25일에 시작되었어요.', eEn: 'The Korean War began on June 25, 1950.' },
    { s: 'history', q: '한국전쟁의 휴전협정이 체결된 해는 언제인가요?', qEn: 'In what year was the Korean War armistice signed?',
      o: ['1950년', '1951년', '1953년', '1955년'], oEn: ['1950', '1951', '1953', '1955'], a: 2,
      e: '1953년 7월 27일에 휴전협정이 체결되었어요.', eEn: 'The armistice agreement was signed on July 27, 1953.' },
    { s: 'history', q: '조선을 건국한 인물은 누구인가요?', qEn: 'Who founded the Joseon dynasty?',
      o: ['왕건', '이성계', '단군왕검', '이순신'], oEn: ['Wang Geon', 'Yi Seong-gye', 'Dangun Wanggeom', 'Yi Sun-sin'], a: 1,
      e: '이성계가 1392년에 조선을 건국했어요.', eEn: 'Yi Seong-gye founded Joseon in 1392.' },
    { s: 'history', q: '고려를 건국한 인물은 누구인가요?', qEn: 'Who founded the Goryeo dynasty?',
      o: ['왕건', '이성계', '세종대왕', '김유신'], oEn: ['Wang Geon', 'Yi Seong-gye', 'King Sejong', 'Kim Yu-sin'], a: 0,
      e: '왕건이 918년에 고려를 건국했어요.', eEn: 'Wang Geon founded Goryeo in 918.' },
    { s: 'history', q: '한글을 창제한 조선의 왕은 누구인가요?', qEn: 'Which Joseon king created Hangul?',
      o: ['태조', '세종대왕', '정조', '영조'], oEn: ['King Taejo', 'King Sejong the Great', 'King Jeongjo', 'King Yeongjo'], a: 1,
      e: '세종대왕이 1443년에 한글을 창제하고 1446년에 반포했어요.', eEn: 'King Sejong created Hangul in 1443 and published it in 1446.' },
    { s: 'history', q: '임진왜란 때 일본군을 물리친 장군은 누구인가요?', qEn: 'Which general defeated the Japanese navy during the Imjin War?',
      o: ['강감찬', '을지문덕', '이순신', '김유신'], oEn: ['Gang Gam-chan', 'Eulji Mundeok', 'Yi Sun-sin', 'Kim Yu-sin'], a: 2,
      e: '1592년 임진왜란 때 이순신 장군이 큰 공을 세웠어요.', eEn: 'Admiral Yi Sun-sin played a key role in the Imjin War that began in 1592.' },

    /* 법과 정치 */
    { s: 'law', q: '대한민국 헌법상 대통령의 임기는 몇 년인가요?', qEn: 'How long is the term of the President under the Korean Constitution?',
      o: ['3년', '4년', '5년 (단임)', '6년'], oEn: ['3 years', '4 years', '5 years (single term)', '6 years'], a: 2,
      e: '헌법 제70조에 따라 대통령의 임기는 5년이며, 다시 할 수 없어요.', eEn: 'Under Article 70, the President serves one 5-year term and cannot be re-elected.' },
    { s: 'law', q: '대한민국 국회의원의 임기는 몇 년인가요?', qEn: 'How long is the term of a National Assembly member?',
      o: ['2년', '4년', '5년', '6년'], oEn: ['2 years', '4 years', '5 years', '6 years'], a: 1,
      e: '헌법 제42조에 따라 국회의원의 임기는 4년이에요.', eEn: 'Under Article 42, members of the National Assembly serve four years.' },
    { s: 'law', q: '대한민국에서 법률을 만드는 기관은 어디인가요?', qEn: 'Which body makes laws in Korea?',
      o: ['국회', '법원', '정부', '헌법재판소'], oEn: ['National Assembly', 'Courts', 'Government', 'Constitutional Court'], a: 0,
      e: '입법권은 국회에 있어요(헌법 제40조).', eEn: 'Legislative power belongs to the National Assembly (Article 40).' },
    { s: 'law', q: '대한민국에서 행정권을 행사하는 기관은 어디인가요?', qEn: 'Which body exercises executive power in Korea?',
      o: ['국회', '법원', '대통령을 중심으로 한 정부', '선거관리위원회'], oEn: ['National Assembly', 'Courts', 'The government led by the President', 'National Election Commission'], a: 2,
      e: '행정권은 대통령을 수반으로 하는 정부에 속해요(헌법 제66조).', eEn: 'Executive power belongs to the government led by the President (Article 66).' },
    { s: 'law', q: '대한민국에서 사법권을 행사하는 기관은 어디인가요?', qEn: 'Which body exercises judicial power in Korea?',
      o: ['국회', '법원', '검찰', '경찰'], oEn: ['National Assembly', 'Courts', 'Prosecution', 'Police'], a: 1,
      e: '사법권은 법원에 속해요(헌법 제101조).', eEn: 'Judicial power belongs to the courts (Article 101).' },
    { s: 'law', q: '다음 중 대한민국 헌법이 보장하는 국민의 기본권이 아닌 것은 무엇인가요?', qEn: 'Which is NOT a basic right guaranteed by the Korean Constitution?',
      o: ['평등권', '참정권', '사회권', '왕권'], oEn: ['Right to equality', 'Right to participate in politics', 'Right to a humane life (social rights)', 'Royal authority'], a: 3,
      e: '기본권에는 평등권, 자유권, 참정권, 사회권, 청구권이 있어요.', eEn: 'Basic rights include equality, freedom, political participation, social rights and the right to claim remedies.' },
    { s: 'law', q: '대한민국 헌법이 처음 제정·공포된 날은 언제인가요?', qEn: 'When was the first Constitution of Korea promulgated?',
      o: ['1919년 4월 11일', '1948년 7월 17일', '1948년 8월 15일', '1987년 2월 25일'], oEn: ['April 11, 1919', 'July 17, 1948', 'August 15, 1948', 'February 25, 1987'], a: 1,
      e: '1948년 7월 17일에 제헌헌법이 공포되었고, 이 날을 제헌절로 기념해요.', eEn: 'The first Constitution was promulgated on July 17, 1948, now marked as Constitution Day.' },
    { s: 'law', q: '대한민국 국회는 단원제와 양원제 중 어느 것인가요?', qEn: 'Is the National Assembly of Korea unicameral or bicameral?',
      o: ['단원제', '양원제', '삼원제', '없음'], oEn: ['Unicameral', 'Bicameral', 'Tricameral', 'None'], a: 0,
      e: '대한민국 국회는 단원제예요.', eEn: 'The National Assembly is unicameral.' },

    /* 경제 */
    { s: 'economy', q: '대한민국의 화폐 단위는 무엇인가요?', qEn: 'What is the currency unit of Korea?',
      o: ['원', '엔', '위안', '달러'], oEn: ['Won', 'Yen', 'Yuan', 'Dollar'], a: 0,
      e: '대한민국의 화폐는 원(₩)이에요.', eEn: 'The Korean currency is the won.' },
    { s: 'economy', q: '대한민국의 중앙은행은 어디인가요?', qEn: 'What is the central bank of Korea?',
      o: ['한국은행', '국민은행', '신한은행', '산업은행'], oEn: ['Bank of Korea', 'KB Kookmin Bank', 'Shinhan Bank', 'Korea Development Bank'], a: 0,
      e: '한국은행이 대한민국의 중앙은행이에요.', eEn: 'The Bank of Korea is the central bank.' },
    { s: 'economy', q: '대한민국에서 부가가치세의 일반 세율은 몇 %인가요?', qEn: 'What is the standard VAT rate in Korea?',
      o: ['5%', '10%', '15%', '20%'], oEn: ['5%', '10%', '15%', '20%'], a: 1,
      e: '부가가치세법상 일반 세율은 10%예요.', eEn: 'The standard VAT rate under the VAT Act is 10%.' },
    { s: 'economy', q: '물가가 계속해서 오르는 경제 현상을 무엇이라고 하나요?', qEn: 'What is the economic phenomenon of continuously rising prices called?',
      o: ['인플레이션', '디플레이션', '경기 침체', '무역 흑자'], oEn: ['Inflation', 'Deflation', 'Recession', 'Trade surplus'], a: 0,
      e: '물가가 계속 오르는 현상을 인플레이션이라고 해요.', eEn: 'Continuously rising prices are called inflation.' },
    { s: 'economy', q: '물가가 계속해서 내려가는 경제 현상을 무엇이라고 하나요?', qEn: 'What is the economic phenomenon of continuously falling prices called?',
      o: ['인플레이션', '디플레이션', '고금리', '환율 상승'], oEn: ['Inflation', 'Deflation', 'High interest rates', 'Rising exchange rate'], a: 1,
      e: '물가가 계속 내려가는 현상을 디플레이션이라고 해요.', eEn: 'Continuously falling prices are called deflation.' },
    { s: 'economy', q: '시장에서 물건의 가격은 주로 무엇에 따라 결정되나요?', qEn: 'What mainly determines the price of goods in a market?',
      o: ['수요와 공급', '날씨', '광고만', '인구 나이'], oEn: ['Supply and demand', 'The weather', 'Advertising alone', 'The age of the population'], a: 0,
      e: '가격은 주로 수요와 공급에 따라 결정돼요.', eEn: 'Prices are mainly set by supply and demand.' },
    { s: 'economy', q: '은행에 돈을 맡기면 은행이 주는 대가는 무엇인가요?', qEn: 'What does a bank pay you when you deposit money?',
      o: ['이자', '월급', '세금', '보험료'], oEn: ['Interest', 'Salary', 'Tax', 'Insurance premium'], a: 0,
      e: '은행에 돈을 맡기면 그 대가로 이자를 받아요.', eEn: 'When you deposit money, the bank pays you interest.' },
    { s: 'economy', q: '다음 중 경제 활동의 세 가지 기본 요소가 아닌 것은 무엇인가요?', qEn: 'Which is NOT one of the three basic economic activities?',
      o: ['생산', '소비', '분배', '운동'], oEn: ['Production', 'Consumption', 'Distribution', 'Exercise'], a: 3,
      e: '경제 활동은 크게 생산·분배·소비로 나뉘어요.', eEn: 'Economic activity is divided into production, distribution and consumption.' }
  ];

  /* --- 48 OX items (6 per subject) --- */
  var OX = [
    /* 한국어 */
    { s: 'korean', t: '‘밥’의 높임말은 ‘진지’이다.', tEn: 'The honorific word for bap (meal) is jinji.', a: true,
      e: '‘밥’의 높임말은 ‘진지’예요.', eEn: 'The honorific form of bap is jinji.' },
    { s: 'korean', t: '‘나이’의 높임말은 ‘댁’이다.', tEn: 'The honorific word for nai (age) is daek.', a: false,
      e: '‘나이’의 높임말은 ‘연세’예요. ‘댁’은 집의 높임말이에요.', eEn: 'The honorific for age is yeonse. Daek is the honorific for house.' },
    { s: 'korean', t: '한글의 기본 모음은 10개이다.', tEn: 'Hangul has 10 basic vowels.', a: true,
      e: '기본 모음은 10개(ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ)예요.', eEn: 'There are 10 basic vowels.' },
    { s: 'korean', t: '‘먹다’의 과거형은 ‘먹었다’이다.', tEn: 'The past tense of meokda (eat) is meogeotda.', a: true,
      e: '‘-었다/았다’를 붙여 과거를 나타내요.', eEn: 'Add -eotda/atda to make the past tense.' },
    { s: 'korean', t: '‘크다’의 반대말은 ‘작다’이다.', tEn: 'The opposite of keuda (big) is jakda (small).', a: true,
      e: '‘크다’와 ‘작다’는 반의어예요.', eEn: 'Keuda and jakda are opposites.' },
    { s: 'korean', t: '한국어에서 목적어를 나타내는 조사는 ‘이/가’이다.', tEn: 'In Korean, i/ga is the particle that marks the object.', a: false,
      e: '목적어는 ‘을/를’로 나타내고, ‘이/가’는 주어를 나타내요.', eEn: 'The object is marked by eul/reul; i/ga marks the subject.' },

    /* 대한민국 일반 */
    { s: 'general', t: '대한민국의 수도는 부산이다.', tEn: 'The capital of Korea is Busan.', a: false,
      e: '수도는 서울특별시예요.', eEn: 'The capital is Seoul.' },
    { s: 'general', t: '태극기는 대한민국의 국기이다.', tEn: 'The Taegeukgi is the national flag of Korea.', a: true,
      e: '태극기는 대한민국의 국기예요.', eEn: 'The Taegeukgi is the national flag.' },
    { s: 'general', t: '광복절은 3월 1일이다.', tEn: 'Liberation Day is March 1.', a: false,
      e: '광복절은 8월 15일이고, 3월 1일은 3·1절이에요.', eEn: 'Liberation Day is August 15; March 1 is Independence Movement Day.' },
    { s: 'general', t: '무궁화는 대한민국의 국화이다.', tEn: 'Mugunghwa is the national flower of Korea.', a: true,
      e: '무궁화는 대한민국의 국화예요.', eEn: 'Mugunghwa is the national flower.' },
    { s: 'general', t: '대한민국 정부는 1948년 8월 15일에 수립되었다.', tEn: 'The government of the Republic of Korea was established on August 15, 1948.', a: true,
      e: '대한민국 정부는 1948년 8월 15일에 수립되었어요.', eEn: 'The government was established on August 15, 1948.' },
    { s: 'general', t: '제헌절은 7월 17일이다.', tEn: 'Constitution Day is July 17.', a: true,
      e: '제헌절은 1948년 7월 17일 헌법 공포를 기념하는 날이에요.', eEn: 'Constitution Day marks the promulgation of the Constitution on July 17, 1948.' },

    /* 지리와 기후 */
    { s: 'geo', t: '대한민국에서 가장 높은 산은 한라산이다.', tEn: 'The highest mountain in Korea is Hallasan.', a: true,
      e: '한라산은 1,947m로 대한민국에서 가장 높아요.', eEn: 'Hallasan is the highest, at 1,947 m.' },
    { s: 'geo', t: '서울에는 낙동강이 흐른다.', tEn: 'The Nakdong River flows through Seoul.', a: false,
      e: '서울에는 한강이 흘러요. 낙동강은 영남 지역을 흘러요.', eEn: 'The Han River flows through Seoul. The Nakdong flows through the Yeongnam region.' },
    { s: 'geo', t: '대한민국의 서쪽 바다는 동해이다.', tEn: 'The sea to the west of Korea is the East Sea.', a: false,
      e: '서쪽은 서해, 동쪽은 동해예요.', eEn: 'The west is the West Sea; the east is the East Sea.' },
    { s: 'geo', t: '제주도는 화산 활동으로 만들어진 섬이다.', tEn: 'Jeju Island was formed by volcanic activity.', a: true,
      e: '제주도는 화산 활동으로 생긴 화산섬이에요.', eEn: 'Jeju is a volcanic island.' },
    { s: 'geo', t: '대한민국의 영토는 한반도와 그 부속 도서로 한다.', tEn: 'The territory of Korea consists of the Korean Peninsula and its attached islands.', a: true,
      e: '헌법 제3조에 정해져 있어요.', eEn: 'This is set out in Article 3 of the Constitution.' },
    { s: 'geo', t: '대한민국은 사계절이 없는 열대 기후 지역이다.', tEn: 'Korea is a tropical region without four seasons.', a: false,
      e: '대한민국은 사계절이 뚜렷한 온대 기후 지역이에요.', eEn: 'Korea has a temperate climate with four distinct seasons.' },

    /* 사회 */
    { s: 'society', t: '대한민국에는 국민연금·건강보험·고용보험·산업재해보상보험의 4대 사회보험이 있다.', tEn: 'Korea has four major social insurances: National Pension, Health, Employment and Industrial Accident Compensation.', a: true,
      e: '이 네 가지를 4대 사회보험이라고 해요.', eEn: 'These four are called the four major social insurances.' },
    { s: 'society', t: '대한민국의 의무 교육은 초등학교 6년과 중학교 3년, 모두 9년이다.', tEn: 'Compulsory education in Korea is 6 years of elementary and 3 years of middle school, 9 years in total.', a: true,
      e: '초등학교 6년과 중학교 3년이 의무 교육이에요.', eEn: 'Six years of elementary and three years of middle school are compulsory.' },
    { s: 'society', t: '대한민국 선거에서 투표는 만 16세부터 할 수 있다.', tEn: 'In Korean elections, you can vote from age 16.', a: false,
      e: '선거권은 만 18세 이상에게 있어요.', eEn: 'The right to vote starts at age 18.' },
    { s: 'society', t: '외국인은 귀화를 통해 대한민국 국적을 취득할 수 있다.', tEn: 'A foreigner can acquire Korean nationality through naturalization.', a: true,
      e: '귀화는 국적법이 정한 국적 취득 방법 중 하나예요.', eEn: 'Naturalization is one way to acquire nationality under the Nationality Act.' },
    { s: 'society', t: '사회통합프로그램(KIIP)은 법무부가 운영한다.', tEn: 'The Social Integration Program (KIIP) is run by the Ministry of Justice.', a: true,
      e: 'KIIP는 법무부가 운영하고 한국이민재단이 평가를 맡아요.', eEn: 'The Ministry of Justice runs KIIP; the Korea Immigration Foundation handles assessments.' },
    { s: 'society', t: '대한민국의 시장·군수·구청장은 대통령이 임명한다.', tEn: 'Mayors and district heads in Korea are appointed by the President.', a: false,
      e: '지방자치단체장은 주민이 직접 선거로 뽑아요.', eEn: 'Local government heads are chosen by direct election of residents.' },

    /* 문화 */
    { s: 'culture', t: '설날에는 떡국을 먹는다.', tEn: 'People eat tteokguk on Seollal.', a: true,
      e: '설날에 떡국을 먹는 풍습이 있어요.', eEn: 'Eating tteokguk is a Seollal custom.' },
    { s: 'culture', t: '추석은 양력 8월 15일이다.', tEn: 'Chuseok is on August 15 of the solar calendar.', a: false,
      e: '추석은 음력 8월 15일이에요. 양력 8월 15일은 광복절이에요.', eEn: 'Chuseok is the 15th day of the 8th lunar month. August 15 on the solar calendar is Liberation Day.' },
    { s: 'culture', t: '한복은 한국의 전통 의상이다.', tEn: 'Hanbok is the traditional clothing of Korea.', a: true,
      e: '한복은 한국의 전통 의상이에요.', eEn: 'Hanbok is traditional Korean clothing.' },
    { s: 'culture', t: '태권도는 한국의 전통 무예에서 발전한 스포츠이다.', tEn: 'Taekwondo is a sport that developed from a Korean traditional martial art.', a: true,
      e: '태권도는 2000년 시드니 올림픽부터 정식 종목이 되었어요.', eEn: 'Taekwondo became an official Olympic sport at Sydney 2000.' },
    { s: 'culture', t: '한옥의 전통 난방 방식은 온돌이다.', tEn: 'The traditional heating method of a hanok is ondol.', a: true,
      e: '한옥은 온돌로 방을 따뜻하게 해요.', eEn: 'Hanok homes warm rooms with ondol floor heating.' },
    { s: 'culture', t: '김치는 발효시키지 않고 바로 먹는 음식이다.', tEn: 'Kimchi is eaten fresh without fermentation.', a: false,
      e: '김치는 채소를 절여 발효시킨 음식이에요.', eEn: 'Kimchi is made by salting and fermenting vegetables.' },

    /* 역사 */
    { s: 'history', t: '3·1 운동은 1919년에 일어났다.', tEn: 'The March 1st Movement took place in 1919.', a: true,
      e: '1919년 3월 1일에 일어났어요.', eEn: 'It took place on March 1, 1919.' },
    { s: 'history', t: '광복은 1919년에 이루어졌다.', tEn: 'Korea was liberated in 1919.', a: false,
      e: '광복은 1945년에 이루어졌어요.', eEn: 'Korea was liberated in 1945.' },
    { s: 'history', t: '한국전쟁은 1950년에 일어났다.', tEn: 'The Korean War began in 1950.', a: true,
      e: '1950년 6월 25일에 시작되었어요.', eEn: 'It began on June 25, 1950.' },
    { s: 'history', t: '한글은 세종대왕 때 만들어졌다.', tEn: 'Hangul was created during the reign of King Sejong.', a: true,
      e: '세종대왕이 1443년에 창제했어요.', eEn: 'King Sejong created it in 1443.' },
    { s: 'history', t: '고조선을 건국한 인물은 이성계이다.', tEn: 'Gojoseon was founded by Yi Seong-gye.', a: false,
      e: '고조선은 단군왕검이 건국했고, 이성계는 조선을 건국했어요.', eEn: 'Gojoseon was founded by Dangun Wanggeom; Yi Seong-gye founded Joseon.' },
    { s: 'history', t: '조선은 1392년에 건국되었다.', tEn: 'Joseon was founded in 1392.', a: true,
      e: '이성계가 1392년에 조선을 건국했어요.', eEn: 'Yi Seong-gye founded Joseon in 1392.' },

    /* 법과 정치 */
    { s: 'law', t: '대한민국 대통령의 임기는 4년이다.', tEn: 'The President of Korea serves a 4-year term.', a: false,
      e: '대통령의 임기는 5년 단임이에요.', eEn: 'The President serves a single 5-year term.' },
    { s: 'law', t: '대한민국 국회의원의 임기는 4년이다.', tEn: 'Members of the National Assembly serve four years.', a: true,
      e: '헌법 제42조에 정해져 있어요.', eEn: 'This is set out in Article 42 of the Constitution.' },
    { s: 'law', t: '대한민국은 입법·행정·사법의 삼권분립을 채택하고 있다.', tEn: 'Korea adopts the separation of legislative, executive and judicial powers.', a: true,
      e: '국회(입법), 정부(행정), 법원(사법)이 권력을 나누어 가져요.', eEn: 'The National Assembly (legislative), government (executive) and courts (judicial) share power.' },
    { s: 'law', t: '대한민국에서 법률을 만드는 권력은 법원에 있다.', tEn: 'In Korea, the power to make laws belongs to the courts.', a: false,
      e: '법률을 만드는 입법권은 국회에 있어요.', eEn: 'Legislative power to make laws belongs to the National Assembly.' },
    { s: 'law', t: '대한민국 국민은 직접 선거로 대통령을 뽑는다.', tEn: 'Korean citizens elect the President by direct vote.', a: true,
      e: '대통령은 국민의 보통·평등·직접·비밀선거로 선출돼요.', eEn: 'The President is elected by universal, equal, direct and secret ballot.' },
    { s: 'law', t: '대한민국 국회는 양원제이다.', tEn: 'The National Assembly of Korea is bicameral.', a: false,
      e: '대한민국 국회는 단원제예요.', eEn: 'The National Assembly is unicameral.' },

    /* 경제 */
    { s: 'economy', t: '대한민국의 화폐 단위는 원이다.', tEn: 'The currency unit of Korea is the won.', a: true,
      e: '대한민국의 화폐는 원(₩)이에요.', eEn: 'The Korean currency is the won.' },
    { s: 'economy', t: '대한민국의 중앙은행은 국민은행이다.', tEn: 'The central bank of Korea is KB Kookmin Bank.', a: false,
      e: '중앙은행은 한국은행이에요.', eEn: 'The central bank is the Bank of Korea.' },
    { s: 'economy', t: '대한민국의 부가가치세 일반 세율은 20%이다.', tEn: 'The standard VAT rate in Korea is 20%.', a: false,
      e: '부가가치세 일반 세율은 10%예요.', eEn: 'The standard VAT rate is 10%.' },
    { s: 'economy', t: '물가가 계속 올라가는 현상을 인플레이션이라고 한다.', tEn: 'Continuously rising prices are called inflation.', a: true,
      e: '맞아요. 반대로 계속 내려가면 디플레이션이에요.', eEn: 'Correct. Continuously falling prices are deflation.' },
    { s: 'economy', t: '물건의 가격은 주로 수요와 공급에 따라 결정된다.', tEn: 'Prices of goods are mainly determined by supply and demand.', a: true,
      e: '수요와 공급이 만나는 곳에서 가격이 정해져요.', eEn: 'Price is set where supply and demand meet.' },
    { s: 'economy', t: '은행에 돈을 맡기면 이자를 받을 수 있다.', tEn: 'When you deposit money in a bank, you can receive interest.', a: true,
      e: '예금하면 그 대가로 이자를 받아요.', eEn: 'A deposit earns interest.' }
  ];

  var MOCK_SIZE = 20;
  var MOCK_SECONDS = 600;   /* 10 minutes */
  var MOCK_PASS = 12;       /* 12 / 20 = 60 points */
  var OX_SIZE = 10;

  /* ================================================================== */
  /* 2. UI strings (KO / EN)                                             */
  /* ================================================================== */

  var I18N = {
    ko: {
      brandSub: 'KIIP CITIZENSHIP CBT',
      heroKicker: 'FREE WEB TOOL · 04',
      heroTitle: '한국 귀화(KIIP) CBT 모의고사 연습',
      heroLead: '사회통합프로그램(KIIP) 귀화용 종합평가를 준비하는 분들을 위한 무료 연습 도구예요. 대한민국 헌법·역사·지리·사회·문화·경제의 객관적 사실로 새로 쓴 자체 창작 문제로, 실전 20문항 CBT 모의고사(10분) · 스피드 OX 10문항 · 과목별 집중 연습을 풀어 볼 수 있어요. 쉬운 한국어를 기본으로, 필요하면 영어 보조를 켜고 끌 수 있어요.',
      ruleTag1: '실제 시험', ruleText1: '45문항 · 70분 · 100점 만점',
      ruleTag2: '합격', ruleText2: '60점 이상 (소수점 이하 절사)',
      ruleTag3: '객관식', ruleText3: '36문항 65점 + 작문 10점 + 구술 25점',
      modeKicker: 'PRACTICE MODES', modeKickerKo: '연습 방식',
      modeTitle: '어떻게 연습할까요?',
      modeMockName: '실전 CBT 모의고사', modeMockMeta: '20문항 · 10분 · 60점 합격선',
      modeOxName: '스피드 OX', modeOxMeta: '10문항 · 바로 정답·해설',
      modeFocusName: '과목별 집중 연습', modeFocusMeta: '8과목 중 선택 · 8문항',
      assistText: '영어 보조',
      assistNote: '켜면 문제·보기·해설 아래에 영어가 함께 나와요. 한국어가 기본이에요.',
      howtoKicker: 'HOW TO USE', howtoKickerKo: '풀이 안내',
      howtoTitle: '이 도구 사용법',
      howtoList: [
        '<b>실전 CBT 모의고사</b> — 20문항, 10분 타이머예요. 아래 OMR 번호를 눌러 문제 사이를 이동하고, 다 풀면 제출하세요.',
        '<b>스피드 OX</b> — 10문항이에요. O 또는 X를 누르면 바로 정답과 한 줄 해설이 나와요.',
        '<b>과목별 집중 연습</b> — 8과목 중 하나를 골라 8문항을 풀어요. 답을 고르면 바로 채점되고 해설이 나와요.',
        '<b>결과 화면</b> — 점수, 합격선(60점) 여부, 과목별 취약점 막대, 틀린 문제 복습을 보여 줘요.',
        '<b>문제은행</b> — 8과목 객관식 64문항 + OX 48문항, 모두 이 도구를 위해 새로 쓴 자체 창작 문제예요.'
      ],
      factsKicker: 'EXAM FACTS', factsKickerKo: '시험 정보',
      factsTitle: '실제 귀화용 종합평가',
      factsList: [
        { fk: '총 45문항 · 70분 · 100점 만점', fkEn: '45 questions · 70 min · 100 points' },
        { fk: '객관식 36문항 (50분, 65점)', fkEn: '36 multiple-choice (50 min, 65 pts)' },
        { fk: '작문 1문제 (10분, 10점) · 200자 원고지', fkEn: '1 writing task (10 min, 10 pts) · 200-character grid' },
        { fk: '구술 5문항 (10분, 25점)', fkEn: '5 oral questions (10 min, 25 pts)' },
        { fk: '합격: 100점 만점에 60점 이상 (소수점 이하 절사)', fkEn: 'Pass: 60 or more out of 100 (decimals dropped)' },
        { fk: '응시 방식: PBT(OMR 카드) 또는 CBT(컴퓨터)', fkEn: 'Format: PBT (OMR card) or CBT (computer)' }
      ],
      factsWarn: '이 연습 도구의 모의고사는 객관식 20문항 · 10분 · 문항당 5점이에요. 60점(12/20) 이상을 합격선으로 안내해요. 실제 시험과 문항 수·배점이 달라요.',
      factsNote: '규정은 바뀔 수 있어요. 공식 안내: <a href="https://www.kiiptest.org/guide/compre-evaluation" target="_blank" rel="noopener">한국이민재단 kiiptest.org</a> · 사회통합정보망 socinet.go.kr',
      subjKicker: '8 SUBJECTS', subjKickerKo: '과목별 문항',
      subjTitle: '문제은행 한눈에',
      subjCount: function (m, x) { return '객관식 ' + m + ' · OX ' + x; },
      ctaKicker: 'KIIP PREP BOOK',
      ctaTitle: '8과목 핵심 요약 + OX 150제, 종이로 한 번 더.',
      ctaBody: '실제 귀화용 종합평가는 객관식 36문항(65점)에 작문(10점)과 구술(25점)이 더해져요. 8과목 핵심 사실 요약, 자체 창작 OX 150제, 작문 원고지 양식과 구술 대비 카드가 담긴 PDF로 마무리해 보세요.',
      ctaPaidTag: 'PAID · $4.99 · PDF',
      ctaPaidTitle: 'KIIP Citizenship Prep — 8 Subjects & OX 150',
      ctaPaidDesc: '8과목 핵심 요약 · OX 150제 · 작문·구술 대비 카드 (PDF)',
      ctaPaidBtn: '준비집 보러 가기 →',
      ctaFreeTag: 'FREE · SAMPLE PDF',
      ctaFreeTitle: 'KIIP Citizenship Prep — Free Sample',
      ctaFreeDesc: '무료 샘플로 먼저 확인해 보세요.',
      ctaFreeBtn: '무료 샘플 받기 →',
      ctaExtraLabel: '전체 상품:',
      ctaOfficial: '공식 KIIP 안내 (kiiptest.org)',
      footerNote: '무료 연습 · 가입 없음',
      footerSound: 'Korean Pronunciation',
      /* mode panel */
      mockDesc: '20문항을 10분 안에 풀어요. 문항당 5점(총 100점)으로 보고, 60점(12/20) 이상이면 합격선이에요. 답을 고르면 바로 채점하지 않고, 제출한 뒤에 점수와 과목별 취약점을 보여 줘요.',
      oxDesc: 'OX 10문항이에요. O 또는 X를 고르면 바로 정답과 한 줄 해설이 나와요. 8과목 전체에서 무작위로 출제돼요.',
      focusDesc: '과목 하나를 골라 8문항을 풀어요. 답을 고르면 바로 정답과 해설이 나와요.',
      pickSubjectMock: '출제 과목 (선택 없음 = 8과목 전체)',
      pickSubjectFocus: '연습할 과목',
      allSubjects: '전체',
      startMock: '실전 모의고사 시작 · 20문항 · 10분',
      startOx: '스피드 OX 시작 · 10문항',
      startFocusPrefix: '', startFocusSuffix: ' 집중 연습 시작 · 8문항',
      poolOk: function (n) { return '출제 가능한 객관식 ' + n + '문항에서 20문항을 뽑아요.'; },
      poolFocus: function (n) { return '이 과목 객관식 ' + n + '문항을 모두 풀어요.'; },
      poolWarn: function (n) { return '선택한 과목의 객관식은 ' + n + '문항뿐이에요. 20문항을 채우려면 과목을 더 고르거나 ‘전체’를 누르세요.'; },
      startHintMock: '제출하면 점수·과목별 취약점·틀린 문제 해설이 나와요.',
      startHintOx: 'O/X를 누르면 바로 채점돼요.',
      startHintFocus: '바로 채점되고 해설이 나와요.',
      /* exam */
      badgeMock: '실전 CBT 모의고사', badgeOx: '스피드 OX', badgeFocus: '집중 연습',
      timeLabel: '남은 시간',
      omrLabel: 'OMR 답안 현황 — 번호를 눌러 이동',
      omrAnswered: function (a, n) { return '작성 ' + a + ' / ' + n; },
      prev: '← 이전', next: '다음 →', submit: '제출하기', nextQ: '다음 문제 →', seeResult: '결과 보기 →',
      oxTrueWord: '맞다 · TRUE', oxFalseWord: '아니다 · FALSE',
      correctMsg: '정답이에요!', wrongMsg: '아쉬워요',
      answerLabel: '정답',
      submitConfirm: function (n) { return '아직 ' + n + '문항을 풀지 않았어요. 그래도 제출할까요?'; },
      keepGoing: '계속 풀기', confirmSubmit: '제출하기',
      noAnswer: '응답 없음',
      qNumber: function (i, n) { return '문제 ' + i + ' / ' + n; },
      /* result */
      resKickerMock: 'MOCK EXAM RESULT', resKickerOx: 'SPEED OX RESULT', resKickerFocus: 'FOCUS RESULT',
      passBadge: '합격선 60점 달성 · PASS',
      failBadge: '60점 미만 · 조금 더 연습해요',
      hiBadge: '아주 좋아요!', midBadge: '잘하고 있어요', lowBadge: '조금 더 연습해요',
      resPointsMock: function (p) { return '환산 점수 ' + p + '점 / 100점 · 합격선 60점(12/20)'; },
      resPointsOther: function (p) { return '정답률 ' + p + '%'; },
      resSubMockPass: '60점(12/20) 이상이에요. 실제 시험은 객관식 36문항(65점)에 작문(10점)과 구술(25점)이 더해져요.',
      resSubMockFail: '합격선은 60점(12/20)이에요. 아래 틀린 문제 복습을 보고 다시 도전해 보세요.',
      resSubOx: 'OX는 핵심 사실을 빠르게 확인하는 연습이에요. 틀린 문장은 해설로 정리해 두세요.',
      resSubFocus: function (name) { return name + ' 과목 8문항을 모두 풀었어요. 틀린 문제를 복습해 보세요.'; },
      timeUp: '시간이 다 되어 자동으로 제출했어요.',
      missingNote: function (n) { return '미응답 ' + n + '문항은 오답으로 처리했어요.'; },
      secSubject: '과목별 취약점 (낮은 순)', secReview: '틀린 문제 복습',
      reviewYour: '내 답:', reviewCorrect: '정답:', reviewNone: '응답 없음',
      allCorrect: '틀린 문제가 없어요. 모든 문항을 맞혔어요!',
      rcLabel: 'NEXT STEP · 더 깊게 준비하기',
      rcPrimary: 'KIIP Citizenship Prep — 8 Subjects & OX 150 ($4.99)',
      rcSecondary: '무료 샘플 PDF 받아 보기 (Free sample)',
      rcNote: '자체 창작 문항이라 기출문제가 아니에요. 실제 시험을 보장하지 않아요.',
      retryBtn: '같은 설정으로 새 문제',
      homeBtn: '모드 선택으로',
      exit: '나가기'
    },
    en: {
      brandSub: 'KIIP CITIZENSHIP CBT',
      heroKicker: 'FREE WEB TOOL · 04',
      heroTitle: 'KIIP Citizenship CBT Practice Exam',
      heroLead: 'A free practice tool for the KIIP citizenship comprehensive assessment. Every question is an original item written from objective facts about Korea: constitution, history, geography, society, culture and economy. Try the 20-question timed CBT mock exam (10 minutes), a 10-question speed OX drill, or focused practice by subject. The Korean original is shown in small text for exam vocabulary.',
      ruleTag1: 'Real test', ruleText1: '45 questions · 70 min · 100 points',
      ruleTag2: 'Pass', ruleText2: '60 or more (decimals dropped)',
      ruleTag3: 'Multiple-choice', ruleText3: '36 questions, 65 pts + writing 10 + oral 25',
      modeKicker: 'PRACTICE MODES', modeKickerKo: '',
      modeTitle: 'How do you want to practice?',
      modeMockName: 'Timed CBT mock exam', modeMockMeta: '20 questions · 10 min · 60-point pass line',
      modeOxName: 'Speed OX', modeOxMeta: '10 questions · instant answer & note',
      modeFocusName: 'Focus by subject', modeFocusMeta: 'Pick 1 of 8 subjects · 8 questions',
      assistText: 'English assist',
      assistNote: 'English is the main language. The Korean original appears in small text.',
      howtoKicker: 'HOW TO USE', howtoKickerKo: '',
      howtoTitle: 'How this tool works',
      howtoList: [
        '<b>Timed CBT mock exam</b> — 20 questions with a 10-minute timer. Use the OMR numbers to move between questions, then submit.',
        '<b>Speed OX</b> — 10 true/false statements. Tap O or X and the answer with a one-line note appears at once.',
        '<b>Focus by subject</b> — choose one of 8 subjects and answer 8 questions with instant grading and notes.',
        '<b>Result screen</b> — score, pass line (60 points), subject weakness bars and a review of the questions you missed.',
        '<b>Question bank</b> — 64 multiple-choice + 48 OX items across 8 subjects, all original items written for this tool.'
      ],
      factsKicker: 'EXAM FACTS', factsKickerKo: '',
      factsTitle: 'The real citizenship assessment',
      factsList: [
        { fk: '총 45문항 · 70분 · 100점 만점', fkEn: '45 questions · 70 min · 100 points' },
        { fk: '객관식 36문항 (50분, 65점)', fkEn: '36 multiple-choice (50 min, 65 pts)' },
        { fk: '작문 1문제 (10분, 10점) · 200자 원고지', fkEn: '1 writing task (10 min, 10 pts) · 200-character grid' },
        { fk: '구술 5문항 (10분, 25점)', fkEn: '5 oral questions (10 min, 25 pts)' },
        { fk: '합격: 100점 만점에 60점 이상 (소수점 이하 절사)', fkEn: 'Pass: 60 or more out of 100 (decimals dropped)' },
        { fk: '응시 방식: PBT(OMR 카드) 또는 CBT(컴퓨터)', fkEn: 'Format: PBT (OMR card) or CBT (computer)' }
      ],
      factsWarn: 'This mock exam has 20 multiple-choice questions, 10 minutes, 5 points each. 60 points (12/20) is shown as the pass line. The real test has a different number of questions and scoring.',
      factsNote: 'Rules can change. Official guide: <a href="https://www.kiiptest.org/guide/compre-evaluation" target="_blank" rel="noopener">Korea Immigration Foundation kiiptest.org</a> · socinet.go.kr',
      subjKicker: '8 SUBJECTS', subjKickerKo: '',
      subjTitle: 'Question bank at a glance',
      subjCount: function (m, x) { return m + ' MCQ · ' + x + ' OX'; },
      ctaKicker: 'KIIP PREP BOOK',
      ctaTitle: 'Every subject, drilled on paper.',
      ctaBody: 'The real citizenship assessment adds a writing task (10 points) and an oral interview (25 points) to 36 multiple-choice questions (65 points). Finish your preparation with a PDF of 8-subject fact summaries, 150 original OX items, a writing grid and oral-interview cards.',
      ctaPaidTag: 'PAID · $4.99 · PDF',
      ctaPaidTitle: 'KIIP Citizenship Prep — 8 Subjects & OX 150',
      ctaPaidDesc: '8-subject summaries · 150 OX items · writing & oral cards (PDF)',
      ctaPaidBtn: 'Get the prep book →',
      ctaFreeTag: 'FREE · SAMPLE PDF',
      ctaFreeTitle: 'KIIP Citizenship Prep — Free Sample',
      ctaFreeDesc: 'Check the free sample first.',
      ctaFreeBtn: 'Download the free sample →',
      ctaExtraLabel: 'All products:',
      ctaOfficial: 'Official KIIP guide (kiiptest.org)',
      footerNote: 'Free practice · No account needed',
      footerSound: 'Korean Pronunciation',
      mockDesc: '20 questions in 10 minutes. Each question is worth 5 points (100 total); 60 points (12/20) is the pass line. Answers are graded after you submit, with a subject-by-subject breakdown.',
      oxDesc: '10 true/false statements. Tap O or X and the answer with a one-line note appears at once. Drawn from all 8 subjects.',
      focusDesc: 'Choose one subject and answer 8 questions with instant grading and notes.',
      pickSubjectMock: 'Subjects (none selected = all 8)',
      pickSubjectFocus: 'Subject to practice',
      allSubjects: 'All',
      startMock: 'Start mock exam · 20 questions · 10 min',
      startOx: 'Start speed OX · 10 questions',
      startFocusPrefix: '', startFocusSuffix: ' focus practice · 8 questions',
      poolOk: function (n) { return 'Drawing 20 questions from ' + n + ' available multiple-choice items.'; },
      poolFocus: function (n) { return 'All ' + n + ' multiple-choice questions in this subject.'; },
      poolWarn: function (n) { return 'The selected subjects have only ' + n + ' multiple-choice items. Pick more subjects or press “All” to fill 20 questions.'; },
      startHintMock: 'After submitting you get the score, subject weaknesses and explanations.',
      startHintOx: 'O/X is graded instantly.',
      startHintFocus: 'Graded instantly with an explanation.',
      badgeMock: 'Timed CBT mock', badgeOx: 'Speed OX', badgeFocus: 'Focus',
      timeLabel: 'Time left',
      omrLabel: 'OMR answer sheet — tap a number to jump',
      omrAnswered: function (a, n) { return 'Answered ' + a + ' / ' + n; },
      prev: '← Previous', next: 'Next →', submit: 'Submit', nextQ: 'Next question →', seeResult: 'See result →',
      oxTrueWord: 'TRUE · 맞다', oxFalseWord: 'FALSE · 아니다',
      correctMsg: 'Correct!', wrongMsg: 'Not quite',
      answerLabel: 'Answer',
      submitConfirm: function (n) { return n + ' question(s) are still unanswered. Submit anyway?'; },
      keepGoing: 'Keep going', confirmSubmit: 'Submit',
      noAnswer: 'No answer',
      qNumber: function (i, n) { return 'Question ' + i + ' / ' + n; },
      resKickerMock: 'MOCK EXAM RESULT', resKickerOx: 'SPEED OX RESULT', resKickerFocus: 'FOCUS RESULT',
      passBadge: '60-point pass line reached · PASS',
      failBadge: 'Below 60 · keep practicing',
      hiBadge: 'Great work!', midBadge: 'Nicely done', lowBadge: 'Keep practicing',
      resPointsMock: function (p) { return 'Scaled score ' + p + ' / 100 · pass line 60 (12/20)'; },
      resPointsOther: function (p) { return 'Accuracy ' + p + '%'; },
      resSubMockPass: 'You reached 60 points (12/20). The real test adds a writing task (10 points) and an oral interview (25 points) to 36 multiple-choice questions (65 points).',
      resSubMockFail: 'The pass line is 60 points (12/20). Review the missed questions below and try again.',
      resSubOx: 'OX drills check key facts quickly. Review the notes for any statement you missed.',
      resSubFocus: function (name) { return 'You finished all 8 questions in ' + name + '. Review the ones you missed.'; },
      timeUp: 'Time ran out, so the exam was submitted automatically.',
      missingNote: function (n) { return n + ' unanswered question(s) were marked wrong.'; },
      secSubject: 'Weakest subjects first', secReview: 'Review of missed questions',
      reviewYour: 'Your answer:', reviewCorrect: 'Answer:', reviewNone: 'No answer',
      allCorrect: 'No missed questions. You got every question right!',
      rcLabel: 'NEXT STEP · PREPARE DEEPER',
      rcPrimary: 'KIIP Citizenship Prep — 8 Subjects & OX 150 ($4.99)',
      rcSecondary: 'Download the free sample PDF',
      rcNote: 'Original practice items only — not past exam questions, and no guarantee of appearing on the test.',
      retryBtn: 'New questions, same settings',
      homeBtn: 'Back to modes',
      exit: 'Exit'
    }
  };

  /* ================================================================== */
  /* 3. State & helpers                                                  */
  /* ================================================================== */

  function load(key, fallback) {
    try {
      var v = window.localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch (e) { return fallback; }
  }
  function save(key, val) {
    try { window.localStorage.setItem(key, val); } catch (e) { /* ignore */ }
  }

  function param(name) {
    var m = new RegExp('[?&]' + name + '=([^&]+)').exec(window.location.search);
    return m ? decodeURIComponent(m[1]) : null;
  }

  var state = {
    lang: 'ko',
    assist: true,
    mode: 'mock',
    mockSubjects: [],
    focusSubject: 'history'
  };

  (function initState() {
    var qLang = param('lang');
    var savedLang = load('kiip.lang', null);
    state.lang = (qLang === 'ko' || qLang === 'en') ? qLang : ((savedLang === 'en' || savedLang === 'ko') ? savedLang : 'ko');
    if (qLang === 'ko' || qLang === 'en') save('kiip.lang', qLang);
    var savedAssist = load('kiip.assist', null);
    state.assist = savedAssist === null ? true : savedAssist === '1';
    var savedMode = load('kiip.mode', null);
    if (savedMode === 'mock' || savedMode === 'ox' || savedMode === 'focus') state.mode = savedMode;
    var savedFocus = load('kiip.focus', null);
    if (savedFocus && SUBJECT_BY_ID[savedFocus]) state.focusSubject = savedFocus;
  })();

  function isEn() { return state.lang === 'en'; }
  function T(key) {
    var v = I18N[state.lang][key];
    if (v === undefined) v = I18N.ko[key];
    return v;
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function subj(id) { return SUBJECT_BY_ID[id]; }
  function subjLabel(id) {
    var s = subj(id);
    if (!s) return id;
    if (isEn()) return s.en;
    return s.ko;
  }
  function subjChipLabel(id) {
    var s = subj(id);
    return s ? (isEn() ? s.en : s.chip) : id;
  }
  function mcqOf(sid) { return MCQ.filter(function (q) { return q.s === sid; }); }
  function oxOf(sid) { return OX.filter(function (q) { return q.s === sid; }); }
  function mcqPool() {
    if (!state.mockSubjects.length) return MCQ.slice();
    return MCQ.filter(function (q) { return state.mockSubjects.indexOf(q.s) >= 0; });
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function fmtTime(sec) {
    var s = Math.max(0, Math.ceil(sec));
    return pad2(Math.floor(s / 60)) + ':' + pad2(s % 60);
  }

  /* 20-question stratified mock: round-robin over the selected subjects, then shuffle */
  function buildMockSet() {
    var pool = mcqPool();
    if (pool.length < MOCK_SIZE) return null;
    var groups = {};
    pool.forEach(function (q) { (groups[q.s] = groups[q.s] || []).push(q); });
    var keys = Object.keys(groups);
    keys.forEach(function (k) { groups[k] = shuffle(groups[k]); });
    var out = [];
    var round = 0;
    while (out.length < MOCK_SIZE) {
      var added = false;
      for (var i = 0; i < keys.length && out.length < MOCK_SIZE; i++) {
        var g = groups[keys[i]];
        if (round < g.length) { out.push(g[round]); added = true; }
      }
      if (!added) break;
      round++;
    }
    return shuffle(out).slice(0, MOCK_SIZE);
  }

  /* ================================================================== */
  /* 4. Session                                                          */
  /* ================================================================== */

  var session = null;
  var screen = 'home';

  function stopTimer() {
    if (session && session.timerId) {
      clearInterval(session.timerId);
      session.timerId = null;
    }
  }

  function startSession(mode) {
    stopTimer();
    var qs, subject = null;
    if (mode === 'mock') {
      qs = buildMockSet();
      if (!qs) return;
    } else if (mode === 'ox') {
      qs = shuffle(OX).slice(0, OX_SIZE);
    } else {
      subject = state.focusSubject;
      qs = shuffle(mcqOf(subject));
    }
    session = {
      mode: mode,
      subject: subject,
      qs: qs,
      idx: 0,
      answers: [],
      graded: [],
      confirmOpen: false,
      remaining: MOCK_SECONDS,
      deadline: 0,
      timerId: null,
      timeUp: false,
      startedAt: Date.now(),
      result: null
    };
    for (var i = 0; i < qs.length; i++) { session.answers.push(null); session.graded.push(false); }
    if (mode === 'mock') {
      session.deadline = Date.now() + MOCK_SECONDS * 1000;
      session.timerId = setInterval(tickTimer, 250);
    }
    screen = 'exam';
    render();
    scrollToCard('examCard');
  }

  function tickTimer() {
    if (!session || session.mode !== 'mock') return;
    session.remaining = Math.max(0, (session.deadline - Date.now()) / 1000);
    updateTimerUI();
    if (session.remaining <= 0) {
      stopTimer();
      submitMock(true);
    }
  }

  function updateTimerUI() {
    if (!session || session.mode !== 'mock') return;
    var txt = document.getElementById('timerText');
    var bar = document.getElementById('timerBar');
    var box = document.getElementById('timerBox');
    if (!txt || !bar) return;
    var sec = session.remaining;
    txt.textContent = fmtTime(sec);
    var pct = Math.max(0, Math.min(100, (sec / MOCK_SECONDS) * 100));
    bar.style.width = pct + '%';
    var low = sec <= 60;
    box.classList.toggle('low', low);
    bar.classList.toggle('low', low);
  }

  function answeredCount() {
    var n = 0;
    for (var i = 0; i < session.answers.length; i++) if (session.answers[i] !== null) n++;
    return n;
  }

  function submitMock(timeUp) {
    stopTimer();
    var total = session.qs.length;
    var correct = 0;
    var unanswered = 0;
    var bySub = {};
    var review = [];
    session.qs.forEach(function (q, i) {
      var ans = session.answers[i];
      var ok = ans === q.a;
      if (ans === null) unanswered++;
      if (ok) correct++;
      var st = bySub[q.s] || (bySub[q.s] = { correct: 0, total: 0 });
      st.total++;
      if (ok) st.correct++;
      if (!ok) review.push({ kind: 'mcq', q: q, ans: ans, correctAns: q.a });
    });
    session.timeUp = !!timeUp;
    session.result = {
      mode: 'mock',
      total: total,
      correct: correct,
      unanswered: unanswered,
      bySub: bySub,
      review: review,
      timeUp: !!timeUp
    };
    screen = 'result';
    render();
    scrollToCard('resultCard');
  }

  function finishImmediate() {
    var total = session.qs.length;
    var correct = 0;
    var bySub = {};
    var review = [];
    session.qs.forEach(function (q, i) {
      var ans = session.answers[i];
      var ok = session.graded[i];
      if (ok) correct++;
      var st = bySub[q.s] || (bySub[q.s] = { correct: 0, total: 0 });
      st.total++;
      if (ok) st.correct++;
      if (!ok) {
        if (session.mode === 'ox') review.push({ kind: 'ox', q: q, ans: ans, correctAns: q.a });
        else review.push({ kind: 'mcq', q: q, ans: ans, correctAns: q.a });
      }
    });
    session.result = {
      mode: session.mode,
      subject: session.subject,
      total: total,
      correct: correct,
      unanswered: 0,
      bySub: bySub,
      review: review,
      timeUp: false
    };
    screen = 'result';
    render();
    scrollToCard('resultCard');
  }

  function scrollToCard(id) {
    var el = document.getElementById(id);
    if (!el) return;
    try {
      el.scrollIntoView({ block: 'start' });
    } catch (e) { /* ignore */ }
  }

  /* ================================================================== */
  /* 5. Static text (hero, facts, how-to, CTA, footer)                   */
  /* ================================================================== */

  function applyStaticText() {
    function set(id, text) {
      var el = document.getElementById(id);
      if (el) el.textContent = text;
    }
    document.documentElement.lang = state.lang;
    document.title = isEn()
      ? 'KIIP Citizenship CBT Practice Exam — Free Mock Test | Blueskies Korean Study'
      : '한국 귀화(KIIP) CBT 모의고사 연습 — 무료 모의고사 | Blueskies Korean Study';
    set('brandSub', T('brandSub'));
    set('heroKicker', T('heroKicker'));
    set('heroTitle', T('heroTitle'));
    set('heroLead', T('heroLead'));
    set('ruleTag1', T('ruleTag1')); set('ruleText1', T('ruleText1'));
    set('ruleTag2', T('ruleTag2')); set('ruleText2', T('ruleText2'));
    set('ruleTag3', T('ruleTag3')); set('ruleText3', T('ruleText3'));
    set('modeKicker', T('modeKicker')); set('modeKickerKo', T('modeKickerKo'));
    set('modeTitle', T('modeTitle'));
    set('modeMockName', T('modeMockName')); set('modeMockMeta', T('modeMockMeta'));
    set('modeOxName', T('modeOxName')); set('modeOxMeta', T('modeOxMeta'));
    set('modeFocusName', T('modeFocusName')); set('modeFocusMeta', T('modeFocusMeta'));
    set('assistText', T('assistText'));
    set('assistNote', T('assistNote'));
    set('howtoKicker', T('howtoKicker')); set('howtoKickerKo', T('howtoKickerKo'));
    set('howtoTitle', T('howtoTitle'));
    set('factsKicker', T('factsKicker')); set('factsKickerKo', T('factsKickerKo'));
    set('factsTitle', T('factsTitle'));
    set('subjKicker', T('subjKicker')); set('subjKickerKo', T('subjKickerKo'));
    set('subjTitle', T('subjTitle'));
    set('ctaKicker', T('ctaKicker'));
    set('ctaTitle', T('ctaTitle'));
    set('ctaBody', T('ctaBody'));
    set('ctaPaidTag', T('ctaPaidTag'));
    set('ctaPaidTitle', T('ctaPaidTitle'));
    set('ctaPaidDesc', T('ctaPaidDesc'));
    set('ctaPaidBtn', T('ctaPaidBtn'));
    set('ctaFreeTag', T('ctaFreeTag'));
    set('ctaFreeTitle', T('ctaFreeTitle'));
    set('ctaFreeDesc', T('ctaFreeDesc'));
    set('ctaFreeBtn', T('ctaFreeBtn'));
    set('ctaExtraLabel', T('ctaExtraLabel'));
    set('ctaOfficial', T('ctaOfficial'));
    set('footerNote', T('footerNote'));
    set('footerSound', T('footerSound'));

    /* how-to list */
    var howto = document.getElementById('howtoList');
    if (howto) {
      howto.innerHTML = T('howtoList').map(function (x) { return '<li>' + x + '</li>'; }).join('');
    }

    /* facts list */
    var facts = document.getElementById('factsList');
    if (facts) {
      facts.innerHTML = T('factsList').map(function (f) {
        var main = isEn() ? f.fkEn : f.fk;
        var sub = isEn() ? f.fk : f.fkEn;
        return '<li><span class="fk">' + esc(main) + '</span><span class="fk-en" lang="' + (isEn() ? 'ko' : 'en') + '">' + esc(sub) + '</span></li>';
      }).join('');
    }
    var fw = document.getElementById('factsWarn');
    if (fw) fw.textContent = T('factsWarn');
    var fn = document.getElementById('factsNote');
    if (fn) fn.innerHTML = T('factsNote');

    /* subject key */
    var sk = document.getElementById('subjKey');
    if (sk) {
      sk.innerHTML = SUBJECTS.map(function (s) {
        var main = isEn() ? s.en : s.ko;
        var sub = isEn() ? s.ko : s.en;
        return '<li><span><span class="sk-name">' + esc(main) + '</span><span class="sk-en" lang="' + (isEn() ? 'ko' : 'en') + '">' + esc(sub) + '</span></span>' +
          '<span class="sk-n">' + esc(T('subjCount')(mcqOf(s.id).length, oxOf(s.id).length)) + '</span></li>';
      }).join('');
    }

    /* language switch active state */
    var langBtns = document.querySelectorAll('.lang-switch button[data-lang]');
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].classList.toggle('active', langBtns[i].getAttribute('data-lang') === state.lang);
      langBtns[i].setAttribute('aria-pressed', langBtns[i].getAttribute('data-lang') === state.lang ? 'true' : 'false');
    }

    /* assist toggle: only meaningful in KO mode; in EN mode it stays visible but disabled */
    var at = document.getElementById('assistToggle');
    if (at) {
      at.setAttribute('aria-pressed', state.assist ? 'true' : 'false');
      at.disabled = isEn();
      at.style.opacity = isEn() ? '0.45' : '1';
    }

    /* mode tabs */
    var tabs = document.querySelectorAll('.mode-tab');
    for (var j = 0; j < tabs.length; j++) {
      var m = tabs[j].getAttribute('data-mode');
      tabs[j].setAttribute('aria-selected', m === state.mode ? 'true' : 'false');
    }
  }

  /* ================================================================== */
  /* 6. Mode panel (home)                                                */
  /* ================================================================== */

  function renderModePanel() {
    var panel = document.getElementById('modePanel');
    if (!panel) return;
    var html = '';
    if (state.mode === 'mock') {
      var pool = mcqPool();
      var enough = pool.length >= MOCK_SIZE;
      html += '<p class="panel-desc" id="panelDesc">' + esc(T('mockDesc')) + '</p>';
      html += '<div class="panel-label">' + esc(T('pickSubjectMock')) + '</div>';
      html += renderSubjectChips('multi');
      html += '<div class="pool-note' + (enough ? '' : ' warn') + '" id="poolNote">' +
        esc(enough ? T('poolOk')(pool.length) : T('poolWarn')(pool.length)) + '</div>';
      html += '<div class="start-row">' +
        '<button type="button" class="btn-primary" id="startBtn"' + (enough ? '' : ' disabled') + '>' + esc(T('startMock')) + '</button>' +
        '<span class="start-hint" id="startHint">' + esc(T('startHintMock')) + '</span>' +
        '</div>';
    } else if (state.mode === 'ox') {
      html += '<p class="panel-desc" id="panelDesc">' + esc(T('oxDesc')) + '</p>';
      html += '<div class="pool-note" id="poolNote">' + esc(T('subjCount')(0, OX.length)) + '</div>';
      html += '<div class="start-row">' +
        '<button type="button" class="btn-primary" id="startBtn">' + esc(T('startOx')) + '</button>' +
        '<span class="start-hint" id="startHint">' + esc(T('startHintOx')) + '</span>' +
        '</div>';
    } else {
      html += '<p class="panel-desc" id="panelDesc">' + esc(T('focusDesc')) + '</p>';
      html += '<div class="panel-label">' + esc(T('pickSubjectFocus')) + '</div>';
      html += renderSubjectChips('single');
      html += '<div class="pool-note" id="poolNote">' + esc(T('poolFocus')(mcqOf(state.focusSubject).length)) + '</div>';
      html += '<div class="start-row">' +
        '<button type="button" class="btn-primary" id="startBtn">' + esc(T('startFocusPrefix') + subjLabel(state.focusSubject) + T('startFocusSuffix')) + '</button>' +
        '<span class="start-hint" id="startHint">' + esc(T('startHintFocus')) + '</span>' +
        '</div>';
    }
    panel.innerHTML = html;
  }

  function renderSubjectChips(kind) {
    var html = '<div class="subject-chips" id="subjChips" role="group">';
    if (kind === 'multi') {
      var allActive = state.mockSubjects.length === 0;
      html += '<button type="button" class="subj-chip' + (allActive ? ' active' : '') + '" data-subj="all" aria-pressed="' + (allActive ? 'true' : 'false') + '">' +
        esc(T('allSubjects')) + ' <span class="sc-count">' + MCQ.length + '</span></button>';
      SUBJECTS.forEach(function (s) {
        var on = state.mockSubjects.indexOf(s.id) >= 0;
        html += '<button type="button" class="subj-chip' + (on ? ' active' : '') + '" data-subj="' + s.id + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
          esc(subjChipLabel(s.id)) + ' <span class="sc-count">' + mcqOf(s.id).length + '</span></button>';
      });
    } else {
      SUBJECTS.forEach(function (s) {
        var on = state.focusSubject === s.id;
        html += '<button type="button" class="subj-chip' + (on ? ' active' : '') + '" data-subj="' + s.id + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
          esc(subjChipLabel(s.id)) + ' <span class="sc-count">' + mcqOf(s.id).length + '</span></button>';
      });
    }
    html += '</div>';
    return html;
  }

  /* ================================================================== */
  /* 7. Exam view                                                        */
  /* ================================================================== */

  function primaryText(ko, en) { return isEn() ? en : ko; }
  function secondaryText(ko, en) {
    if (isEn()) return { text: ko, lang: 'ko' };
    if (state.assist) return { text: en, lang: 'en' };
    return null;
  }
  function secondaryHtml(ko, en, cls) {
    var s = secondaryText(ko, en);
    if (!s) return '';
    return '<div class="' + (cls || 'q-text-en') + '" lang="' + s.lang + '">' + esc(s.text) + '</div>';
  }

  function questionHtml(q, opts) {
    /* opts: { selected, graded, immediate } */
    var html = '';
    html += '<div class="q-subject-tag" id="qSubject">' + esc(subjLabel(q.s)) + '</div>';
    html += '<div class="q-text" id="qText" lang="' + (isEn() ? 'en' : 'ko') + '">' + esc(primaryText(q.q, q.qEn)) + '</div>';
    html += secondaryHtml(q.q, q.qEn, 'q-text-en');
    html += '<div class="q-opts" id="qOpts">';
    for (var i = 0; i < 4; i++) {
      var cls = 'q-opt';
      if (opts.graded) {
        if (i === q.a) cls += ' correct';
        else if (opts.selected === i) cls += ' wrong';
        else cls += ' dim';
      } else if (opts.selected === i) {
        cls += ' selected';
      }
      var main = primaryText(q.o[i], q.oEn[i]);
      var sub = secondaryText(q.o[i], q.oEn[i]);
      html += '<button type="button" class="' + cls + '" data-opt="' + i + '"' + (opts.graded ? ' disabled' : '') + '>' +
        '<span class="q-key">' + 'ABCD'[i] + '</span>' +
        '<span class="q-val-wrap"><span class="q-val">' + esc(main) + '</span>' +
        (sub ? '<span class="q-val-en" lang="' + sub.lang + '">' + esc(sub.text) + '</span>' : '') +
        '</span></button>';
    }
    html += '</div>';
    if (opts.graded) {
      var ok = opts.selected === q.a;
      html += '<div class="q-exp ' + (ok ? 'ok' : 'bad') + '" id="qExp">' +
        '<div class="q-exp-head">' + (ok ? '✓ ' + esc(T('correctMsg')) : '✗ ' + esc(T('wrongMsg')) + ' · ' + esc(T('answerLabel')) + ': <span class="q-exp-ans">' + 'ABCD'[q.a] + '</span>') + '</div>' +
        '<div>' + esc(primaryText(q.e, q.eEn)) + '</div>' +
        '<div class="q-exp-en" lang="' + (isEn() ? 'ko' : 'en') + '">' + esc(isEn() ? q.e : q.eEn) + '</div>' +
        '</div>';
    }
    return html;
  }

  function oxOptionsHtml(q, opts) {
    var html = '';
    html += '<div class="q-subject-tag" id="qSubject">' + esc(subjLabel(q.s)) + '</div>';
    html += '<div class="ox-stmt" id="oxStmt" lang="' + (isEn() ? 'en' : 'ko') + '">' + esc(primaryText(q.t, q.tEn)) + '</div>';
    html += secondaryHtml(q.t, q.tEn, 'ox-stmt-en');
    html += '<div class="ox-btns" id="oxBtns">';
    var vals = [true, false];
    for (var k = 0; k < 2; k++) {
      var v = vals[k];
      var cls = 'ox-btn' + (v ? ' o' : ' x');
      if (opts.graded) {
        if (v === q.a) cls += ' correct';
        else if (opts.selected === v) cls += ' wrong';
      }
      html += '<button type="button" class="' + cls + '" data-val="' + (v ? 'true' : 'false') + '" id="' + (v ? 'oxTrue' : 'oxFalse') + '"' + (opts.graded ? ' disabled' : '') + '>' +
        '<span class="ox-mark">' + (v ? 'O' : 'X') + '</span>' +
        '<span class="ox-word">' + esc(v ? T('oxTrueWord') : T('oxFalseWord')) + '</span></button>';
    }
    html += '</div>';
    if (opts.graded) {
      var ok = opts.selected === q.a;
      html += '<div class="q-exp ' + (ok ? 'ok' : 'bad') + '" id="qExp">' +
        '<div class="q-exp-head">' + (ok ? '✓ ' + esc(T('correctMsg')) : '✗ ' + esc(T('wrongMsg')) + ' · ' + esc(T('answerLabel')) + ': <span class="q-exp-ans">' + (q.a ? 'O' : 'X') + '</span>') + '</div>' +
        '<div>' + esc(primaryText(q.e, q.eEn)) + '</div>' +
        '<div class="q-exp-en" lang="' + (isEn() ? 'ko' : 'en') + '">' + esc(isEn() ? q.e : q.eEn) + '</div>' +
        '</div>';
    }
    return html;
  }

  function renderExam() {
    if (!session) return;
    var root = document.getElementById('examRoot');
    if (!root) return;
    var n = session.qs.length;
    var i = session.idx;
    var q = session.qs[i];
    var html = '';

    if (session.mode === 'mock') {
      var answered = answeredCount();
      var cells = '';
      for (var c = 0; c < n; c++) {
        var cls = 'omr-cell';
        if (session.answers[c] !== null) cls += ' answered';
        if (c === i) cls += ' current';
        cells += '<button type="button" class="' + cls + '" data-i="' + c + '" aria-label="' + (c + 1) + '">' + (c + 1) + '</button>';
      }
      html += '<div class="exam-top">' +
        '<div class="exam-top-left"><span class="exam-badge" id="examBadge">' + esc(T('badgeMock')) + '</span>' +
        '<span class="exam-count" id="examCount">' + esc(T('qNumber')(i + 1, n)) + '</span>' +
        '<button type="button" class="exit-btn" id="exitBtn">✕ ' + esc(T('exit')) + '</button></div>' +
        '<div class="timer-box" id="timerBox"><span class="timer-label">' + esc(T('timeLabel')) + '</span><span id="timerText">' + fmtTime(session.remaining) + '</span></div>' +
        '</div>' +
        '<div class="timer-bar"><div class="timer-bar-fill" id="timerBar"></div></div>' +
        '<div class="omr-label"><span id="omrLabel">' + esc(T('omrLabel')) + '</span><span id="omrProgress">' + esc(T('omrAnswered')(answered, n)) + '</span></div>' +
        '<div class="omr-grid" id="omrGrid" role="group" aria-label="OMR">' + cells + '</div>' +
        questionHtml(q, { selected: session.answers[i], graded: false }) +
        '<div class="exam-nav">' +
        '<button type="button" class="btn-ghost" id="prevBtn"' + (i === 0 ? ' disabled' : '') + '>' + esc(T('prev')) + '</button>' +
        '<button type="button" class="btn-ghost" id="nextBtn"' + (i === n - 1 ? ' disabled' : '') + '>' + esc(T('next')) + '</button>' +
        '<span class="nav-spacer"></span>' +
        '<button type="button" class="btn-dark" id="submitBtn">' + esc(T('submit')) + '</button>' +
        '</div>';
      if (session.confirmOpen) {
        var left = n - answered;
        html += '<div class="submit-confirm" id="submitConfirm" role="alertdialog">' +
          '<span>' + esc(T('submitConfirm')(left)) + '</span>' +
          '<span class="sc-actions">' +
          '<button type="button" id="cancelSubmit">' + esc(T('keepGoing')) + '</button>' +
          '<button type="button" class="danger" id="confirmSubmit">' + esc(T('confirmSubmit')) + '</button>' +
          '</span></div>';
      }
    } else if (session.mode === 'ox') {
      var answeredOx = session.answers[i] !== null;
      var pct = Math.round(((i + (answeredOx ? 1 : 0)) / n) * 100);
      html += '<div class="exam-top">' +
        '<div class="exam-top-left"><span class="exam-badge" id="examBadge">' + esc(T('badgeOx')) + '</span>' +
        '<span class="exam-count" id="examCount">' + esc(T('qNumber')(i + 1, n)) + '</span>' +
        '<button type="button" class="exit-btn" id="exitBtn">✕ ' + esc(T('exit')) + '</button></div>' +
        '<span class="exam-count" id="examScoreLive">' + esc(T('correctMsg').replace('!', '')) + ' ' + scoreSoFar() + ' / ' + (i + (answeredOx ? 1 : 0)) + '</span>' +
        '</div>' +
        '<div class="progress-line"><div class="progress-line-fill" id="progressFill" style="width:' + pct + '%"></div></div>' +
        oxOptionsHtml(q, { selected: session.answers[i], graded: answeredOx }) +
        '<div class="exam-nav">' +
        '<span class="nav-spacer"></span>' +
        '<button type="button" class="btn-primary" id="nextBtn"' + (answeredOx ? '' : ' disabled') + '>' + (i === n - 1 ? esc(T('seeResult')) : esc(T('nextQ'))) + '</button>' +
        '</div>';
    } else {
      var answeredF = session.answers[i] !== null;
      var pctF = Math.round(((i + (answeredF ? 1 : 0)) / n) * 100);
      html += '<div class="exam-top">' +
        '<div class="exam-top-left"><span class="exam-badge" id="examBadge">' + esc(T('badgeFocus')) + ' · ' + esc(subjLabel(session.subject)) + '</span>' +
        '<span class="exam-count" id="examCount">' + esc(T('qNumber')(i + 1, n)) + '</span>' +
        '<button type="button" class="exit-btn" id="exitBtn">✕ ' + esc(T('exit')) + '</button></div>' +
        '</div>' +
        '<div class="progress-line"><div class="progress-line-fill" id="progressFill" style="width:' + pctF + '%"></div></div>' +
        questionHtml(q, { selected: session.answers[i], graded: answeredF }) +
        '<div class="exam-nav">' +
        '<span class="nav-spacer"></span>' +
        '<button type="button" class="btn-primary" id="nextBtn"' + (answeredF ? '' : ' disabled') + '>' + (i === n - 1 ? esc(T('seeResult')) : esc(T('nextQ'))) + '</button>' +
        '</div>';
    }

    root.innerHTML = html;
    if (session.mode === 'mock') {
      updateTimerUI();
      bindExamEvents();
      var tb = document.getElementById('timerBox');
      if (tb) tb.classList.toggle('low', session.remaining <= 60);
    } else {
      bindExamEvents();
    }
  }

  function scoreSoFar() {
    var c = 0;
    for (var i = 0; i < session.graded.length; i++) if (session.graded[i]) c++;
    return c;
  }

  function bindExamEvents() {
    var root = document.getElementById('examRoot');
    if (!root) return;
    var exitBtn = document.getElementById('exitBtn');
    if (exitBtn) exitBtn.addEventListener('click', function () {
      stopTimer();
      session = null;
      screen = 'home';
      render();
      scrollToCard('modeCard');
    });
    var prev = document.getElementById('prevBtn');
    if (prev) prev.addEventListener('click', function () {
      if (session.idx > 0) { session.idx--; session.confirmOpen = false; renderExam(); }
    });
    var next = document.getElementById('nextBtn');
    if (next) next.addEventListener('click', function () {
      if (next.disabled) return;
      if (session.mode === 'mock') {
        if (session.idx < session.qs.length - 1) { session.idx++; session.confirmOpen = false; renderExam(); }
      } else {
        if (session.answers[session.idx] === null) return;
        if (session.idx === session.qs.length - 1) finishImmediate();
        else { session.idx++; renderExam(); }
      }
    });
    var omr = document.getElementById('omrGrid');
    if (omr) omr.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('.omr-cell') : null;
      if (!b) return;
      session.idx = parseInt(b.getAttribute('data-i'), 10);
      session.confirmOpen = false;
      renderExam();
    });
    var submit = document.getElementById('submitBtn');
    if (submit) submit.addEventListener('click', function () {
      var answered = answeredCount();
      if (answered < session.qs.length && !session.confirmOpen) {
        session.confirmOpen = true;
        renderExam();
      } else {
        submitMock(false);
      }
    });
    var cancel = document.getElementById('cancelSubmit');
    if (cancel) cancel.addEventListener('click', function () {
      session.confirmOpen = false;
      renderExam();
    });
    var confirmBtn = document.getElementById('confirmSubmit');
    if (confirmBtn) confirmBtn.addEventListener('click', function () { submitMock(false); });

    /* options (MCQ) */
    var opts = document.getElementById('qOpts');
    if (opts) opts.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('.q-opt') : null;
      if (!b || b.disabled) return;
      var oi = parseInt(b.getAttribute('data-opt'), 10);
      if (session.mode === 'mock') {
        session.answers[session.idx] = (session.answers[session.idx] === oi) ? null : oi;
        renderExam();
      } else {
        if (session.answers[session.idx] !== null) return;
        session.answers[session.idx] = oi;
        session.graded[session.idx] = (oi === session.qs[session.idx].a);
        renderExam();
      }
    });

    /* OX buttons */
    var oxb = document.getElementById('oxBtns');
    if (oxb) oxb.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('.ox-btn') : null;
      if (!b || b.disabled) return;
      if (session.answers[session.idx] !== null) return;
      var v = b.getAttribute('data-val') === 'true';
      session.answers[session.idx] = v;
      session.graded[session.idx] = (v === session.qs[session.idx].a);
      renderExam();
    });
  }

  /* ================================================================== */
  /* 8. Result view                                                      */
  /* ================================================================== */

  function answerTextMcq(q, idx) {
    if (idx === null || idx === undefined) return T('noAnswer');
    var main = primaryText(q.o[idx], q.oEn[idx]);
    return 'ABCD'[idx] + '. ' + main;
  }
  function answerTextOx(v) {
    if (v === null || v === undefined) return T('noAnswer');
    return v ? 'O' : 'X';
  }

  function renderResult() {
    if (!session || !session.result) return;
    var root = document.getElementById('resultRoot');
    if (!root) return;
    var r = session.result;
    var pct = Math.round((r.correct / r.total) * 100);
    var pts = r.mode === 'mock' ? r.correct * 5 : pct;

    var badgeCls, badgeText;
    if (r.mode === 'mock') {
      var pass = r.correct >= MOCK_PASS;
      badgeCls = pass ? 'pass' : 'mid';
      badgeText = pass ? T('passBadge') : T('failBadge');
    } else {
      badgeCls = pct >= 80 ? 'pass' : (pct >= 60 ? 'mid' : 'low');
      badgeText = pct >= 80 ? T('hiBadge') : (pct >= 60 ? T('midBadge') : T('lowBadge'));
    }

    var kicker = r.mode === 'mock' ? T('resKickerMock') : (r.mode === 'ox' ? T('resKickerOx') : T('resKickerFocus'));

    var html = '';
    html += '<div class="res-head">' +
      '<div class="res-kicker" id="resKicker">' + esc(kicker) + '</div>' +
      '<div class="res-score" id="resScore">' + r.correct + '<span>/ ' + r.total + '</span></div>' +
      '<div class="res-badge ' + badgeCls + '" id="resBadge">' + esc(badgeText) + '</div>' +
      '<div class="res-sub" id="resPoints">' + esc(r.mode === 'mock' ? T('resPointsMock')(pts) : T('resPointsOther')(pct)) + '</div>';

    var subs = [];
    if (r.mode === 'mock' && r.timeUp) subs.push(T('timeUp'));
    if (r.mode === 'mock' && r.unanswered > 0) subs.push(T('missingNote')(r.unanswered));
    if (r.mode === 'mock') subs.push(r.correct >= MOCK_PASS ? T('resSubMockPass') : T('resSubMockFail'));
    else if (r.mode === 'ox') subs.push(T('resSubOx'));
    else subs.push(T('resSubFocus')(subjLabel(session.subject)));
    html += '<div class="res-sub" id="resSub">' + esc(subs.join(' ')) + '</div>';
    html += '</div>';

    /* subject weakness bars, weakest first */
    var rows = Object.keys(r.bySub).map(function (sid) {
      var st = r.bySub[sid];
      return { id: sid, correct: st.correct, total: st.total, pct: Math.round((st.correct / st.total) * 100) };
    });
    rows.sort(function (a, b) { return a.pct - b.pct || a.id.localeCompare(b.id); });
    html += '<div class="res-section" id="subjectSection">' +
      '<div class="res-section-title"><span>' + esc(T('secSubject')) + '</span></div>' +
      '<div class="sb-list" id="subjectBars">';
    rows.forEach(function (row) {
      var fillCls = row.pct >= 75 ? '' : (row.pct >= 50 ? ' mid' : ' low');
      html += '<div class="sb-row" data-subj="' + row.id + '">' +
        '<span class="sb-name">' + esc(subjChipLabel(row.id)) + '</span>' +
        '<span class="sb-track"><span class="sb-fill' + fillCls + '" style="width:' + Math.max(4, row.pct) + '%"></span></span>' +
        '<span class="sb-val">' + row.correct + ' / ' + row.total + ' (' + row.pct + '%)</span>' +
        '</div>';
    });
    html += '</div></div>';

    /* review of missed questions */
    html += '<div class="res-section" id="reviewSection">' +
      '<div class="res-section-title"><span>' + esc(T('secReview')) + '</span><span>' + r.review.length + '</span></div>';
    html += '<div class="review-list" id="reviewList">';
    if (!r.review.length) {
      html += '<div class="review-empty" id="reviewEmpty">' + esc(T('allCorrect')) + '</div>';
    } else {
      r.review.forEach(function (item) {
        var q = item.q;
        if (item.kind === 'ox') {
          var correctTxt = item.correctAns ? 'O' : 'X';
          var yourTxt = answerTextOx(item.ans);
          html += '<div class="review-item">' +
            '<div class="rv-q"><span class="q-subject-tag">' + esc(subjChipLabel(q.s)) + '</span> ' + esc(primaryText(q.t, q.tEn)) + '</div>' +
            '<div class="rv-q-en" lang="' + (isEn() ? 'ko' : 'en') + '">' + esc(isEn() ? q.t : q.tEn) + '</div>' +
            '<div class="rv-ans"><span class="rv-wrong">' + esc(T('reviewYour')) + ' ' + esc(yourTxt) + '</span>' +
            '<span class="rv-correct">' + esc(T('reviewCorrect')) + ' ' + esc(correctTxt) + '</span></div>' +
            '<div class="rv-exp">' + esc(primaryText(q.e, q.eEn)) + '</div>' +
            '<div class="rv-exp-en" lang="' + (isEn() ? 'ko' : 'en') + '">' + esc(isEn() ? q.e : q.eEn) + '</div>' +
            '</div>';
        } else {
          html += '<div class="review-item">' +
            '<div class="rv-q"><span class="q-subject-tag">' + esc(subjChipLabel(q.s)) + '</span> ' + esc(primaryText(q.q, q.qEn)) + '</div>' +
            '<div class="rv-q-en" lang="' + (isEn() ? 'ko' : 'en') + '">' + esc(isEn() ? q.q : q.qEn) + '</div>' +
            '<div class="rv-ans"><span class="rv-wrong">' + esc(T('reviewYour')) + ' ' + esc(answerTextMcq(q, item.ans)) + '</span>' +
            '<span class="rv-correct">' + esc(T('reviewCorrect')) + ' ' + esc(answerTextMcq(q, item.correctAns)) + '</span></div>' +
            '<div class="rv-exp">' + esc(primaryText(q.e, q.eEn)) + '</div>' +
            '<div class="rv-exp-en" lang="' + (isEn() ? 'ko' : 'en') + '">' + esc(isEn() ? q.e : q.eEn) + '</div>' +
            '</div>';
        }
      });
    }
    html += '</div></div>';

    /* CTA */
    html += '<div class="result-cta" id="resultCta">' +
      '<div class="rc-label">' + esc(T('rcLabel')) + '</div>' +
      '<a class="q-cta-primary" id="resultCtaPaid" href="' + LINKS.prep + '" target="_blank" rel="noopener">' + esc(T('rcPrimary')) + '</a>' +
      '<a class="q-cta-secondary" id="resultCtaFree" href="' + LINKS.sample + '" target="_blank" rel="noopener">' + esc(T('rcSecondary')) + '</a>' +
      '<div class="rc-note">' + esc(T('rcNote')) + '</div>' +
      '</div>';

    /* actions */
    html += '<div class="result-actions">' +
      '<button type="button" class="btn-primary" id="retryBtn">' + esc(T('retryBtn')) + '</button>' +
      '<button type="button" class="btn-ghost" id="homeBtn">' + esc(T('homeBtn')) + '</button>' +
      '</div>';

    root.innerHTML = html;

    var retry = document.getElementById('retryBtn');
    if (retry) retry.addEventListener('click', function () {
      var m = session.mode;
      startSession(m);
    });
    var home = document.getElementById('homeBtn');
    if (home) home.addEventListener('click', function () {
      stopTimer();
      session = null;
      screen = 'home';
      render();
      scrollToCard('modeCard');
    });
  }

  /* ================================================================== */
  /* 9. Master render                                                    */
  /* ================================================================== */

  var render = function () {
    applyStaticText();
    var modeCard = document.getElementById('modeCard');
    var examCard = document.getElementById('examCard');
    var resultCard = document.getElementById('resultCard');
    if (screen === 'home') {
      modeCard.hidden = false;
      examCard.hidden = true;
      resultCard.hidden = true;
      renderModePanel();
    } else if (screen === 'exam') {
      modeCard.hidden = true;
      examCard.hidden = false;
      resultCard.hidden = true;
      renderExam();
    } else {
      modeCard.hidden = true;
      examCard.hidden = true;
      resultCard.hidden = false;
      renderResult();
    }
  };

  /* ================================================================== */
  /* 10. Global events                                                   */
  /* ================================================================== */

  document.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var langBtn = t.closest('.lang-switch button[data-lang]');
    if (langBtn) {
      var nl = langBtn.getAttribute('data-lang');
      if (nl !== state.lang) {
        state.lang = nl;
        save('kiip.lang', nl);
        render();
      }
      return;
    }

    var tab = t.closest('.mode-tab');
    if (tab) {
      var nm = tab.getAttribute('data-mode');
      if (nm && nm !== state.mode) {
        state.mode = nm;
        save('kiip.mode', nm);
        render();
      }
      return;
    }

    var chip = t.closest('.subj-chip');
    if (chip) {
      var sid = chip.getAttribute('data-subj');
      if (state.mode === 'mock') {
        if (sid === 'all') state.mockSubjects = [];
        else {
          var ix = state.mockSubjects.indexOf(sid);
          if (ix >= 0) state.mockSubjects.splice(ix, 1); else state.mockSubjects.push(sid);
        }
      } else if (state.mode === 'focus') {
        if (sid !== 'all') {
          state.focusSubject = sid;
          save('kiip.focus', sid);
        }
      }
      renderModePanel();
      return;
    }

    var start = t.closest('#startBtn');
    if (start) {
      if (start.disabled) return;
      startSession(state.mode);
      return;
    }

    var assist = t.closest('#assistToggle');
    if (assist) {
      if (assist.disabled) return;
      state.assist = !state.assist;
      save('kiip.assist', state.assist ? '1' : '0');
      render();
      return;
    }
  });

  /* initial render */
  render();

  /* test / debugging hooks (read-only data + timer control) */
  window.KiipCBT = {
    version: '1.0',
    LINKS: LINKS,
    DISCLAIMER: DISCLAIMER,
    SUBJECTS: SUBJECTS,
    MCQ: MCQ,
    OX: OX,
    constants: { MOCK_SIZE: MOCK_SIZE, MOCK_SECONDS: MOCK_SECONDS, MOCK_PASS: MOCK_PASS, OX_SIZE: OX_SIZE },
    getScreen: function () { return screen; },
    getState: function () {
      return {
        lang: state.lang, assist: state.assist, mode: state.mode,
        mockSubjects: state.mockSubjects.slice(), focusSubject: state.focusSubject
      };
    },
    getSession: function () { return session; },
    setTimeLeft: function (sec) {
      if (session && session.mode === 'mock') {
        session.deadline = Date.now() + sec * 1000;
        session.remaining = sec;
        updateTimerUI();
      }
    },
    poolCount: function () { return mcqPool().length; }
  };
})();
