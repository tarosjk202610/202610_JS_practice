gsap.registerPlugin(ScrollTrigger);

const cards = document.querySelectorAll('.reveal-card');

cards.forEach(function(card, index){
  gsap.from(card, {});
});