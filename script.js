var TrandingSlider = new Swiper('.tranding-slider', {
  effect: 'coverflow',
  grabCursor: true,
  centeredSlides: true,
  loop: true,
  slidesPerView: 'auto',       // uses .swiper-slide width from CSS
  coverflowEffect: {
    rotate: 0, stretch: 0, depth: 100, modifier: 2.5,
    slideShadows: false
  },
  pagination: { el: '.swiper-pagination', clickable: true },
  navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' }

});
