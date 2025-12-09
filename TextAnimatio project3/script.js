function breakText() {
  var h1 = document.querySelector("h1");

  var h1Text = h1.textContent;

  var splittedText = h1Text.split("");
  var halfText = Math.floor(splittedText.length / 2);
  console.log(halfText);

  var clutter = "";

  splittedText.forEach((e, idx) => {
    if (idx < halfText) {
      clutter += `<span class="a">${e}</span>`;
    } else {
      clutter += `<span class="b">${e}</span>`;
    }
  });
  console.log(clutter);

  h1.innerHTML = clutter;
}
breakText();

// gsap.from("h1 span", {
//   y: 50,
//   duration: 0.5,
//   opacity: 0,
//   delay: 0.5,
//   stagger: 0.14,
// });


gsap.from("h1 .a" , {
    y:80,
    opacity:0,
    delay:0.5,
    stagger :0.3,
    duration:0.6,
})
gsap.from("h1 .b" , {
    y:-80,
    opacity:0,
    delay:0.5,
    stagger :-0.3,
    duration:0.6,
})