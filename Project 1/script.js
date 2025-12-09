let cursor = document.querySelector(".cursor");
let image = document.querySelector(".image");

document.addEventListener("mousemove", (e) => {
  // // console.log(e.clientX ,  e.clientY);
  // cursor.style.left = e.clientX + "px";
  // cursor.style.top = e.clientY + "px";

  gsap.to(cursor, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.8,
    ease: "back.out",
  });
});

image.addEventListener("mouseenter", () => {
    cursor.innerHTML = "View more";
  gsap.to(cursor, {
    scale: 4,
  });
});

image.addEventListener("mouseleave", () => {
       cursor.innerHTML = "";
  gsap.to(cursor, {
    scale: 1,
  });
});
