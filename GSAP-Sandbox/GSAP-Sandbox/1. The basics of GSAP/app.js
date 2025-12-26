const img1 = document.querySelector('.img1');

// const index = 1;

// ***SECTION 4***
//GSAP can be used to change regular CSS changes such as transform/translate, background color, rotation, ect. You can select specific classes or id's or html elements or input a variable.
// Default animation timelines are .5s but you can change that with the "duration" element.
// gsap.to(`.img${index}`, {x:100, y: 100, backgroundColor: "#fff", rotation: "45deg", duration: 2})

//To fade in an element, you need to go to your CSS and make that element hidden, then using GSAP autoAlpha, it knows to take it from hidden to autoAlpha 0 which is base visability. If you inspect, you can see visability is set to inherit and opacity 1. Doing it this way makes the animation smooth. 
// gsap.from(img1, {autoAlpha: 0, duration: 2})

// ***SECTION 5***
//function that makes cat appear with fade in of 2 sections when user clicks button.
//However this breaks if user clicks rapidly, it breaks because instead of resetting from opacity 0, it updates it depending on where it is in the animation. Can be fixed using GSAP from to method below.
// document.querySelector('.btn')
// addEventListener('click', () => {
//     gsap.from(img1, {autoAlpha: 0, duration: 2});
// });

// more testing and experiementing
// gsap.from(img1, {autoAlpha: 0, rotation: 45, scale: 0.5, x: 100, y:-100, duration: 600});

// ***SECTION 6***
//FromTo also selects 1 element and has a from animation and to animation, so 2 arguments. Note that duration goes into the second argument or the To.
//Now even though this is being clicked rapidly, it does not break. 
// document.querySelector('.btn')
// addEventListener('click', () => {
//     gsap.fromTo(img1, {autoAlpha: 0}, {autoAlpha:1, duration: 2});
// });

// ***SECTION 7***
//You can see a list of gsap easing styles in the documentation
// gsap.from(img1, {autoAlpha: 0, y: -100, rotation: 90, ease: "power4.inout", duration: 1});
// gsap.from(img1, {autoAlpha: 0, y: -100, rotation: 90, ease: "back.out(4)", duration: 1});
gsap.from(img1, {autoAlpha: 0, y: -100, rotation: 90, ease: "bounce.out", duration: 2});


