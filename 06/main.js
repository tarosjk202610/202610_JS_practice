// GSAP scrollTriggerプラグイン導入
gsap.registerPlugin(ScrollTrigger);

// ローディングサンプル
window.addEventListener('load', function () {
  console.log('ローディングが終わりました');
});

// ================================
// 1. ヒーローセクション＋ヘッダー (GSAP Timelineを利用)

const heroTl = gsap.timeline({
  // デフォルト設定（全ての要素に共通）
  defaults: {
    ease: 'power3.out',
  },
});

heroTl
  // ヘッダー
  .from('.js-header', {
    opacity: 0,
    y: -60, //translateY()相当
    duration: 0.8,
  })
  // ヒーロー（メインビジュアル）
  .from('.js-hero-bg-img', {
    scale: 1.15,
    opacity: 0,
    duration: 1.4,
  }, '-=0.6')
  // キャッチコピー
  .from('.js-hero-title', {
    y: 40,
    opacity: 0,
    duration: 1,
  }, '-=0.8')
  // サブコピー
  .from('.js-hero-sub', {
    y: 30,
    opacity: 0,
    duration: 0.8,
  }, '-=0.6')
  // ボタンエリア
  .from('.js-hero-btn-wrap', {
    scale: 0.8,
    opacity: 0,
    duration: 0.6,
  }, '-=0.4');


// ================================
// 2. 特長セクションのカードアニメーション (ScrollTrigger, forEach, querySelectorAll)

const featureCards = document.querySelectorAll('.js-feature-card');

featureCards.forEach(function (card, index) {
  gsap.from(card, {
    opacity: 0,
    y: 50,
    duration: 0.8,
    delay: index * 0.15, //出現タイミングをずらす
    scrollTrigger: {
      trigger: card,
      start: 'top 85%', // cardの上端が画面の上から85%の位置に来たら
      toggleActions: 'restart none none reverse',
    },
  });
});

// ================================
// 3. カラーシミュレーター(DOM操作、オブジェクト、GSAP)
const colorData = {
  black: {
    name: 'ミッドナイトブラック',
    price: '￥29,800（税込）',
    imgSrc: 'img/aurora_one_black.webp',
    alt: 'ミッドナイトブラックモデル',
  },
  silver: {
    name: 'スターライトシルバー',
    price: '￥29,800（税込）',
    imgSrc: 'img/aurora_one_silver.webp',
    alt: 'スターライトシルバーモデル',
  },
  navy: {
    name: 'ディープネイビー',
    price: '￥31,800（税込, 限定モデル）',
    imgSrc: 'img/aurora_one_navy.webp',
    alt: 'ディープネイビーモデル',
  },
};


const colorBtns = document.querySelectorAll('.js-color-btn'); //ボタン全て
const previewImg = document.querySelector('.js-preview-img'); // 画像
const nameEl = document.querySelector('.js-color-name'); //商品名
const priceEl = document.querySelector('.js-color-price'); //価格

colorBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    // アクティブボタンを押した場合は切り替えない
    if(this.classList.contains('is-active')) return;

    // アクティブボタンの切り替え
    colorBtns.forEach(function (b) {
      b.classList.remove('is-active');
    });
    this.classList.add('is-active');

    // data属性の取得
    const colorKey = btn.dataset.color;
    console.log(colorKey);

    // カラーオブジェクトからデータを取得
    console.log(colorData[colorKey]);
    console.log(colorData[colorKey].name);
    const data = colorData[colorKey];



    // アニメーション
    gsap.to(previewImg, {
      opacity: 0,
      scale: 0.85,
      duration: 0.4,
      onComplete: function () {
        console.log('アニメーションが終わりました');
        nameEl.textContent = data.name;
        priceEl.textContent = data.price;
        previewImg.setAttribute('src', data.imgSrc);
        // previewImg.src = data.imgSrc;
        previewImg.setAttribute('alt', data.alt);

        // 元に戻す
        gsap.to(previewImg, {
          opacity: 1,
          scale: 1,
          duration: 0.4,
        });

      },
    });
  });
});


// ================================
// 4. ギャラリー (Swiper, GSAP)
new Swiper('.js-gallery-swiper', {
  // ループ, スピード800ミリ秒, 自動再生(4.5秒間隔, 手動操作後に自動スライドを止めない), ページネーション, 前後のボタン
  loop: true,
  speed: 800,
  autoplay: {
    delay: 4500,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    prevEl: '.swiper-button-prev',
    nextEl: '.swiper-button-next',
  },

  // イベント処理
  on: {
    // スライド切り替え前の処理
    slideChangeTransitionStart: function(){
      // 背景画像のアニメーション
      console.log(this);
      console.log(this.slides[this.activeIndex]);
      // アクティブスライドの取得
      const activeSlide = this.slides[this.activeIndex];
      const img = activeSlide.querySelector('.js-slide-img'); //画像
      const title = activeSlide.querySelector('.js-slide-title');
      const desc = activeSlide.querySelector('.js-slide-desc');

      // アニメーション
      gsap.from(img, {
        scale: 1.4,
        duration: 1.1,
        ease: 'power2.out',
      });

      // タイトルと説明文を隠しておく
      gsap.set([title, desc], {
        opacity: 0,
        y: 35,
      });
    },
    // スライド切り替え後の処理
    slideChangeTransitionEnd: function(){
      // テキスト（タイトル、説明文）のアニメーション
      // アクティブスライドの取得
      const activeSlide = this.slides[this.activeIndex];
      const title = activeSlide.querySelector('.js-slide-title');
      const desc = activeSlide.querySelector('.js-slide-desc');

      const tl = gsap.timeline();

      tl
        .to(title, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
        })
        .to(desc, {
          opacity: 1,
          y: 0,
          duration: 0.8, 
          ease: 'power2.out',
        }, '-=0.2');
    },
  },
});
