function page1Animation() {
  var tl = gsap.timeline();

  tl.from(".nav-left", {
    y: -30,
    opacity: 0,
    delay: 1,
    duration: 0.3,
  });
  tl.from(".nav-right h3,.btn", {
    y: -30,
    opacity: 0,
    duration: 0.3,
    stagger: 0.15,
  });

  tl.from(".hero-content h1", {
    x: -200,
    opacity: 0,
    duration: 0.3,
  });
  tl.from(".hero-content p", {
    x: -100,
    opacity: 0,
    duration: 0.3,
  });

  tl.from(".hero-content button", {
    x: -100,
    opacity: 0,
    duration: 0.3,
  });

  tl.from(
    ".hero-image",
    {
      x: 100,
      opacity: 0,
      duration: 0.3,
    },
    "-=1"
  );

  tl.from(".hero-section_bottom img", {
    y: 30,
    opacity: 0,
    duration: 0.3,
    stagger: 0.1,
  });
}

function page2_3Animation() {
  var tl2 = gsap.timeline({
    scrollTrigger: {
      scroller: "body",
      trigger: ".page2_top",
      start: "top 50%",
      end: "top -60%",
      scrub: 2,
    },
  });
  tl2.from(".page2_top", {
    y: 30,
    opacity: 0,
    duration: 0.3,
  });
  tl2.from(
    ".page2-cards .left",
    {
      x: -300,
      opacity: 0,
      duration: 1,
    },
    "anim"
  );
  tl2.from(
    ".page2-cards .right",
    {
      x: 300,
      opacity: 0,
      duration: 1,
    },
    "anim"
  );

  tl2.from(".page3 .page3-in", {
    y: 40,
    opacity: 0,
    duration: 1,
  });
  tl2.from(".page4-top", {
    y: 30,
    opacity: 0,
    duration: 2,
  });
  tl2.from(".footer", {
    y: 30,
    opacity: 0,
    duration: 2,
  });
}

page1Animation();
page2_3Animation();
