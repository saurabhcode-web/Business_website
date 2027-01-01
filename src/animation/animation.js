import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// 1. Fade Up Animation
export const fadeUp = (element, trigger) => {
  return gsap.from(element, {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: trigger || element,
      start: "top 80%",
      once: true,
    },
  });
};

// 2. Stagger Animation
export const staggerReveal = (element, trigger) => {
  return gsap.from(element, {
    y: 70,
    opacity: 0,
    stagger: 0.15,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: {
      trigger: trigger || element,
      start: "top 80%",
      once: true,
    },
  });
};

// 3. Fade In Animation
export const fadeIn = (element, trigger) => {
  return gsap.from(element, {
    opacity: 0,
    duration: 1.2,
    ease: "power2.out",
    scrollTrigger: {
      trigger: trigger || element,
      start: "top 80%",
      once: true,
    },
  });
};

// 4. Slide From Left
export const slideLeft = (element, trigger) => {
  return gsap.from(element, {
    x: -100,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: trigger || element,
      start: "top 80%",
      once: true,
    },
  });
};

// 5. Slide From Right
export const slideRight = (element, trigger) => {
  return gsap.from(element, {
    x: 100,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: trigger || element,
      start: "top 80%",
      once: true,
    },
  });
};

// 6. Scale Reveal
export const scaleReveal = (element, trigger) => {
  return gsap.from(element, {
    scale: 0.8,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: trigger || element,
      start: "top 80%",
      once: true,
    },
  });
};

// 7. Floating Animation
export const floating = (element) => {
  return gsap.to(element, {
    y: -25,
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
};

// 8. Text Reveal
export const textReveal = (element) => {
  return gsap.from(element, {
    y: 100,
    opacity: 0,
    duration: 1,
    stagger: 0.12,
    ease: "power4.out",
  });
};

// 9. Image Reveal
export const imageReveal = (element, trigger) => {
  return gsap.from(element, {
    scale: 1.2,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: trigger || element,
      start: "top 80%",
      once: true,
    },
  });
};