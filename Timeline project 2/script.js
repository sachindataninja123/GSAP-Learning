let menuBtn = document.querySelector("nav i");
let crossBtn = document.querySelector(".full i");

var tl = gsap.timeline();

tl.to(".full", {
  right: 0,
  duration: 0.3,
});

tl.from(".full h3", {
  x: 70,
  duration: 0.3,
  opacity: 0,
  stagger: 0.2,
});
tl.from(".full i", {
  opacity: 0,
});

tl.pause();

menuBtn.addEventListener("click", () => {
  // console.log("hello");
  tl.play();
});
crossBtn.addEventListener("click", () => {
  // console.log("hello");
  tl.reverse();
});
