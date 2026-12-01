gsap.registerPlugin(ScrollTrigger);

const cards = document.querySelectorAll('.reveal-card');

// cards.forEach(function(card, index){
//   gsap.from(card, {
//     opacity: 0,
//     y: 60,
//     duration: 0.8,
//     delay: index * 0.15,
//     // スクロールトリガーの設定
//     scrollTrigger: {
//       trigger: card,
//       start: 'top 80%',
//       toggleActions: 'restart none none reverse',
//     }
//   });
// });

gsap.from('.reveal-card', {
  opacity: 0,
  y: 60,
  duration: 0.8,
  // delay: index * 0.15,
  stagger: 0.15,
  // スクロールトリガーの設定
  scrollTrigger: {
    trigger: '.card-container',
    start: 'top 80%',
    toggleActions: 'restart none none reverse',
  } 
});