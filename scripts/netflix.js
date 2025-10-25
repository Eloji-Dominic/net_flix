// Creating progress bar
const progressBar = document.querySelector(".width");
let width = 0;

const intervalId = setInterval(() => {
  if(width >= 100){
    clearInterval(intervalId);
  } else{
    width += 1;
    progressBar.style.width = width + "%";
  }
}, 30);

// Preloader addition
const preloader = document.querySelector(".preloader");
window.addEventListener("load", () => {
  setTimeout(() => {
    preloader.classList.add("loaded");
    document.body.classList.add("loaded");
  }, 4000);
});


// let currentImage = 0;

// const slider = document.querySelector(".slider");
// let intervalId = "";
// Images.forEach((image) => {
//   image.style.width = `${document.querySelector(".header-slider").offsetWidth}px`;
// });

// const prevSlide = () => {
//   currentImage--;
//   if(currentImage < 0){
//     currentImage = Images.length - 1;
//     slider.style.transition = "none";
//     slider.style.transform = `translateX(-${currentImage * document.querySelector(".header-slider").offsetWidth}px)`;
//     setTimeout(() => {
//       slider.style.transition = "transform 0.5s ease-in-out";
//     }, 100);
//   }else{
//     slider.style.transform = `translateX(-${currentImage * document.querySelector(".header-slider").offsetWidth}px)`;
//   }
// }

// function nextSlide(){
//   currentImage++;
//   if (currentImage >= Images.length){
//     currentImage = 0;
//     slider.style.transition = "none";
//     slider.style.transform = `translateX(0px)`;
//     setTimeout(() => {
//       slider.style.transition = "transform 0.5s ease-in-out";
//     }, 100);
//   }else{
//     slider.style.transform = `translateX(-${currentImage * document.querySelector(".header-slider").offsetWidth}px)`;
//   }
// }

// function resetInterval(){
//   clearInterval(intervalId);
//   intervalId = setInterval(nextSlide, 3000);
// }

// prevBtn.addEventListener("click", () => {
//   prevSlide();
//   resetInterval();
// });
// nextBtn.addEventListener("click", () => {
//   nextSlide();
//   resetInterval();
// });

// intervalId = setInterval(nextSlide, 3000);