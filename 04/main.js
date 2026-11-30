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
const tl = gsap.timeline();