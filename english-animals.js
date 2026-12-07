/* ================================
   動物の配置設定

   name : 動物の英語名
   x    : 横位置（%）
   y    : 足元の縦位置（%）
   w    : 画像の幅（%）
================================ */

const animals = [

  // 牧場エリア

  ['Cat',       7, 72, 6],
  ['Duck',     16, 65, 5],
  ['Horse',    12, 43, 8],
  ['Rabbit',   20, 90, 8],
  ['Sheep',     4, 92, 7],


  // 森エリア

  ['Bear',     26, 68, 8],
  ['Fox',      34, 91, 7],
  ['Koala',    31, 44, 6],
  ['Monkey',   35, 20, 5],


  // 動物園エリア

  ['Lion',     58, 42, 7],
  ['Tiger',    53, 84, 7],
  ['Elephant', 65, 75, 10],
  ['Giraffe',  73, 50, 7],
  ['Deer',  46, 50, 7],
  ['Zebra',    42, 65, 8],
  ['Pig',   54, 65, 7],
  ['Iguana',   42, 96, 6],



  // 海エリア

  ['Penguin',  84, 96, 5],
  ['Whale',    94, 72, 11],
  ['Turtle',   78, 75, 8],
  ['Jellyfish',   90, 55, 5]

];


/* ================================
   HTMLの要素を取得
================================ */

const scene = document.getElementById('scene');
const scroll = document.getElementById('scroll');
const word = document.getElementById('word');

let soundOn = true;



/* ================================
   英語の読み上げ
================================ */

function speak(name) {

  if (!soundOn || !('speechSynthesis' in window)) {
    return;
  }

  // 前の音声を停止
  speechSynthesis.cancel();

  // 読み上げる単語を設定
  const speech = new SpeechSynthesisUtterance(name);

  speech.lang = 'en-US';

  speech.rate = 0.7;   // 話すスピード
  speech.pitch = 1.5;   // 声の高さ
  speech.volume = 1.0;  // 音量


  // 利用できる音声を取得
  const voices = speechSynthesis.getVoices();


  // 女性の英語音声を優先して選択
  const voice = voices.find(v =>
    v.lang === 'en-US' &&
    /Samantha|Google US English|Jenny|Aria|Zira/i.test(v.name)
  ) || voices.find(v =>
    v.lang === 'en-US'
  );


  if (voice) {
    speech.voice = voice;
  }


  // 音声を再生
  speechSynthesis.speak(speech);

}


/* ================================
   動物を画面に配置
================================ */

animals.forEach(([name, x, y, w]) => {

  // 動物のボタンを作成

  const button = document.createElement('button');

  button.className = 'animal';


  // 左右に揺れる動物を指定

  if ([
    'Duck',
    'Penguin',
    'Koala',
    'Monkey',
    'Whale',
    'Iguana',
    'Alligator'
  ].includes(name)) {

    button.classList.add('sway');

  }


  // 動物の位置・大きさを設定

  button.style.setProperty('--x', x + '%');
  button.style.setProperty('--y', y + '%');
  button.style.setProperty('--w', w + '%');

  button.setAttribute('aria-label', name);


  // 動物の画像を作成

  const img = new Image();

  img.alt = name;
  img.draggable = false;


  // 画像が存在しない場合は非表示

  img.onerror = () => {

    button.hidden = true;

    console.warn('画像がありません:', img.src);

  };


  // 画像の保存場所

  img.src =
    'images/english/animals/' +
    name.toLowerCase() +
    '.png';


  // 画面に動物を追加

  button.append(img);
  scene.append(button);


  /* ================================
     動物をタッチしたとき
  ================================ */

  button.addEventListener('click', () => {

    // 英単語を表示

    word.textContent = name;


    // アニメーションをリセット

    button.classList.remove('play');

    void img.offsetWidth;


    // アニメーションを実行

    button.classList.add('play');


    // 英語の音声を再生

    speak(name);

  });


  // アニメーション終了後にリセット

  img.addEventListener('animationend', () => {

    button.classList.remove('play');

  });

});


/* ================================
   音声ON・OFFボタン
================================ */

document.getElementById('sound')
  .addEventListener('click', e => {

    soundOn = !soundOn;

    e.currentTarget.textContent =
      soundOn ? '🔊' : '🔇';

    e.currentTarget.setAttribute(
      'aria-pressed',
      String(soundOn)
    );


    // 音声OFFにしたら再生を停止

    if (!soundOn && 'speechSynthesis' in window) {

      speechSynthesis.cancel();

    }

  });


/* ================================
   左へ移動するボタン
================================ */

document.getElementById('prev').onclick = () => {

  scroll.scrollBy({

    left: -scroll.clientWidth * 0.75,

    behavior: 'smooth'

  });

};


/* ================================
   右へ移動するボタン
================================ */

document.getElementById('next').onclick = () => {

  scroll.scrollBy({

    left: scroll.clientWidth * 0.75,

    behavior: 'smooth'

  });

};


/* ================================
   画面を離れたときに音声を停止
================================ */

window.addEventListener('pagehide', () => {

  if ('speechSynthesis' in window) {

    speechSynthesis.cancel();

  }

});