// // gsap.from(".page1 .box",{
// //     scale:0,
// //     delay:1,
// //     duration:2,
// //     rotate:360,
// //     // repeat:-1,
// //     // yoyo:true,
// // })

// // gsap.from(".page2 .box",{
// //     scale:0,
// //     duration:2,
// //     rotate:360,
// //     // repeat:-1,
// //     // yoyo:true,
// //     scrollTrigger : {
// //         trigger : ".page2 .box",
// //         scroller : "body",
// //         markers : true,
// //         start : "top 60%",
// //     }
// // })

// gsap.from(".page2 h1", {
//   duration: 1,
//   opacity: 0,
//   y: -40,
//   scrollTrigger: {
//     scroller: "body",
//     trigger: ".page2 h1",
//     markers: true,
//     start: "top 50%",
//   },
// });
// gsap.from(".page2 h2", {
//   duration: 1,
//   opacity: 0,
//   y: 40,
//   scrollTrigger: {
//     scroller: "body",
//     trigger: ".page2 h2",
//     markers: true,
//     start: "top 50%",
//   },
// });

gsap.to(".page2 h1", {
  transform: "translateX(-50%)",
  scrollTrigger: {
    scroller: "body",
    trigger: ".page2",
    markers: true,
    start: "top 0%",
    end: "top -100%",
    scrub: true,
    pin: true,
  },
});
