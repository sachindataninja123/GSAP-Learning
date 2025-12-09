function animateCursor() {
    let cursor = document.querySelector(".cursor");

    document.addEventListener("mousemove" ,(e) => {
        gsap.to(cursor , {
            x:e.clientX,
            y : e.clientY,
            duration:0.3,
        })
    })
}
animateCursor();


function marqueAnimation(){
    window.addEventListener("wheel", (e) => {
  // console.log(e.deltaY);
  if (e.deltaY > 0) {
    gsap.to(".marque", {
      transform: "translateX(-200%)",
      duration: 7,
      ease: "none",
      repeat: -1,
    });

    gsap.to(".marque img", {
      rotate: 180,
    });
  } else {
    gsap.to(".marque", {
      transform: "translateX(0%)",
      duration: 7,
      ease: "none",
      repeat: -1,
    });
    gsap.to(".marque img", {
      rotate: 0,
    });
  }
});

}

marqueAnimation();