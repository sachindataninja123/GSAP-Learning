// Basic Gsap

// gsap.to(".box", {
//   x: 1000,
//   duration: 2,
//   delay: 1,
//   backgroundColor: "pink",
//   borderRadius: "50%",
// });

// gsap.from(".box2", {
//   x: 1000,
//   duration: 2, // take time to animate things
//   delay: 1, // take time to when start animation
//   rotate :360,
// });

// gsap.from("h1", {
//   opacity: 0,
//   color: "red",
//   y: 40,
//   duration: 1,
//   delay: 1,
//   stagger: 0.4, // one by one things to animate
// });

// gsap.to(".box3", {
//   borderRadius: "50%",
//   x: 1000, // x-axix
//   y: 30, // y-axis
//   duration: 2,
//   delay: 1,
//   repeat: -1, // -1 for infinite and 1,2... are like a terms to animate
//   yoyo: true, // for go and come linear
// });

//Time line gsap

// gsap.to(".box1", {
//     x:1200,
//     borderRadius: "50%",
//     delay:1,
//     duration:2,
// })
// gsap.to(".box2", {
//     x:1200,
//     borderRadius: "50%",
//     delay:3,
//     duration:2,
// })
// gsap.to(".box3", {
//     x:1200,
//     borderRadius: "50%",
//     delay:5,
//     duration:2,
// })

// by timeline function

// var tl = gsap.timeline();
// tl.to(".box1", {
//     x:1200,
//     borderRadius: "50%",
//     duration:2,
// })
// tl.to(".box2", {
//     x:1200,
//     borderRadius: "50%",
//     duration:2,
// })
// tl.to(".box3", {
//     x:1200,
//     borderRadius: "50%",
//     duration:2,
// })

// animate navbar

var tl = gsap.timeline();

tl.from("#logo", {
  y: -30,
  duration: 1,
});

tl.from(".one h2", {
  opacity: 0,
  y: -30,
  stagger: 0.3,
  duration: 0.7,
});
