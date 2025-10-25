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

const scrollContainer = document.querySelectorAll(".image-slider");
scrollContainer.forEach((item) => {
  item.addEventListener('wheel', (event) => {
    event.preventDefault();
    item.scrollLeft += event.deltaY;
  });
});