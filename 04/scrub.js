gsap.registerPlugin(ScrollTrigger);

gsap.to('.progress-bar', {
  width: '100%',
  ease: 'none',
  scrollTrigger: {
    trigger: '.content-section',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 1, // trueでもOK
    markers: true, //開発用のマーカー表示
  },
});