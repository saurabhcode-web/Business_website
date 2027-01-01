import { useEffect, useState } from "react";
import gsap from "gsap";

export default function Preloader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => setShow(false),
    });

    tl.fromTo(
      ".loader-number",
      { innerText: 0 },
      {
        innerText: 100,
        duration: 1.5,
        snap: { innerText: 1 },
        ease: "power2.out",
      }
    ).to(".loader-screen", {
      yPercent: -100,
      duration: 0.9,
      ease: "power4.inOut",
    });

    return () => tl.kill();
  }, []);

  if (!show) return null;

  return (
    <div className="loader-screen fixed inset-0 z-[1000] bg-blue-600 flex flex-col items-center justify-center">
      <h1 className="text-5xl md:text-7xl font-black tracking-tighter">
        NOVA<span className="text-blue-200">.</span>
      </h1>

      <div className="mt-8 text-sm tracking-[5px]">
        LOADING <span className="loader-number">0</span>%
      </div>
    </div>
  );
}