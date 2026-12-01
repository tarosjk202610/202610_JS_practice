new Swiper('.mySwiper1', {
  loop: true,
  speed: 600,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});

// スライドショー２
const swiper2 = new Swiper('.mySwiper2', {
  spaceBetween: 20, // スライド同士の間隔
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  breakpoints: {
    320: {
      slidesPerView: 1.2,
    },
    768: {
      slidesPerView: 3,
    },
  },
});

const btnNext = document.querySelector('#btn-next');

btnNext.addEventListener('click', function () {
  swiper2.slideNext();
});


const swiper3 = new Swiper('.mySwiper3', {
  loop: true,
  effect: 'fade',
  fadeEffect: {
    crossFade: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  on: {
    init: function () {
      console.log('init event');
    },
    slideChangeTransitionStart: function () {
      console.log('スライドが切り替わるよ！');

      // 現在表示中のスライドを取得
      console.log(swiper3);
      console.log(this); // インスタンス
      console.log(this.activeIndex);

      const activeSlide = this.slides[this.activeIndex];

      // document.querySelector()
      const title = activeSlide.querySelector('.slide-title');
      const desc = activeSlide.querySelector('.slide-desc');
      console.log(title, desc);

      const tl = gsap.timeline();

      tl.from(title, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power2.out',
      })
        .from(desc, {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: 'power2.out',
        }, '-=0.2');
    },
  },
});