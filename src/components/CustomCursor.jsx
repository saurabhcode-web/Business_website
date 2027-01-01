import { useEffect } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const cursor = document.querySelector(".custom-cursor");
    if (!cursor) return;

    const move = (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.25,
        ease: "power3.out",
      });
    };

    const enter = () => {
      cursor.classList.add("cursor-active");
    };

    const leave = () => {
      cursor.classList.remove("cursor-active");
    };

    window.addEventListener("mousemove", move);

    const targets = document.querySelectorAll(
      "a, button, [data-cursor]"
    );

    targets.forEach((item) => {
      item.addEventListener("mouseenter", enter);
      item.addEventListener("mouseleave", leave);
    });

    return () => {
      window.removeEventListener("mousemove", move);

      targets.forEach((item) => {
        item.removeEventListener("mouseenter", enter);
        item.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  return (
    <div className="custom-cursor hidden md:flex">
      <span>VIEW</span>
    </div>
  );
}