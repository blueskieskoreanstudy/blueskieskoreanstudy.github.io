/* Blueskies Korean Study — Korean Café Kiosk Simulator
   Static, dependency-free. Korean kiosk on screen; EN / JA / ES hints and chrome. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* Links — existing public Gumroad URLs only. No UTM parameters.       */
  /* ------------------------------------------------------------------ */
  var STORE = 'https://blueskies34.gumroad.com';
  var LINKS = {
    en: {
      primary: 'https://blueskies34.gumroad.com/l/korea-travel-survival-cards',
      second: STORE,
      extra: 'https://blueskies34.gumroad.com/l/hangul-handwriting-practice'
    },
    ja: {
      primary: 'https://blueskies34.gumroad.com/l/korea-travel-reading-kit-jp-free-sample',
      second: 'https://blueskies34.gumroad.com/l/korea-travel-reading-kit-jp',
      extra: 'https://blueskies34.gumroad.com/l/hangul-handwriting-practice'
    },
    es: {
      primary: 'https://blueskies34.gumroad.com/l/korea-travel-reading-kit-es-free-sample',
      second: 'https://blueskies34.gumroad.com/l/korea-travel-reading-kit-es',
      extra: 'https://blueskies34.gumroad.com/l/hangul-handwriting-practice'
    }
  };

  /* ------------------------------------------------------------------ */
  /* Menu & pricing (KRW)                                                */
  /* ------------------------------------------------------------------ */
  var TUMBLER_DISCOUNT = 200;
  var SHOT_PRICE = 500;
  var COUPON_CODE = 'HANGUL10';
  var COUPON_RATE = 0.1;

  var MENU = {
    americano: { ko: '아메리카노', price: 4500, hint: 'americano' },
    latte: { ko: '카페라떼', price: 5000, hint: 'latte' },
    vanilla: { ko: '바닐라라떼', price: 5500, hint: 'vanilla' },
    yuja: { ko: '유자차', price: 5000, hint: 'yuja' },
    cappuccino: { ko: '카푸치노', price: 5000, hint: 'cappuccino', soldout: true }
  };
  var MENU_ORDER = ['americano', 'latte', 'vanilla', 'yuja', 'cappuccino'];

  /* ------------------------------------------------------------------ */
  /* Korean labels for every hint key                                    */
  /* ------------------------------------------------------------------ */
  var KO = {
    order_type_title: '주문 방법을 선택해 주세요',
    dinein: '매장에서 식사',
    takeout: '포장',
    menu_title: '메뉴를 선택해 주세요',
    americano: '아메리카노',
    latte: '카페라떼',
    vanilla: '바닐라라떼',
    yuja: '유자차',
    cappuccino: '카푸치노',
    soldout: '품절',
    cart: '장바구니',
    pay: '결제하기',
    opt_title: '옵션을 선택해 주세요',
    temp: '온도 선택',
    ice: 'ICE',
    hot: 'HOT',
    tumbler: '텀블러 할인',
    shot: '샷 추가',
    less_sweet: '덜 달게',
    qty: '수량',
    add_cart: '장바구니 담기',
    back: '이전',
    review_title: '주문 내역 확인',
    order_type: '주문 방식',
    total: '총 결제 금액',
    card: '카드 결제',
    coupon: '쿠폰',
    receipt: '영수증 출력',
    items: '상품 금액',
    discount: '할인',
    empty_cart: '장바구니가 비어 있습니다',
    done_title: '주문이 완료되었습니다',
    call_num: '호출번호',
    receipt_done: '영수증이 출력되었습니다',
    receipt_none: '영수증이 출력되지 않았습니다',
    new_order: '새 주문 시작',
    change: '변경',
    add_more: '메뉴 추가',
    remove: '삭제',
    soldout_msg: '죄송합니다. 품절된 메뉴입니다.',
    pay_processing: '카드 결제 중입니다',
    receipt_title: '영수증'
  };

  /* ------------------------------------------------------------------ */
  /* Hints: EN / JA / ES — meaning, pronunciation, tip                   */
  /* ------------------------------------------------------------------ */
  var HINTS = {
    order_type_title: {
      en: { t: "Please choose how you'll order", r: 'ju-mun bang-beop-eul seon-taek-hae ju-se-yo', tip: '주문 방법 (ju-mun bang-beop) = order method. This first screen appears on almost every Korean kiosk.' },
      ja: { t: 'ご注文の方法をお選びください', r: 'チュムン バンボブル ソンテクヘ ジュセヨ', tip: '주문 방법 は「注文方法」。韓国のキオスクでは最初に必ず出る画面です。' },
      es: { t: 'Elige cómo vas a pedir', r: 'chu-mun bang-bop-ul son-tek-je ju-se-yo', tip: '주문 방법 significa «método de pedido». Es la primera pantalla en casi todos los kioscos coreanos.' }
    },
    dinein: {
      en: { t: 'Eat in — stay in the café', r: 'mae-jang-e-seo sik-sa', tip: 'Pick this to drink inside. 매장 = café/store, 식사 = eating. The classic mistake is tapping this when you actually want to leave with your drink.' },
      ja: { t: '店内で飲食', r: 'メジャンエソ シクサ', tip: '店内で飲むならこちら。매장＝店内、식사＝食事。持ち帰りたいのに押してしまう一番の間違いポイントです。' },
      es: { t: 'Comer en el local', r: 'me-jang-e-so sik-sa', tip: 'Elige esto si te quedas a tomar el café. 매장 es «local» y 식사 «comer». Es el error más común: pulsarlo cuando querías llevar.' }
    },
    takeout: {
      en: { t: 'Take out — to go', r: 'po-jang', tip: 'For drinks you carry away. Korean cafés write to-go orders as 포장 — learn this word before your trip.' },
      ja: { t: '持ち帰り（テイクアウト）', r: 'ポジャン', tip: '持って帰るならこちら。韓国のカフェでは「포장」がテイクアウトの合言葉です。' },
      es: { t: 'Para llevar', r: 'po-yang', tip: 'Elige esto si te llevas la bebida. En Corea «포장» es «para llevar»; apréndelo de memoria.' }
    },
    menu_title: {
      en: { t: 'Please choose from the menu', r: 'me-nyu-reul seon-taek-hae ju-se-yo', tip: 'Tap a drink to open its options. One item is marked 품절 (sold out) and cannot be ordered today.' },
      ja: { t: 'メニューをお選びください', r: 'メニュルル ソンテクヘ ジュセヨ', tip: 'ドリンクをタップするとオプション画面に進みます。품절（売り切れ）の項目だけは注文できません。' },
      es: { t: 'Elige del menú', r: 'me-nyu-rul son-tek-je ju-se-yo', tip: 'Toca una bebida para abrir sus opciones. Hay un artículo marcado 품절 (agotado) que hoy no se puede pedir.' }
    },
    americano: {
      en: { t: 'Americano — 4,500 won', r: 'a-me-ri-ka-no', tip: 'Espresso with hot water. The default coffee in Korea; ICE or HOT is chosen on the next screen.' },
      ja: { t: 'アメリカーノ — 4,500ウォン', r: 'アメリカノ', tip: 'エスプレッソにお湯を足したコーヒー。温度（ICE/HOT）は次の画面で選びます。' },
      es: { t: 'Americano — 4.500 wones', r: 'a-me-ri-ka-no', tip: 'Café espresso con agua caliente. La temperatura (ICE/HOT) se elige en la pantalla siguiente.' }
    },
    latte: {
      en: { t: 'Café latte — 5,000 won', r: 'ka-pe-ra-tte', tip: 'Espresso with steamed milk. 카페라떼 is the everyday name for a latte.' },
      ja: { t: 'カフェラテ — 5,000ウォン', r: 'カペラテ', tip: 'エスプレッソに温かいミルク。カフェラテは日常的な呼び方です。' },
      es: { t: 'Café con leche (latte) — 5.000 wones', r: 'ka-pe-ra-te', tip: 'Espresso con leche al vapor. «카페라떼» es como se pide un latte en Corea.' }
    },
    vanilla: {
      en: { t: 'Vanilla latte — 5,500 won', r: 'ba-nil-la-ra-tte', tip: 'A sweet latte with vanilla syrup. Choose 덜 달게 on the next screen if you want it less sweet.' },
      ja: { t: 'バニララテ — 5,500ウォン', r: 'バニルララテ', tip: 'バニラシロップ入りの甘いラテ。甘さ控えめなら次の画面で 덜 달게 を選びます。' },
      es: { t: 'Latte de vainilla — 5.500 wones', r: 'ba-nil-la-ra-te', tip: 'Latte dulce con sirope de vainilla. Si lo quieres menos dulce, elige 덜 달게 en la pantalla siguiente.' }
    },
    yuja: {
      en: { t: 'Citron tea (yuja tea) — 5,000 won', r: 'yu-ja-cha', tip: 'A warm, sweet citrus tea. 유자 is a Korean citrus similar to yuzu; 차 at the end of a name means tea.' },
      ja: { t: '柚子茶（ユジャ茶） — 5,000ウォン', r: 'ユジャチャ', tip: '甘くて温かい柑橘のお茶。유자 は柚子に似た韓国の果実、차 はお茶の意味です。' },
      es: { t: 'Té de yuzu (yuja) — 5.000 wones', r: 'yu-ja-cha', tip: 'Té cítrico caliente y dulce. 유자 es un cítrico parecido al yuzu; 차 significa «té».' }
    },
    cappuccino: {
      en: { t: 'Cappuccino — sold out', r: 'ka-pu-chi-no', tip: 'It is greyed out and stamped 품절 (sold out). Tapping it only shows a message — nothing is added to your cart.' },
      ja: { t: 'カプチーノ — 売り切れ', r: 'カプチノ', tip: '灰色で 품절（売り切れ）の表示。押しても案内が出るだけで、カートには入りません。' },
      es: { t: 'Cappuccino — agotado', r: 'ka-pu-chi-no', tip: 'Está en gris y marcado 품절 (agotado). Si lo pulsas solo aparece un aviso; no se añade al pedido.' }
    },
    soldout: {
      en: { t: 'Sold out', r: 'pum-jeol', tip: '품절 means sold out for today. Look for this stamp before you plan your order.' },
      ja: { t: '売り切れ', r: 'プムジョル', tip: '품절 は「品切れ・売り切れ」。注文前にこの表示を確認しましょう。' },
      es: { t: 'Agotado', r: 'pum-jol', tip: '품절 significa «agotado por hoy». Fíjate en este sello antes de pedir.' }
    },
    cart: {
      en: { t: 'Cart', r: 'jang-ba-gu-ni', tip: 'Shows how many drinks you have added so far.' },
      ja: { t: 'カート', r: 'チャンバグニ', tip: 'これまでに追加したドリンクの数が表示されます。' },
      es: { t: 'Carrito', r: 'chang-ba-gu-ni', tip: 'Muestra cuántas bebidas has añadido hasta ahora.' }
    },
    pay: {
      en: { t: 'Pay / check out', r: 'gyeol-je-ha-gi', tip: '결제 = payment, 하기 = to do. On the menu screen it opens the checkout; on the checkout screen it actually pays.' },
      ja: { t: 'お支払い（決済）', r: 'キョルジェハギ', tip: '결제＝決済。メニュー画面では確認画面へ進むボタン、確認画面では実際に支払うボタンです。' },
      es: { t: 'Pagar / finalizar compra', r: 'kyol-je-ha-gi', tip: '결제 significa «pago». En el menú abre la confirmación; en la confirmación, cobra de verdad.' }
    },
    opt_title: {
      en: { t: 'Choose your options', r: 'op-syeon-eul seon-taek-hae ju-se-yo', tip: 'Temperature and add-ons for this drink. The price on the bottom button updates as you tap.' },
      ja: { t: 'オプションをお選びください', r: 'オプションウル ソンテクヘ ジュセヨ', tip: '温度と追加オプション。選ぶたびに下の合計金額が変わります。' },
      es: { t: 'Elige tus opciones', r: 'op-syo-nul son-tek-je ju-se-yo', tip: 'Temperatura y extras de esta bebida. El precio del botón inferior cambia al tocar.' }
    },
    temp: {
      en: { t: 'Choose temperature', r: 'on-do seon-taek', tip: '온도 = temperature. ICE is 아아 (a-a) in café slang; HOT is 따뜻하게.' },
      ja: { t: '温度を選ぶ', r: 'オンド ソンテク', tip: '온도＝温度。アイスは略して「아아」、ホットは「따뜻하게」とも言います。' },
      es: { t: 'Elige la temperatura', r: 'on-do son-tek', tip: '온도 significa «temperatura». ICE se dice «아아» en la jerga de cafeterías y HOT «따뜻하게».' }
    },
    ice: {
      en: { t: 'Iced (cold)', r: 'a-i-seu', tip: 'Cold drink with ice. Korean kiosks print the English word ICE right on the button.' },
      ja: { t: 'アイス（冷たい）', r: 'アイス', tip: '氷入りの冷たい飲み物。ボタンには英語で ICE と書かれています。' },
      es: { t: 'Helado (frío)', r: 'a-i-su', tip: 'Bebida fría con hielo. El kiosco escribe ICE en inglés.' }
    },
    hot: {
      en: { t: 'Hot (warm)', r: 'tta-tteut-ha-ge', tip: 'A warm drink. The button says HOT; staff may also say 따뜻하게.' },
      ja: { t: 'ホット（温かい）', r: 'タットゥタゲ', tip: '温かい飲み物。ボタンは HOT、店員には「따뜻하게」も通じます。' },
      es: { t: 'Caliente', r: 'ta-tteu-ta-ge', tip: 'Bebida caliente. El botón dice HOT; también se dice 따뜻하게.' }
    },
    tumbler: {
      en: { t: 'Tumbler discount (−200 won)', r: 'teom-beul-leo hal-in', tip: 'You get 200 won off only if you hand over your own tumbler. Do not tick it otherwise — the café checks.' },
      ja: { t: 'タンブラー割引（−200ウォン）', r: 'トンブルロ ハリン', tip: 'マイタンブラーを持参したときだけ200ウォン引き。持っていないのに選ばないよう注意。' },
      es: { t: 'Descuento por vaso reutilizable (−200 wones)', r: 'tom-bul-lo ha-rin', tip: 'Solo se aplica si llevas tu propio vaso (텀블러). No lo marques si no lo tienes.' }
    },
    shot: {
      en: { t: 'Extra espresso shot (+500 won)', r: 'syat chu-ga', tip: '샷 = espresso shot, 추가 = add. Adds one more shot for 500 won.' },
      ja: { t: 'ショット追加（+500ウォン）', r: 'シャッ チュガ', tip: '샷＝エスプレッソ1ショット、추가＝追加。500ウォンで1杯追加します。' },
      es: { t: 'Shot extra (+500 wones)', r: 'syat chu-ga', tip: '샷 es «shot» y 추가 «añadir»: un shot más de espresso por 500 wones.' }
    },
    less_sweet: {
      en: { t: 'Less sweet', r: 'deol dal-ge', tip: 'Asks for less sugar or syrup. You can use this in any Korean café, not just the kiosk.' },
      ja: { t: '甘さ控えめ', r: 'トル ダルゲ', tip: '砂糖やシロップを少なめに。どの韓国カフェでも使えるフレーズです。' },
      es: { t: 'Menos dulce', r: 'tol tal-ge', tip: 'Pide menos azúcar o sirope. Sirve en cualquier cafetería coreana, no solo en el kiosco.' }
    },
    qty: {
      en: { t: 'Quantity', r: 'su-ryang', tip: 'The number of this exact drink. Use − and + to change it.' },
      ja: { t: '数量', r: 'スリャン', tip: 'このドリンクの杯数。− と + で変えます。' },
      es: { t: 'Cantidad', r: 'su-ryang', tip: 'Número de bebidas iguales. Cambia con − y +.' }
    },
    add_cart: {
      en: { t: 'Add to cart', r: 'jang-ba-gu-ni dam-gi', tip: 'Puts this drink, with your options, into your cart. You can add more drinks after this.' },
      ja: { t: 'カートに追加', r: 'チャンバグニ タムギ', tip: '選んだオプションごとカートに入れます。続けて別のドリンクも追加できます。' },
      es: { t: 'Añadir al carrito', r: 'chang-ba-gu-ni dam-gi', tip: 'Añade esta bebida con tus opciones al carrito. Después puedes añadir más.' }
    },
    back: {
      en: { t: 'Back', r: 'i-jeon', tip: 'Goes back one screen without adding anything.' },
      ja: { t: '戻る', r: 'イジョン', tip: '何も追加せずに1つ前の画面へ戻ります。' },
      es: { t: 'Atrás', r: 'i-yon', tip: 'Vuelve a la pantalla anterior sin añadir nada.' }
    },
    review_title: {
      en: { t: 'Review your order', r: 'ju-mun nae-yeok hwak-in', tip: 'Check the drinks, options, order type and total before paying.' },
      ja: { t: '注文内容の確認', r: 'チュムン ネヨク ファギン', tip: '支払う前に、ドリンク・オプション・注文方法・合計を確認します。' },
      es: { t: 'Revisa tu pedido', r: 'chu-mun ne-yok hwa-gin', tip: 'Comprueba bebidas, opciones, tipo de pedido y total antes de pagar.' }
    },
    order_type: {
      en: { t: 'Order type', r: 'ju-mun bang-sik', tip: 'Shows whether this order is 매장에서 식사 (eat in) or 포장 (take out).' },
      ja: { t: '注文方法', r: 'チュムン バンシク', tip: '매장에서 식사（店内）か 포장（持ち帰り）かを表示しています。' },
      es: { t: 'Tipo de pedido', r: 'chu-mun bang-sik', tip: 'Indica si el pedido es 매장에서 식사 (en el local) o 포장 (para llevar).' }
    },
    total: {
      en: { t: 'Total to pay', r: 'chong gyeol-je geum-aek', tip: 'Final amount after the tumbler and coupon discounts.' },
      ja: { t: 'お支払い合計', r: 'チョン キョルジェ クムエク', tip: 'タンブラー割引とクーポンを引いた最終金額です。' },
      es: { t: 'Total a pagar', r: 'chong kyol-je geum-ek', tip: 'Importe final tras el descuento del vaso y del cupón.' }
    },
    card: {
      en: { t: 'Pay by card', r: 'ka-deu gyeol-je', tip: 'Selects a credit or debit card as the payment method. It only selects — then press 결제하기 to pay.' },
      ja: { t: 'カード決済', r: 'カドゥ キョルジェ', tip: 'クレジット／デビットカードを支払い方法に選びます。選んだあと下の 결제하기 で支払います。' },
      es: { t: 'Pago con tarjeta', r: 'ka-deu kyol-je', tip: 'Selecciona tarjeta como método de pago. Después pulsa 결제하기 para pagar.' }
    },
    coupon: {
      en: { t: 'Coupon', r: 'ku-pon', tip: 'Opens a box to type a coupon code. In this demo, HANGUL10 gives 10% off.' },
      ja: { t: 'クーポン', r: 'クポン', tip: 'クーポン番号の入力欄が開きます。このデモでは HANGUL10 で10%オフ。' },
      es: { t: 'Cupón', r: 'ku-pon', tip: 'Abre una casilla para escribir el código. En esta demo, HANGUL10 da un 10 % de descuento.' }
    },
    receipt: {
      en: { t: 'Print receipt', r: 'yeong-su-jeung chul-ryeok', tip: '영수증 = receipt, 출력 = print out. Turn it off if you do not need paper. Staff also ask 영수증 받으세요?' },
      ja: { t: 'レシート発行', r: 'ヨンスジュン チュルリョク', tip: '영수증＝レシート、출력＝出力。紙が要らなければオフに。店員は「영수증 받으세요?」と聞くこともあります。' },
      es: { t: 'Imprimir recibo', r: 'yong-su-jung chul-ryok', tip: '영수증 es «recibo» y 출력 «imprimir». Desactívalo si no lo necesitas.' }
    },
    items: {
      en: { t: 'Items', r: 'sang-pum geum-aek', tip: 'Sum of the drinks with their add-ons, before discounts.' },
      ja: { t: '商品金額', r: 'サンプム クムエク', tip: '割引前の、ドリンクと追加オプションの合計です。' },
      es: { t: 'Productos', r: 'sang-pum geum-ek', tip: 'Suma de bebidas y extras antes de descuentos.' }
    },
    discount: {
      en: { t: 'Discount', r: 'hal-in', tip: 'Money taken off — tumbler discount and coupon.' },
      ja: { t: '割引', r: 'ハリン', tip: 'タンブラー割引やクーポンなどの値引きです。' },
      es: { t: 'Descuento', r: 'ha-rin', tip: 'Cantidad rebajada: vaso reutilizable y cupón.' }
    },
    empty_cart: {
      en: { t: 'Your cart is empty', r: 'jang-ba-gu-ni-ga bi-eo it-seum-ni-da', tip: 'Add a drink from the menu first.' },
      ja: { t: 'カートは空です', r: 'チャンバグニガ ビオ イッスムニダ', tip: '先にメニューからドリンクを追加してください。' },
      es: { t: 'Tu carrito está vacío', r: 'chang-ba-gu-ni-ga bi-o it-sum-ni-da', tip: 'Primero añade una bebida desde el menú.' }
    },
    done_title: {
      en: { t: 'Your order is complete', r: 'ju-mun-i wan-ryo-doe-eot-seum-ni-da', tip: '주문 = order, 완료 = completed. Now wait for your call number.' },
      ja: { t: 'ご注文が完了しました', r: 'チュムニ ワンリョデオッスムニダ', tip: '주문＝注文、완료＝完了。呼び出し番号を待ちましょう。' },
      es: { t: 'Tu pedido está completo', r: 'chu-mun-i wan-ryo-dwe-ot-sum-ni-da', tip: '주문 es «pedido» y 완료 «completado». Espera tu número.' }
    },
    call_num: {
      en: { t: 'Call number', r: 'ho-chul-beon-ho', tip: '호출번호 57 = «call number 57». Listen for 오십칠 번 (o-sip-chil beon) or watch the screen.' },
      ja: { t: '呼び出し番号', r: 'ホチュルボノ', tip: '호출번호 57 は「呼び出し番号57」。『오십칠 번』と呼ばれるか、画面の表示を待ちます。' },
      es: { t: 'Número de llamada', r: 'ho-chul-bon-ho', tip: '호출번호 57 es «número de llamada 57». Escucha «o-sip-chil beon» o mira la pantalla.' }
    },
    receipt_done: {
      en: { t: 'Your receipt is printing', r: 'yeong-su-jeung-i chul-ryeok-doe-eot-seum-ni-da', tip: 'Take it from the slot below the kiosk.' },
      ja: { t: 'レシートが発行されました', r: 'ヨンスジュンイ チュルリョクデオッスムニダ', tip: 'キオスク下部の取り出し口から受け取ります。' },
      es: { t: 'Tu recibo se está imprimiendo', r: 'yong-su-jung-i chul-ryok-dwe-ot-sum-ni-da', tip: 'Recógelo en la ranura de la parte inferior del kiosco.' }
    },
    receipt_none: {
      en: { t: 'No receipt will be printed', r: 'yeong-su-jeung-i chul-ryeok-doe-ji an-at-seum-ni-da', tip: 'You chose not to print a receipt; a photo of the screen is enough.' },
      ja: { t: 'レシートは発行されません', r: 'ヨンスジュンイ チュルリョクデオッジ アナッスムニダ', tip: 'レシートなしを選択しました。画面の写真で十分です。' },
      es: { t: 'No se imprimirá recibo', r: 'yong-su-jung-i chul-ryok-dwe-ji an-at-sum-ni-da', tip: 'Elegiste no imprimir recibo; basta con una foto de la pantalla.' }
    },
    new_order: {
      en: { t: 'Start a new order', r: 'sae ju-mun si-jak', tip: 'Clears the kiosk and begins again from the first screen.' },
      ja: { t: '新しい注文を始める', r: 'セ チュムン シジャク', tip: 'キオスクをリセットして最初の画面からやり直します。' },
      es: { t: 'Empezar un pedido nuevo', r: 'se chu-mun si-jak', tip: 'Limpia el kiosco y vuelve a la primera pantalla.' }
    },
    change: {
      en: { t: 'Change', r: 'byeon-gyeong', tip: 'Go back and switch between 매장에서 식사 and 포장.' },
      ja: { t: '変更', r: 'ピョンギョン', tip: '매장에서 식사 と 포장 を切り替えます。' },
      es: { t: 'Cambiar', r: 'pyon-gyong', tip: 'Cambia entre 매장에서 식사 y 포장.' }
    },
    add_more: {
      en: { t: 'Add more items', r: 'me-nyu chu-ga', tip: 'Go back to the menu to add another drink to this order.' },
      ja: { t: 'メニューを追加', r: 'メニュ チュガ', tip: 'メニューに戻って別のドリンクを追加します。' },
      es: { t: 'Añadir más', r: 'me-nyu chu-ga', tip: 'Vuelve al menú para añadir otra bebida.' }
    },
    remove: {
      en: { t: 'Remove', r: 'sak-je', tip: 'Takes this line out of your cart.' },
      ja: { t: '削除', r: 'サクチェ', tip: 'この行をカートから削除します。' },
      es: { t: 'Quitar', r: 'sak-je', tip: 'Elimina esta línea del carrito.' }
    },
    soldout_msg: {
      en: { t: 'Sorry, that item is sold out.', r: 'joe-song-ham-ni-da. pum-jeol-doen me-nyu-im-ni-da', tip: 'The polite apology 죄송합니다 («sorry») opens most bad-news sentences.' },
      ja: { t: '申し訳ありません。売り切れのメニューです。', r: 'チェソンハムニダ。プムジョルデン メニュイムニダ', tip: '죄송합니다 は「申し訳ありません」の丁寧な表現です。' },
      es: { t: 'Lo sentimos, ese artículo está agotado.', r: 'choe-song-ham-ni-da. pum-jol-dwen me-nyu-im-ni-da', tip: '죄송합니다 es la disculpa formal («lo sentimos»).' }
    },
    pay_processing: {
      en: { t: 'Processing your card payment…', r: 'ka-deu gyeol-je jung-im-ni-da', tip: 'A message real kiosks show for a moment: «card payment in progress».' },
      ja: { t: 'カード決済中です…', r: 'カドゥ キョルジェ ジュンイムニダ', tip: '本物のキオスクでも一瞬表示される「カード決済中」のメッセージです。' },
      es: { t: 'Procesando el pago con tarjeta…', r: 'ka-deu kyol-je jung-im-ni-da', tip: 'Es el aviso de «pago con tarjeta en curso» que también verás en kioscos reales.' }
    },
    receipt_title: {
      en: { t: 'Receipt', r: 'yeong-su-jeung', tip: 'A summary of your order and payment.' },
      ja: { t: 'レシート', r: 'ヨンスジュン', tip: '注文と支払いの控えです。' },
      es: { t: 'Recibo', r: 'yong-su-jung', tip: 'Resumen de tu pedido y pago.' }
    }
  };

  /* Terms listed in the aside hint card, per step */
  var STEP_HINTS = [
    ['order_type_title', 'dinein', 'takeout'],
    ['menu_title', 'americano', 'latte', 'vanilla', 'yuja', 'cappuccino', 'soldout'],
    ['opt_title', 'temp', 'ice', 'hot', 'tumbler', 'shot', 'less_sweet', 'qty', 'add_cart'],
    ['review_title', 'total', 'card', 'coupon', 'receipt'],
    ['done_title', 'call_num', 'receipt_done', 'new_order']
  ];

  /* "Common trap" text per step */
  var STEP_TRAP = [
    {
      en: '매장에서 식사 vs 포장 is the #1 mistake: sitting inside → 매장에서 식사; taking the cup out → 포장.',
      ja: '매장에서 식사 と 포장 の選び間違いが一番多いミス。店内で飲むなら 매장에서 식사、持ち帰るなら 포장 です。',
      es: 'El error número uno: 매장에서 식사 es para quedarte en el local y 포장 para llevar la bebida.'
    },
    {
      en: 'A drink stamped 품절 is sold out today. Tapping it only shows a message — do not keep tapping; choose another drink.',
      ja: '품절 の付いたドリンクは本日売り切れ。押しても案内が出るだけなので、別のドリンクを選びましょう。',
      es: 'Una bebida marcada 품절 está agotada hoy: al tocarla solo verás un aviso. Elige otra.'
    },
    {
      en: 'Tick 텀블러 할인 only if you actually brought a tumbler. 샷 추가 adds +500 won; 덜 달게 is free.',
      ja: '텀블러 할인 はタンブラーを持っているときだけ。샷 추가 は +500ウォン、덜 달게 は無料です。',
      es: 'Marca 텀블러 할인 solo si llevas vaso propio. 샷 추가 suma +500 wones; 덜 달게 es gratis.'
    },
    {
      en: 'Choose 카드 결제 first, then press 결제하기 at the bottom — that is the button that actually pays. Coupon code: HANGUL10 (10% off).',
      ja: '先に 카드 결제 を選び、下の 결제하기 を押して支払います。クーポン番号は HANGUL10（10%オフ）。',
      es: 'Elige primero 카드 결제 y luego pulsa 결제하기 abajo: ese es el botón que paga. Cupón: HANGUL10 (10 % de descuento).'
    },
    {
      en: 'Your number is 호출번호 57. Watch the screen and listen for 오십칠 번 (o-sip-chil beon).',
      ja: '呼び出し番号は 57。画面を見て『오십칠 번（オシプチル ボン）』を待ちましょう。',
      es: 'Tu número es 호출번호 57. Mira la pantalla y escucha «o-sip-chil beon».'
    }
  ];

  /* ------------------------------------------------------------------ */
  /* UI chrome strings                                                   */
  /* ------------------------------------------------------------------ */
  var T = {
    en: {
      brandSub: 'Korean Café Kiosk Simulator',
      hintOn: 'Turn hints off',
      hintOff: 'Turn hints on',
      steps: ['Order type', 'Menu', 'Options', 'Payment', 'Done'],
      stepFmt: function (n) { return 'Step ' + n + ' of 5'; },
      startSub: "Tap how you'd like to order, just like at a real café kiosk.",
      hint: {
        title: 'Hint',
        onTitle: 'Step guide',
        offTitle: 'Hints are off',
        offBody: 'The kiosk shows Korean only, just like the real thing. Turn hints on for English translations, a pronunciation guide and the traps to avoid.',
        btnOn: 'Turn hints on',
        trap: 'Common trap',
        tip: 'Tip: press and hold any Korean text on the kiosk to peek at its meaning.'
      },
      mission: {
        kicker: '오늘의 미션',
        title: "Today's missions",
        sub: 'Order exactly what each mission says to clear it.',
        done: 'Done',
        clear: 'Mission clear!',
        clearSub: 'You ordered exactly what the mission asked.',
        badge: 'Mission badge earned',
        allDone: 'All three missions cleared.'
      },
      summary: {
        kicker: '학습 요약',
        title: 'What you just practised',
        sub: 'Words from your order — read each one aloud once.'
      },
      coupon: {
        kicker: '쿠폰',
        title: 'Enter a coupon code',
        label: 'Coupon code',
        apply: 'Apply',
        cancel: 'Cancel',
        okToastKo: '쿠폰이 적용되었습니다.',
        okToastLoc: 'Coupon applied: 10% off.',
        errEmpty: 'Please enter a coupon code.',
        errWrong: 'That coupon code is not valid.',
        already: 'This coupon is already applied.'
      },
      toast: {
        soldoutKo: '죄송합니다. 카푸치노는 품절되었습니다.',
        soldoutLoc: 'Sorry, the cappuccino is sold out today.',
        addedKo: '장바구니에 담았습니다.',
        addedLoc: 'Added to your cart.',
        cardKo: '카드 결제를 선택했습니다. 아래 결제하기를 눌러 주세요.',
        cardLoc: 'Card payment selected. Press 결제하기 below to pay.',
        emptyKo: '장바구니가 비어 있습니다.',
        emptyLoc: 'Your cart is empty.'
      },
      processing: 'Processing your card payment…',
      underKiosk: 'A real Korean café kiosk screen, recreated for practice. Free, no sign-up.',
      footerNote: 'Free practice · No account needed',
      toolLink: 'Numbers',
      toolSound: 'Sound',
      toolKiip: 'KIIP CBT',
      footerTool: 'Numbers & Counters — free converter & quiz →',
      footerSound: 'Sound — pronunciation converter →',
      footerKiip: 'KIIP CBT mock exam →',
      cta: {
        kicker: 'Blueskies Korean Study',
        title: 'Keep going after the kiosk',
        body: 'You just ordered in Korean. These take you into real cafés, menus and signs.',
        extraLabel: 'Also from the store:',
        extraText: 'Hangul Handwriting Practice — 32 pages of handwriting drills',
        cards: [
          { tag: 'Wallet cards', title: 'Korea Travel Survival Cards', desc: '48 print-at-home cards sized for your wallet: ordering food, asking for help, reading signs.', href: LINKS.en.primary, cta: 'See the Survival Cards →' },
          { tag: 'Full store', title: 'Blueskies Korean Study on Gumroad', desc: 'Hangul workbooks, travel reading kits and flashcards for adult learners.', href: LINKS.en.second, cta: 'Visit the store →' }
        ]
      }
    },
    ja: {
      brandSub: '韓国カフェ キオスク注文シミュレーター',
      hintOn: 'ヒントを隠す',
      hintOff: 'ヒントを表示',
      steps: ['注文方法', 'メニュー', 'オプション', 'お支払い', '完了'],
      stepFmt: function (n) { return 'ステップ ' + n + ' / 5'; },
      startSub: '本物のカフェのキオスクと同じように、注文方法をタップします。',
      hint: {
        title: 'ヒント',
        onTitle: 'このステップのポイント',
        offTitle: 'ヒントはオフです',
        offBody: 'キオスクは本物と同じく韓国語だけが表示されます。ヒントをオンにすると、日本語訳・発音ガイド・間違えやすいポイントが表示されます。',
        btnOn: 'ヒントを表示',
        trap: '間違えやすい落とし穴',
        tip: 'コツ：キオスクの韓国語を長押しすると、その場で意味を確認できます。'
      },
      mission: {
        kicker: '오늘의 미션',
        title: '今日のミッション',
        sub: 'ミッションのとおりに注文するとクリアです。',
        done: 'クリア',
        clear: 'ミッションクリア！',
        clearSub: 'ミッションどおりに注文できました。',
        badge: 'ミッションバッジ獲得',
        allDone: '3つのミッションをすべてクリアしました。'
      },
      summary: {
        kicker: '학습 요약',
        title: '今回練習した表現',
        sub: '注文で使った言葉です。ひとつずつ声に出して読んでみましょう。'
      },
      coupon: {
        kicker: '쿠폰',
        title: 'クーポン番号を入力',
        label: 'クーポンコード',
        apply: '適用',
        cancel: 'キャンセル',
        okToastKo: '쿠폰이 적용되었습니다.',
        okToastLoc: '10%オフクーポンを適用しました。',
        errEmpty: 'クーポン番号を入力してください。',
        errWrong: '使用できないクーポンです。',
        already: 'このクーポンはすでに適用されています。'
      },
      toast: {
        soldoutKo: '죄송합니다. 카푸치노는 품절되었습니다.',
        soldoutLoc: '申し訳ありません。カプチーノは本日売り切れです。',
        addedKo: '장바구니에 담았습니다.',
        addedLoc: 'カートに追加しました。',
        cardKo: '카드 결제를 선택했습니다. 아래 결제하기를 눌러 주세요.',
        cardLoc: 'カード決済を選択しました。下の 결제하기 を押してください。',
        emptyKo: '장바구니가 비어 있습니다.',
        emptyLoc: 'カートは空です。'
      },
      processing: 'カード決済を処理しています…',
      underKiosk: '本物の韓国カフェのキオスク画面を再現した練習ツール。無料・登録不要。',
      footerNote: '無料で練習 · 登録不要',
      toolLink: '数字',
      toolSound: '発音',
      toolKiip: 'KIIP CBT',
      footerTool: '数字・助数詞 — 無料変換＆クイズ →',
      footerSound: '発音コンバーター →',
      footerKiip: 'KIIP CBT 模擬試験 →',
      cta: {
        kicker: 'Blueskies Korean Study',
        title: 'キオスクの次は、旅で使える韓国語へ',
        body: '注文の流れを韓国語で体験できました。次は、実際の旅行で出会うメニューや案内文を読めるように。',
        extraLabel: 'その他の教材：',
        extraText: 'ハングル手書き練習シート — 32ページ',
        cards: [
          { tag: '無料サンプル', title: '韓国旅行 読み取りキット（日本語版）無料サンプル', desc: '看板・メニュー・案内文を読むための実践リーディング。まずは無料サンプルから。', href: LINKS.ja.primary, cta: '無料サンプルを見る →' },
          { tag: '本編', title: '韓国旅行 読み取りキット（日本語版）本編', desc: '44ページ＋ポケットカード付きの本編。', href: LINKS.ja.second, cta: '本編を見る →' }
        ]
      }
    },
    es: {
      brandSub: 'Simulador de kiosco de café coreano',
      hintOn: 'Ocultar pistas',
      hintOff: 'Mostrar pistas',
      steps: ['Tipo de pedido', 'Menú', 'Opciones', 'Pago', 'Listo'],
      stepFmt: function (n) { return 'Paso ' + n + ' de 5'; },
      startSub: 'Toca cómo quieres pedir, igual que en un kiosco de café real.',
      hint: {
        title: 'Pista',
        onTitle: 'Guía del paso',
        offTitle: 'Las pistas están desactivadas',
        offBody: 'El kiosco muestra solo coreano, igual que en la vida real. Activa las pistas para ver la traducción al español, la pronunciación y las trampas más comunes.',
        btnOn: 'Activar pistas',
        trap: 'Error común',
        tip: 'Consejo: mantén pulsado cualquier texto en coreano del kiosco para ver su significado.'
      },
      mission: {
        kicker: '오늘의 미션',
        title: 'Misiones de hoy',
        sub: 'Pide exactamente lo que dice cada misión para superarla.',
        done: 'Hecha',
        clear: '¡Misión cumplida!',
        clearSub: 'Pediste exactamente lo que pedía la misión.',
        badge: 'Insignia de misión conseguida',
        allDone: 'Has superado las tres misiones.'
      },
      summary: {
        kicker: '학습 요약',
        title: 'Lo que acabas de practicar',
        sub: 'Palabras de tu pedido: léelas una vez en voz alta.'
      },
      coupon: {
        kicker: '쿠폰',
        title: 'Introduce el código del cupón',
        label: 'Código de cupón',
        apply: 'Aplicar',
        cancel: 'Cancelar',
        okToastKo: '쿠폰이 적용되었습니다.',
        okToastLoc: 'Cupón aplicado: 10 % de descuento.',
        errEmpty: 'Introduce un código de cupón.',
        errWrong: 'Ese cupón no es válido.',
        already: 'Este cupón ya está aplicado.'
      },
      toast: {
        soldoutKo: '죄송합니다. 카푸치노는 품절되었습니다.',
        soldoutLoc: 'Lo sentimos, el cappuccino está agotado hoy.',
        addedKo: '장바구니에 담았습니다.',
        addedLoc: 'Añadido al carrito.',
        cardKo: '카드 결제를 선택했습니다. 아래 결제하기를 눌러 주세요.',
        cardLoc: 'Pago con tarjeta seleccionado. Pulsa 결제하기 abajo para pagar.',
        emptyKo: '장바구니가 비어 있습니다.',
        emptyLoc: 'Tu carrito está vacío.'
      },
      processing: 'Procesando el pago con tarjeta…',
      underKiosk: 'Pantalla de kiosco de café coreano recreada para practicar. Gratis y sin registro.',
      footerNote: 'Práctica gratuita · Sin cuenta',
      toolLink: 'Números',
      toolSound: 'Pronunciación',
      toolKiip: 'KIIP CBT',
      footerTool: 'Números y contadores — conversor y quiz gratis →',
      footerSound: 'Conversor de pronunciación →',
      footerKiip: 'Simulacro KIIP CBT →',
      cta: {
        kicker: 'Blueskies Korean Study',
        title: 'Sigue practicando después del kiosco',
        body: 'Ya pediste en coreano. Ahora, las palabras que vas a encontrar en cafeterías, menús y carteles reales.',
        extraLabel: 'También en la tienda:',
        extraText: 'Hangul Handwriting Practice — 32 páginas de ejercicios de escritura',
        cards: [
          { tag: 'Muestra gratis', title: 'Kit de lectura para viajar a Corea (español)', desc: 'Menús, letreros y avisos explicados para leer sin traductor. Empieza con la muestra gratuita.', href: LINKS.es.primary, cta: 'Ver la muestra gratis →' },
          { tag: 'Versión completa', title: 'Kit de lectura para viajar a Corea — versión completa', desc: '44 páginas más tarjetas de bolsillo.', href: LINKS.es.second, cta: 'Ver la versión completa →' }
        ]
      }
    }
  };

  /* ------------------------------------------------------------------ */
  /* Missions                                                            */
  /* ------------------------------------------------------------------ */
  var MISSION_POOL = [
    { id: 'm1', ko: '아이스 아메리카노 1잔, 포장, 샷 추가', en: 'One iced americano, to go, with an extra shot', ja: 'アイスアメリカーノ1杯、持ち帰り、ショット追加', es: 'Un americano helado para llevar, con un shot extra', spec: { orderType: 'takeout', item: { id: 'americano', qty: 1, temp: 'ice', shot: true } } },
    { id: 'm2', ko: '따뜻한 카페라떼 1잔, 매장에서 식사, 텀블러 할인', en: 'One hot café latte, eat in, with the tumbler discount', ja: 'ホットのカフェラテ1杯、店内で飲食、タンブラー割引', es: 'Un café con leche caliente, en el local, con descuento por vaso reutilizable', spec: { orderType: 'dinein', item: { id: 'latte', qty: 1, temp: 'hot', tumbler: true } } },
    { id: 'm3', ko: '따뜻한 유자차 1잔, 매장에서 식사', en: 'One hot citron tea, eat in', ja: 'ホットの柚子茶1杯、店内で飲食', es: 'Un té de yuzu caliente, en el local', spec: { orderType: 'dinein', item: { id: 'yuja', qty: 1, temp: 'hot' } } },
    { id: 'm4', ko: '아이스 바닐라라떼 2잔, 포장, 덜 달게', en: 'Two iced vanilla lattes, to go, less sweet', ja: 'アイスのバニララテ2杯、持ち帰り、甘さ控えめ', es: 'Dos lattes de vainilla helados, para llevar, menos dulces', spec: { orderType: 'takeout', item: { id: 'vanilla', qty: 2, temp: 'ice', lessSweet: true } } },
    { id: 'm5', ko: '따뜻한 아메리카노 1잔, 포장, 텀블러 할인', en: 'One hot americano, to go, with the tumbler discount', ja: 'ホットのアメリカーノ1杯、持ち帰り、タンブラー割引', es: 'Un americano caliente, para llevar, con descuento por vaso reutilizable', spec: { orderType: 'takeout', item: { id: 'americano', qty: 1, temp: 'hot', tumbler: true } } },
    { id: 'm6', ko: '아이스 카페라떼 1잔, 매장에서 식사, 샷 추가, 덜 달게', en: 'One iced café latte, eat in, extra shot, less sweet', ja: 'アイスのカフェラテ1杯、店内で飲食、ショット追加、甘さ控えめ', es: 'Un café con leche helado, en el local, con shot extra y menos dulce', spec: { orderType: 'dinein', item: { id: 'latte', qty: 1, temp: 'ice', shot: true, lessSweet: true } } },
    { id: 'm7', ko: '아이스 유자차 1잔, 포장', en: 'One iced citron tea, to go', ja: 'アイスの柚子茶1杯、持ち帰り', es: 'Un té de yuzu helado, para llevar', spec: { orderType: 'takeout', item: { id: 'yuja', qty: 1, temp: 'ice' } } },
    { id: 'm8', ko: '아이스 아메리카노 2잔, 매장에서 식사', en: 'Two iced americanos, eat in', ja: 'アイスアメリカーノ2杯、店内で飲食', es: 'Dos americanos helados, en el local', spec: { orderType: 'dinein', item: { id: 'americano', qty: 2, temp: 'ice' } } }
  ];

  /* ------------------------------------------------------------------ */
  /* State                                                               */
  /* ------------------------------------------------------------------ */
  var state = {
    lang: 'en',
    hints: false,
    step: 0,
    orderType: null,
    cart: [],
    draft: null,
    payCard: true,
    coupon: false,
    receipt: true,
    missions: [],
    clearedThisOrder: [],
    lastOrder: null
  };

  var el = {};
  var toastTimer = null;
  var peekTimer = null;
  var pressTimer = null;
  var suppressClick = false;

  /* ------------------------------------------------------------------ */
  /* Helpers                                                             */
  /* ------------------------------------------------------------------ */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function won(n) {
    var sign = n < 0 ? '−' : '';
    return sign + Math.abs(n).toLocaleString('en-US') + '원';
  }
  function ui() { return T[state.lang]; }

  function kr(key, cls) {
    var h = HINTS[key][state.lang];
    var inline = '<span class="hint-inline" aria-hidden="true">' + esc(h.t) + '<span class="rom">' + esc(h.r) + '</span></span>';
    return '<span class="kr ' + (cls || '') + '" data-hint="' + key + '">' + esc(KO[key]) + inline + '</span>';
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function newMissions() {
    return shuffle(MISSION_POOL).slice(0, 3).map(function (m) {
      return { id: m.id, ko: m.ko, en: m.en, ja: m.ja, es: m.es, spec: m.spec, done: false };
    });
  }

  function cartQty() {
    return state.cart.reduce(function (s, it) { return s + it.qty; }, 0);
  }
  function unitPrice(it) {
    return MENU[it.id].price + (it.shot ? SHOT_PRICE : 0) - (it.tumbler ? TUMBLER_DISCOUNT : 0);
  }
  function lineTotal(it) { return unitPrice(it) * it.qty; }
  function totalsOf(cart, coupon) {
    var itemsTotal = 0, tumblerDisc = 0;
    cart.forEach(function (it) {
      itemsTotal += (MENU[it.id].price + (it.shot ? SHOT_PRICE : 0)) * it.qty;
      tumblerDisc += (it.tumbler ? TUMBLER_DISCOUNT : 0) * it.qty;
    });
    var afterTumbler = itemsTotal - tumblerDisc;
    var couponDisc = coupon ? Math.round(afterTumbler * COUPON_RATE) : 0;
    return {
      itemsTotal: itemsTotal,
      tumblerDisc: tumblerDisc,
      couponDisc: couponDisc,
      grand: afterTumbler - couponDisc
    };
  }

  function fmtDate(ts) {
    try {
      var parts = new Intl.DateTimeFormat('ko-KR', {
        timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hour12: false
      }).formatToParts(new Date(ts));
      var g = function (t) { for (var i = 0; i < parts.length; i++) { if (parts[i].type === t) return parts[i].value; } return ''; };
      return g('year') + '.' + g('month') + '.' + g('day') + ' ' + g('hour') + ':' + g('minute');
    } catch (e) { return ''; }
  }

  /* ------------------------------------------------------------------ */
  /* Icons & thumbnails (inline SVG)                                     */
  /* ------------------------------------------------------------------ */
  var ICON_DINEIN = '<svg class="choice-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 20h22v9a11 11 0 0 1-22 0v-9Z"/><path d="M32 22h3.5a5.5 5.5 0 0 1 0 11H32"/><path d="M6 42h30"/><path d="M17 14c0-2 2-2 2-4M24 14c0-2 2-2 2-4"/></svg>';
  var ICON_TAKEOUT = '<svg class="choice-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16h24l3 24H9l3-24Z"/><path d="M18 16v-3a6 6 0 0 1 12 0v3"/><path d="M19 25h10"/></svg>';

  function thumbSvg(id) {
    var liquid = { americano: '#3E2B21', latte: '#C2925F', vanilla: '#E3C28F', yuja: '#E7B93C', cappuccino: '#C69A6E' }[id];
    var band = { americano: '#5A4132', latte: '#F3E7D3', vanilla: '#F7EBD5', yuja: '#F3D06B', cappuccino: '#F1E4CF' }[id];
    var extra = '';
    if (id === 'yuja') extra = '<circle cx="26" cy="27" r="4" fill="#F6D45A" stroke="#B98A1F" stroke-width="1.4"/><path d="M26 23v8M22 27h8" stroke="#B98A1F" stroke-width="1.2"/>';
    if (id === 'vanilla') extra = '<path d="M17 26h4M23 26h4M29 26h4" stroke="#B89255" stroke-width="1.4" stroke-linecap="round"/>';
    if (id === 'latte') extra = '<path d="M20 28c2.5-2 5.5-2 8 0-2.5 2-5.5 2-8 0Z" fill="#8C5A2E" opacity=".55"/>';
    if (id === 'cappuccino') extra = '<path d="M17 25h16" stroke="#9C7448" stroke-width="1.4" stroke-linecap="round"/>';
    return '<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
      '<path d="M11 17h22v13a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9V17Z" fill="' + liquid + '"/>' +
      '<path d="M11 17h22v4.5H11z" fill="' + band + '"/>' + extra +
      '<path d="M33 20.5h3a5 5 0 0 1 0 10h-3" stroke="#2B2620" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M11 17h22v13a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9V17Z" stroke="#2B2620" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M18.5 13c0-2 2-2 2-4M25.5 13c0-2 2-2 2-4" stroke="#2B2620" stroke-width="2" stroke-linecap="round"/>' +
      '</svg>';
  }

  /* ------------------------------------------------------------------ */
  /* Screens                                                             */
  /* ------------------------------------------------------------------ */
  function kHead(stepNo) {
    return '<div class="ks-head">' +
      '<div class="ks-brand">BLUESKY CAFE <em>블루스카이 카페</em></div>' +
      '<div class="ks-stepchip">' + stepNo + ' / 5</div>' +
      '</div>';
  }

  function screenStart() {
    return kHead(1) +
      '<div class="ks-body">' +
        '<h2 class="ks-title">' + kr('order_type_title') + '</h2>' +
        '<p class="ks-sub">' + esc(ui().startSub) + '</p>' +
        '<div class="choice-grid">' +
          '<button type="button" class="choice" data-action="orderType" data-value="dinein">' + ICON_DINEIN + kr('dinein', 'choice-kr') + '</button>' +
          '<button type="button" class="choice" data-action="orderType" data-value="takeout">' + ICON_TAKEOUT + kr('takeout', 'choice-kr') + '</button>' +
        '</div>' +
      '</div>';
  }

  function screenMenu() {
    var typeKey = state.orderType === 'dinein' ? 'dinein' : 'takeout';
    var items = MENU_ORDER.map(function (id) {
      var m = MENU[id];
      var sold = !!m.soldout;
      return '<button type="button" class="menu-item' + (sold ? ' is-soldout' : '') + '" data-action="pickItem" data-id="' + id + '"' + (sold ? ' aria-disabled="true"' : '') + '>' +
        '<span class="thumb">' + thumbSvg(id) + '</span>' +
        '<span class="mi-main">' + kr(m.hint, 'mi-name') + '<span class="mi-price">' + won(m.price) + '</span></span>' +
        (sold ? '<span class="mi-badge">' + kr('soldout') + '</span>' : '<span class="mi-plus" aria-hidden="true">＋</span>') +
        '</button>';
    }).join('');

    var qty = cartQty();
    var total = 0;
    state.cart.forEach(function (it) { total += lineTotal(it); });

    return kHead(2) +
      '<div class="ks-body">' +
        '<div class="ks-orderbar"><span>' + kr('order_type') + '</span><span class="chip">' + esc(KO[typeKey]) + '</span><button type="button" class="text-btn" data-action="changeOrderType">' + esc(KO.change) + '</button></div>' +
        '<h2 class="ks-title">' + kr('menu_title') + '</h2>' +
        '<div class="menu-list">' + items + '</div>' +
      '</div>' +
      '<div class="ks-foot">' +
        '<div class="cart-sum">' + kr('cart', 'cs-label') + '<b>' + qty + '잔 · ' + won(total) + '</b></div>' +
        '<button type="button" class="btn-primary" data-action="goReview"' + (qty ? '' : ' disabled') + '>' + kr('pay') + '</button>' +
      '</div>';
  }

  function screenOptions() {
    var d = state.draft;
    var m = MENU[d.id];
    var unit = m.price + (d.shot ? SHOT_PRICE : 0) - (d.tumbler ? TUMBLER_DISCOUNT : 0);

    function toggleBtn(opt, key, priceText) {
      var on = d[opt];
      return '<button type="button" class="opt-toggle' + (on ? ' active' : '') + '" data-action="toggleOpt" data-opt="' + opt + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        '<span class="ot-main">' + kr(key, 'ot-name') + '<span class="ot-price">' + priceText + '</span></span>' +
        '<span class="ot-check" aria-hidden="true">✓</span>' +
        '</button>';
    }

    return kHead(3) +
      '<div class="ks-body">' +
        '<div class="opt-item">' +
          '<span class="thumb">' + thumbSvg(d.id) + '</span>' +
          '<span class="mi-main">' + kr(m.hint, 'mi-name') + '<span class="mi-price">' + won(m.price) + '</span></span>' +
        '</div>' +
        '<div class="opt-group">' +
          '<div class="opt-label">' + kr('temp') + '</div>' +
          '<div class="seg">' +
            '<button type="button" class="seg-btn' + (d.temp === 'ice' ? ' active' : '') + '" data-action="setTemp" data-value="ice" aria-pressed="' + (d.temp === 'ice') + '">' + kr('ice') + '</button>' +
            '<button type="button" class="seg-btn' + (d.temp === 'hot' ? ' active' : '') + '" data-action="setTemp" data-value="hot" aria-pressed="' + (d.temp === 'hot') + '">' + kr('hot') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="opt-list">' +
          toggleBtn('tumbler', 'tumbler', '−' + won(TUMBLER_DISCOUNT)) +
          toggleBtn('shot', 'shot', '+' + won(SHOT_PRICE)) +
          toggleBtn('lessSweet', 'less_sweet', '0원') +
        '</div>' +
        '<div class="qty-row">' +
          '<span class="qlabel">' + kr('qty') + '</span>' +
          '<button type="button" class="qty-btn" data-action="qtyMinus" aria-label="Decrease quantity">−</button>' +
          '<span class="qty-num">' + d.qty + '</span>' +
          '<button type="button" class="qty-btn" data-action="qtyPlus" aria-label="Increase quantity">＋</button>' +
        '</div>' +
      '</div>' +
      '<div class="ks-foot">' +
        '<button type="button" class="btn-ghost" data-action="backToMenu">' + kr('back') + '</button>' +
        '<button type="button" class="btn-primary grow" data-action="addToCart">' + kr('add_cart') + '<span class="bp-price">' + won(unit * d.qty) + '</span></button>' +
      '</div>';
  }

  function optsInline(it, withHints) {
    var parts = [];
    parts.push(withHints ? kr(it.temp === 'ice' ? 'ice' : 'hot') : esc(KO[it.temp === 'ice' ? 'ice' : 'hot']));
    if (it.tumbler) parts.push(withHints ? kr('tumbler') : esc(KO.tumbler));
    if (it.shot) parts.push(withHints ? kr('shot') : esc(KO.shot));
    if (it.lessSweet) parts.push(withHints ? kr('less_sweet') : esc(KO.less_sweet));
    return parts.join('<span class="opt-dot">·</span>');
  }
  function optsPlain(it) {
    var parts = [it.temp === 'ice' ? 'ICE' : 'HOT'];
    if (it.tumbler) parts.push(KO.tumbler);
    if (it.shot) parts.push(KO.shot);
    if (it.lessSweet) parts.push(KO.less_sweet);
    return parts.join(' · ');
  }

  function screenReview() {
    var typeKey = state.orderType === 'dinein' ? 'dinein' : 'takeout';
    var t = totalsOf(state.cart, state.coupon);

    if (!state.cart.length) {
      return kHead(4) +
        '<div class="ks-body">' +
          '<h2 class="ks-title">' + kr('review_title') + '</h2>' +
          '<div class="empty-cart">' + kr('empty_cart') + '</div>' +
        '</div>' +
        '<div class="ks-foot">' +
          '<button type="button" class="btn-primary grow" data-action="backToMenu">' + kr('add_more') + '</button>' +
        '</div>';
    }

    var lines = state.cart.map(function (it, idx) {
      var m = MENU[it.id];
      return '<li class="cart-line">' +
        '<div class="cl-top"><span class="cl-name">' + esc(m.ko) + '</span><span class="cl-qty">× ' + it.qty + '</span><span class="cl-price">' + won(lineTotal(it)) + '</span></div>' +
        '<div class="cl-opts">' + optsInline(it, true) + '</div>' +
        '<button type="button" class="cl-remove" data-action="removeLine" data-idx="' + idx + '">' + kr('remove') + '</button>' +
        '</li>';
    }).join('');

    var sum = '<div class="sum">' +
      '<div class="sum-row"><span>' + kr('items') + '</span><span>' + won(t.itemsTotal) + '</span></div>' +
      (t.tumblerDisc ? '<div class="sum-row disc"><span class="sum-label">' + kr('discount') + '<em class="sum-note">(' + esc(KO.tumbler) + ')</em></span><span>−' + won(t.tumblerDisc) + '</span></div>' : '') +
      (state.coupon ? '<div class="sum-row disc"><span>' + esc(KO.coupon) + ' 10%</span><span>−' + won(t.couponDisc) + '</span></div>' : '') +
      '<div class="sum-row grand"><span>' + kr('total') + '</span><span>' + won(t.grand) + '</span></div>' +
      '</div>';

    var pays = '<div class="pay-grid">' +
      '<button type="button" class="pay-btn' + (state.payCard ? ' selected' : '') + '" data-action="chooseCard" aria-pressed="' + (state.payCard ? 'true' : 'false') + '">' + esc(KO.card) + '<small>' + (state.payCard ? '✓' : '') + '</small></button>' +
      '<button type="button" class="pay-btn' + (state.coupon ? ' selected' : '') + '" data-action="openCoupon" aria-pressed="' + (state.coupon ? 'true' : 'false') + '">' + esc(KO.coupon) + '<small>' + (state.coupon ? '✓' : '') + '</small></button>' +
      '<button type="button" class="pay-btn' + (state.receipt ? ' selected' : '') + '" data-action="toggleReceipt" aria-pressed="' + (state.receipt ? 'true' : 'false') + '">' + esc(KO.receipt) + '<small>' + (state.receipt ? 'ON' : 'OFF') + '</small></button>' +
      '</div>';

    return kHead(4) +
      '<div class="ks-body">' +
        '<h2 class="ks-title">' + kr('review_title') + '</h2>' +
        '<div class="ks-orderbar"><span>' + esc(KO.order_type) + '</span><span class="chip">' + esc(KO[typeKey]) + '</span></div>' +
        '<ul class="cart-list">' + lines + '</ul>' +
        sum +
        '<div class="opt-group"><div class="opt-label">' + kr('card') + '</div>' + pays + '</div>' +
      '</div>' +
      '<div class="ks-foot">' +
        '<button type="button" class="btn-ghost" data-action="backToMenu">' + kr('add_more') + '</button>' +
        '<button type="button" class="btn-primary grow" data-action="pay">' + kr('pay') + '<span class="bp-price">' + won(t.grand) + '</span></button>' +
      '</div>';
  }

  function screenDone() {
    var o = state.lastOrder;
    var typeKey = o.orderType === 'dinein' ? 'dinein' : 'takeout';

    var rc = '';
    if (o.receipt) {
      var rows = o.items.map(function (it) {
        return '<div class="rc-row"><span>' + esc(MENU[it.id].ko) + ' × ' + it.qty + '<em>' + esc(optsPlain(it)) + '</em></span><span>' + won(lineTotal(it)) + '</span></div>';
      }).join('');
      rc = '<div class="receipt">' +
        '<div class="rc-head">' + esc(KO.receipt_title) + ' · RECEIPT<span>' + esc(fmtDate(o.ts)) + '</span></div>' +
        '<div class="rc-row"><span>' + esc(KO.order_type === '' ? '' : '') + esc(KO[typeKey]) + '</span><span></span></div>' +
        rows +
        (o.tumblerDisc ? '<div class="rc-row"><span>' + esc(KO.discount) + '</span><span>−' + won(o.tumblerDisc) + '</span></div>' : '') +
        (o.coupon ? '<div class="rc-row"><span>' + esc(KO.coupon) + ' 10%</span><span>−' + won(o.couponDisc) + '</span></div>' : '') +
        '<div class="rc-total"><span>' + esc(KO.total) + '</span><b>' + won(o.grand) + '</b></div>' +
        '<div class="rc-note">' + kr('receipt_done') + '</div>' +
        '</div>';
    } else {
      rc = '<div class="receipt is-off"><div class="rc-note">' + kr('receipt_none') + '</div></div>';
    }

    return kHead(5) +
      '<div class="ks-body">' +
        '<div class="done-wrap">' +
          '<div class="done-mark" aria-hidden="true">✓</div>' +
          '<h2 class="ks-title done-title">' + kr('done_title') + '</h2>' +
          '<div class="callout">' +
            '<div class="callout-label">' + kr('call_num') + '</div>' +
            '<div class="callout-num">57</div>' +
          '</div>' +
          rc +
        '</div>' +
      '</div>';
  }

  /* ------------------------------------------------------------------ */
  /* Aside: hint card + mission card                                     */
  /* ------------------------------------------------------------------ */
  function renderHintCard() {
    var t = ui();
    var html = '<div class="card-kicker"><span>' + esc(t.hint.title) + '</span><span class="ko">힌트</span></div>';
    if (!state.hints) {
      html += '<h3 class="hc-title">' + esc(t.hint.offTitle) + '</h3>' +
        '<p class="hc-body">' + esc(t.hint.offBody) + '</p>' +
        '<button type="button" class="btn-primary ghost-inline" data-action="toggleHints">' + esc(t.hint.btnOn) + '</button>' +
        '<p class="hc-note">' + esc(t.hint.tip) + '</p>';
    } else {
      var keys = STEP_HINTS[state.step];
      var trap = STEP_TRAP[state.step][state.lang];
      html += '<h3 class="hc-title">' + esc(t.hint.onTitle) + ' · ' + esc(t.steps[state.step]) + '</h3>';
      html += '<div class="hc-terms">' + keys.map(function (k) {
        var h = HINTS[k][state.lang];
        return '<div class="hc-term"><div class="hc-ko">' + esc(KO[k]) + '</div><div class="hc-t">' + esc(h.t) + '</div><div class="hc-r">' + esc(h.r) + '</div></div>';
      }).join('') + '</div>';
      html += '<div class="hc-trap"><b>' + esc(t.hint.trap) + '</b>' + esc(trap) + '</div>';
      html += '<p class="hc-note">' + esc(t.hint.tip) + '</p>';
    }
    el.hintCard.innerHTML = html;
  }

  function renderMissionCard() {
    var t = ui();
    var doneCount = state.missions.filter(function (m) { return m.done; }).length;
    var html = '<div class="ms-head"><div>' +
      '<div class="card-kicker"><span>' + esc(t.mission.kicker) + '</span></div>' +
      '<h3 class="hc-title">' + esc(t.mission.title) + '</h3>' +
      '</div><div class="ms-count">' + doneCount + ' / 3</div></div>' +
      '<p class="hc-body">' + esc(t.mission.sub) + '</p><ol class="mission-list">';
    state.missions.forEach(function (m) {
      html += '<li class="mission' + (m.done ? ' done' : '') + '">' +
        '<span class="m-check" aria-hidden="true">✓</span>' +
        '<div class="m-body"><div class="m-ko">' + esc(m.ko) + '</div><div class="m-loc">' + esc(m[state.lang]) + '</div>' +
        (m.done ? '<div class="m-done-tag">' + esc(t.mission.done) + '</div>' : '') +
        '</div></li>';
    });
    html += '</ol>';
    if (doneCount === 3) html += '<p class="ms-all">' + esc(t.mission.allDone) + '</p>';
    el.missionCard.innerHTML = html;
  }

  /* ------------------------------------------------------------------ */
  /* After section: mission banner + learning summary + CTA              */
  /* ------------------------------------------------------------------ */
  function summaryKeys(o) {
    var keys = [];
    var add = function (k) { if (k && keys.indexOf(k) === -1) keys.push(k); };
    add(o.orderType === 'dinein' ? 'dinein' : 'takeout');
    o.items.forEach(function (it) {
      add(MENU[it.id].hint);
      add(it.temp === 'ice' ? 'ice' : 'hot');
      if (it.tumbler) add('tumbler');
      if (it.shot) add('shot');
      if (it.lessSweet) add('less_sweet');
    });
    add('items');
    add('total');
    add('card');
    if (o.coupon) add('coupon');
    add('pay');
    add('call_num');
    return keys;
  }

  function renderAfter() {
    var box = document.getElementById('after');
    if (state.step !== 4 || !state.lastOrder) {
      box.hidden = true;
      box.innerHTML = '';
      return;
    }
    box.hidden = false;
    var t = ui();
    var L = state.lang;
    var c = t.cta;
    var html = '';

    if (state.clearedThisOrder.length) {
      html += '<div class="banner"><div class="banner-badge" aria-hidden="true">★</div><div>' +
        '<div class="banner-kicker">' + esc(t.mission.badge) + '</div>' +
        '<h3>' + esc(t.mission.clear) + ' ' + esc(t.mission.clearSub) + '</h3>' +
        '</div></div>';
    }

    var keys = summaryKeys(state.lastOrder);
    html += '<section class="panel">' +
      '<div class="card-kicker"><span>' + esc(t.summary.kicker) + '</span></div>' +
      '<h3 class="panel-title">' + esc(t.summary.title) + '</h3>' +
      '<p class="panel-sub">' + esc(t.summary.sub) + '</p>' +
      '<div class="summary-list">' + keys.map(function (k) {
        var h = HINTS[k][L];
        return '<div class="srow"><div class="srow-ko">' + esc(KO[k]) + '<span class="srow-rom">' + esc(h.r) + '</span></div><div class="srow-t">' + esc(h.t) + '</div></div>';
      }).join('') + '</div>' +
      '</section>';

    html += '<section class="cta">' +
      '<div class="cta-kicker">' + esc(c.kicker) + '</div>' +
      '<h3>' + esc(c.title) + '</h3>' +
      '<p>' + esc(c.body) + '</p>' +
      '<div class="cta-grid">' + c.cards.map(function (card) {
        return '<a class="cta-link" href="' + esc(card.href) + '" target="_blank" rel="noopener">' +
          '<span class="cta-tag">' + esc(card.tag) + '</span>' +
          '<strong>' + esc(card.title) + '</strong>' +
          '<span class="desc">' + esc(card.desc) + '</span>' +
          '<span class="cta-cta">' + esc(card.cta) + '</span>' +
          '</a>';
      }).join('') + '</div>' +
      '<div class="cta-extra"><span>' + esc(c.extraLabel) + '</span><a href="' + esc(LINKS[L].extra) + '" target="_blank" rel="noopener">' + esc(c.extraText) + '</a></div>' +
      '</section>';

    html += '<div class="after-actions"><button type="button" class="btn-primary" data-action="newOrder">' + kr('new_order') + '</button></div>';

    box.innerHTML = html;
  }

  /* ------------------------------------------------------------------ */
  /* Chrome & steps                                                      */
  /* ------------------------------------------------------------------ */
  function renderChrome() {
    var t = ui();
    document.documentElement.lang = state.lang;
    document.body.classList.toggle('hints-on', state.hints);
    document.getElementById('brandSub').textContent = t.brandSub;
    document.getElementById('underKiosk').textContent = t.underKiosk;
    document.getElementById('footerNote').textContent = t.footerNote;
    document.getElementById('toolLinkText').textContent = t.toolLink;
    document.getElementById('toolSoundText').textContent = t.toolSound;
    document.getElementById('toolKiipText').textContent = t.toolKiip;
    document.getElementById('footerToolLink').textContent = t.footerTool;
    document.getElementById('footerSound').textContent = t.footerSound;
    document.getElementById('footerKiip').textContent = t.footerKiip;

    var ht = document.getElementById('hintToggle');
    ht.setAttribute('aria-pressed', state.hints ? 'true' : 'false');
    document.getElementById('hintToggleText').textContent = state.hints ? t.hintOn : t.hintOff;

    var langBtns = document.querySelectorAll('.lang-switch button');
    for (var i = 0; i < langBtns.length; i++) {
      var b = langBtns[i];
      b.classList.toggle('active', b.getAttribute('data-lang') === state.lang);
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === state.lang ? 'true' : 'false');
    }

    var stepsHtml = '';
    for (var s = 0; s < 5; s++) {
      var cls = s < state.step ? 'done' : (s === state.step ? 'active' : '');
      stepsHtml += '<li class="' + cls + '"><span class="step-dot">' + (s < state.step ? '✓' : (s + 1)) + '</span>' + (s < 4 ? '<span class="step-line"></span>' : '') + '</li>';
    }
    el.steps.innerHTML = stepsHtml;
    el.stepNow.textContent = t.stepFmt(state.step + 1) + ' · ' + t.steps[state.step];
  }

  function render() {
    renderChrome();
    renderScreen();
    renderHintCard();
    renderMissionCard();
    renderAfter();
  }

  function renderScreen() {
    var html;
    if (state.step === 0) html = screenStart();
    else if (state.step === 1) html = screenMenu();
    else if (state.step === 2) html = screenOptions();
    else if (state.step === 3) html = screenReview();
    else html = screenDone();
    el.screen.innerHTML = html;
  }

  /* ------------------------------------------------------------------ */
  /* Toast, peek, modal, processing                                      */
  /* ------------------------------------------------------------------ */
  function showToast(ko, loc) {
    el.toast.innerHTML = '<div class="toast-ko">' + esc(ko) + '</div>' + (loc ? '<div class="toast-loc">' + esc(loc) + '</div>' : '');
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.hidden = true; }, 3400);
  }

  function showPeek(key, fromPress) {
    var h = HINTS[key][state.lang];
    if (!h) return;
    el.peek.innerHTML = '<div class="peek-ko">' + esc(KO[key]) + '</div>' +
      '<div class="peek-t">' + esc(h.t) + '</div>' +
      '<div class="peek-r">' + esc(h.r) + '</div>' +
      (h.tip ? '<div class="peek-tip">' + esc(h.tip) + '</div>' : '');
    el.peek.hidden = false;
    clearTimeout(peekTimer);
    peekTimer = setTimeout(function () { el.peek.hidden = true; }, 6000);
    // Only a long-press peek swallows the click that follows the finger lift.
    if (fromPress) {
      suppressClick = true;
      setTimeout(function () { suppressClick = false; }, 450);
    }
  }

  function openCoupon() {
    var c = ui().coupon;
    document.getElementById('modalKicker').textContent = c.kicker;
    document.getElementById('modalTitle').textContent = c.title;
    document.getElementById('modalLabel').textContent = c.label;
    document.getElementById('modalCancel').textContent = c.cancel;
    document.getElementById('modalApply').textContent = c.apply;
    document.getElementById('modalErr').textContent = '';
    var inp = document.getElementById('couponInput');
    inp.value = '';
    el.modal.hidden = false;
    setTimeout(function () { inp.focus(); }, 40);
  }
  function closeModal() { el.modal.hidden = true; }

  function applyCoupon() {
    var c = ui().coupon;
    var inp = document.getElementById('couponInput');
    var errEl = document.getElementById('modalErr');
    var code = inp.value.trim().toUpperCase();
    if (!code) { errEl.textContent = c.errEmpty; return; }
    if (code !== COUPON_CODE) { errEl.textContent = c.errWrong; return; }
    state.coupon = true;
    closeModal();
    render();
    showToast(c.okToastKo, c.okToastLoc);
  }

  function showProcessing(on) {
    if (on) {
      document.getElementById('procKr').textContent = KO.pay_processing;
      document.getElementById('procLoc').textContent = ui().processing;
      el.processing.hidden = false;
    } else {
      el.processing.hidden = true;
    }
  }

  /* ------------------------------------------------------------------ */
  /* Actions                                                             */
  /* ------------------------------------------------------------------ */
  function setLang(lang) {
    if (!T[lang]) return;
    state.lang = lang;
    try { localStorage.setItem('kiosk.lang', lang); } catch (e) {}
    render();
  }

  function resetOrder(reshuffle) {
    state.step = 0;
    state.orderType = null;
    state.cart = [];
    state.draft = null;
    state.payCard = true;
    state.coupon = false;
    state.receipt = true;
    state.clearedThisOrder = [];
    state.lastOrder = null;
    if (reshuffle !== false) state.missions = newMissions();
    closeModal();
    showProcessing(false);
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function missionMatches(m, order) {
    var sp = m.spec;
    if (order.orderType !== sp.orderType) return false;
    if (order.items.length !== 1) return false;
    var it = order.items[0];
    if (it.id !== sp.item.id || it.qty !== sp.item.qty || it.temp !== sp.item.temp) return false;
    if (sp.item.shot && !it.shot) return false;
    if (sp.item.tumbler && !it.tumbler) return false;
    if (sp.item.lessSweet && !it.lessSweet) return false;
    return true;
  }

  function pay() {
    if (!state.cart.length) { showToast(ui().toast.emptyKo, ui().toast.emptyLoc); return; }
    showProcessing(true);
    setTimeout(function () {
      showProcessing(false);
      var t = totalsOf(state.cart, state.coupon);
      var order = {
        items: state.cart.map(function (x) { return { id: x.id, qty: x.qty, temp: x.temp, tumbler: x.tumbler, shot: x.shot, lessSweet: x.lessSweet }; }),
        orderType: state.orderType,
        coupon: state.coupon,
        receipt: state.receipt,
        itemsTotal: t.itemsTotal,
        tumblerDisc: t.tumblerDisc,
        couponDisc: t.couponDisc,
        grand: t.grand,
        ts: Date.now()
      };
      var cleared = [];
      state.missions.forEach(function (m) {
        if (!m.done && missionMatches(m, order)) { m.done = true; cleared.push(m.id); }
      });
      state.clearedThisOrder = cleared;
      state.lastOrder = order;
      state.step = 4;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1300);
  }

  function onAction(actEl) {
    var action = actEl.getAttribute('data-action');
    switch (action) {
      case 'orderType':
        state.orderType = actEl.getAttribute('data-value');
        state.step = 1;
        render();
        break;
      case 'changeOrderType':
        state.step = 0;
        render();
        break;
      case 'pickItem': {
        var id = actEl.getAttribute('data-id');
        if (MENU[id].soldout) {
          showToast(ui().toast.soldoutKo, ui().toast.soldoutLoc);
          showPeek('soldout', false);
          break;
        }
        state.draft = { id: id, qty: 1, temp: 'ice', tumbler: false, shot: false, lessSweet: false };
        state.step = 2;
        render();
        break;
      }
      case 'setTemp':
        if (state.draft) { state.draft.temp = actEl.getAttribute('data-value'); render(); }
        break;
      case 'toggleOpt': {
        var opt = actEl.getAttribute('data-opt');
        if (state.draft) { state.draft[opt] = !state.draft[opt]; render(); }
        break;
      }
      case 'qtyMinus':
        if (state.draft) { state.draft.qty = Math.max(1, state.draft.qty - 1); render(); }
        break;
      case 'qtyPlus':
        if (state.draft) { state.draft.qty = Math.min(9, state.draft.qty + 1); render(); }
        break;
      case 'backToMenu':
        state.draft = null;
        state.step = 1;
        render();
        break;
      case 'addToCart': {
        var d = state.draft;
        if (!d) break;
        var existing = -1;
        for (var i = 0; i < state.cart.length; i++) {
          var c = state.cart[i];
          if (c.id === d.id && c.temp === d.temp && c.tumbler === d.tumbler && c.shot === d.shot && c.lessSweet === d.lessSweet) { existing = i; break; }
        }
        if (existing >= 0) state.cart[existing].qty = Math.min(9, state.cart[existing].qty + d.qty);
        else state.cart.push({ id: d.id, qty: d.qty, temp: d.temp, tumbler: d.tumbler, shot: d.shot, lessSweet: d.lessSweet });
        state.draft = null;
        state.step = 1;
        render();
        showToast(ui().toast.addedKo, ui().toast.addedLoc);
        break;
      }
      case 'goReview':
        if (!state.cart.length) { showToast(ui().toast.emptyKo, ui().toast.emptyLoc); break; }
        state.step = 3;
        render();
        break;
      case 'removeLine': {
        var idx = parseInt(actEl.getAttribute('data-idx'), 10);
        if (!isNaN(idx)) { state.cart.splice(idx, 1); render(); }
        break;
      }
      case 'chooseCard':
        state.payCard = true;
        showToast(ui().toast.cardKo, ui().toast.cardLoc);
        render();
        break;
      case 'openCoupon':
        if (state.coupon) { showToast(KO.coupon, ui().coupon.already); break; }
        openCoupon();
        break;
      case 'closeCoupon':
        closeModal();
        break;
      case 'applyCoupon':
        applyCoupon();
        break;
      case 'toggleReceipt':
        state.receipt = !state.receipt;
        render();
        break;
      case 'pay':
        pay();
        break;
      case 'newOrder':
        resetOrder(true);
        break;
      case 'toggleHints':
        state.hints = !state.hints;
        render();
        break;
      default:
        break;
    }
  }

  /* ------------------------------------------------------------------ */
  /* Events                                                              */
  /* ------------------------------------------------------------------ */
  function bindEvents() {
    document.addEventListener('click', function (e) {
      if (suppressClick && e.target.closest && e.target.closest('#screen')) {
        e.stopPropagation();
        e.preventDefault();
        return;
      }
      var langBtn = e.target.closest('[data-lang]');
      if (langBtn) { setLang(langBtn.getAttribute('data-lang')); return; }
      var actEl = e.target.closest('[data-action]');
      if (actEl) { onAction(actEl); return; }
      if (e.target.closest('#peek')) { el.peek.hidden = true; }
    }, true);

    // Long-press peek on kiosk text
    var startPress = function (e) {
      var target = e.target.closest && e.target.closest('#screen [data-hint]');
      if (!target) return;
      clearTimeout(pressTimer);
      pressTimer = setTimeout(function () { showPeek(target.getAttribute('data-hint'), true); }, 520);
    };
    var cancelPress = function () { clearTimeout(pressTimer); };
    el.screen.addEventListener('pointerdown', startPress);
    el.screen.addEventListener('pointerup', cancelPress);
    el.screen.addEventListener('pointercancel', cancelPress);
    el.screen.addEventListener('pointerleave', cancelPress);
    el.screen.addEventListener('contextmenu', function (e) {
      if (e.target.closest && e.target.closest('[data-hint]')) e.preventDefault();
    });

    // Coupon input keys
    document.getElementById('couponInput').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); applyCoupon(); }
      else if (e.key === 'Escape') { closeModal(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !el.modal.hidden) closeModal();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Init                                                               */
  /* ------------------------------------------------------------------ */
  function pickInitialLang() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q && T[q.toLowerCase()]) return q.toLowerCase();
      var saved = localStorage.getItem('kiosk.lang');
      if (saved && T[saved]) return saved;
      var nav = (navigator.language || 'en').toLowerCase();
      if (nav.indexOf('ja') === 0) return 'ja';
      if (nav.indexOf('es') === 0) return 'es';
    } catch (e) {}
    return 'en';
  }

  function init() {
    el = {
      screen: document.getElementById('screen'),
      steps: document.getElementById('steps'),
      stepNow: document.getElementById('stepNow'),
      hintCard: document.getElementById('hintCard'),
      missionCard: document.getElementById('missionCard'),
      toast: document.getElementById('toast'),
      peek: document.getElementById('peek'),
      modal: document.getElementById('modal'),
      processing: document.getElementById('processing')
    };
    state.lang = pickInitialLang();
    state.missions = newMissions();
    bindEvents();
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
