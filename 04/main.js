console.log(gsap);

gsap.to('.box-black', {
  x: 150,
  duration: 1.5,
  ease: 'power2.out',
});

gsap.from('.box-blue', {
  opacity: 0,
  y: 50,
  duration: 1.5,
  delay: 0.5,
});

// タイムラインを利用するときはタイムラインオブジェクトを作成する
const tl = gsap.timeline({
  // 共通設定
  default: {
    duration: 0.8,
    ease: 'power2.out',
  }
});

tl.from('.box-pink', {
  scale: 0,
  opacity: 0,
})
.from('.box-green', {
  y: -50,
  opacity: 0,
},'-=0.3')
.from('.box-pink', {
  rotation: 360,
  borderRadius: '50%',
});