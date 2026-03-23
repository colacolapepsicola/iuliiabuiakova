"use strict";

(function initMainCardSlider() {
  const card = document.querySelector(".card-main");
  if (!card) return;

  const video = card.querySelector(".card-main-video");
  const image = card.querySelector(".card-main-slide-image");
  if (!video || !image) return;

  const controls = card.querySelectorAll("[data-video-control]");

  const slides = [
    { type: "video", src: "./assets/media/bis.mp4" },
    { type: "image", src: "./assets/media/slides/2.png" }, // slide 2
    { type: "image", src: "./assets/media/slides/3.png" }, // slide 3
    { type: "image", src: "./assets/media/slides/4.png" }, // slide 4
    { type: "image", src: "./assets/media/slides/5.png" }, // slide 5
    { type: "image", src: "./assets/media/slides/6.png" }, // slide 6
    { type: "image", src: "./assets/media/slides/7.png" }, // slide 7
    { type: "image", src: "./assets/media/slides/8.png" }, // slide 8
    { type: "image", src: "./assets/media/slides/9.png" }, // slide 9
    { type: "image", src: "./assets/media/slides/10.png" }, // slide 10
    { type: "image", src: "./assets/media/slides/11.png" }, // slide 11
  ];

  let index = 0;

  function normalize(nextIndex) {
    return (nextIndex + slides.length) % slides.length;
  }

  function render(nextIndex) {
    index = normalize(nextIndex);
    const slide = slides[index];

    if (slide.type === "video") {
      image.style.display = "none";
      image.removeAttribute("src");
      video.style.display = "block";
      video.currentTime = 0;
      video.play().catch(() => {});
      return;
    }

    video.pause();
    video.style.display = "none";
    image.style.display = "block";
    image.src = slide.src;
  }

  function move(direction) {
    render(index + (direction === "prev" ? -1 : 1));
  }

  controls.forEach((control) => {
    control.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      move(control.dataset.videoControl);
    });
  });

  window.portfolioSliderMove = move;
  render(0);
})();
