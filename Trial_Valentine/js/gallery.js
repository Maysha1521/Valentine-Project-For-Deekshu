new Swiper(".mySwiper", {
  effect: "coverflow",
  centeredSlides: true,
  slidesPerView: "auto",
  loop: true,
  autoplay: {
    delay: 3500,
    disableOnInteraction: false
  },
  mousewheel: true,
  simulateTouch: true,
  coverflowEffect: {
    depth: 120,
    modifier: 1.2,
    slideShadows: false
  }
});
