import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  const section = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 1.9 });

      tl.from(".hero-tag", {
        y: 30,
        opacity: 0,
        duration: 0.8,
      })
        .from(
          ".hero-title span",
          {
            y: 100,
            opacity: 0,
            stagger: 0.15,
            duration: 1,
            ease: "power4.out",
          },
          "-=0.4"
        )
        .from(
          ".hero-description, .hero-buttons",
          {
            y: 30,
            opacity: 0,
            stagger: 0.2,
            duration: 0.8,
          },
          "-=0.4"
        )
        .from(".hero-visual", {
          scale: 0.8,
          opacity: 0,
          duration: 1,
        }, "-=0.6");

      gsap.to(".hero-orb", {
        y: -35,
        x: 20,
        repeat: -1,
        yoyo: true,
        duration: 3,
        ease: "sine.inOut",
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={section}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-28"
    >
      <div className="hero-orb absolute top-32 right-[-100px] w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />

      <div className="container grid lg:grid-cols-2 gap-12 items-center py-20">
        <div>
          <div className="hero-tag section-label mb-8">
            <span className="inline-block w-8 h-px bg-blue-500 mr-3 align-middle" />
            Independent Digital Studio
          </div>

          <h1 className="hero-title text-5xl sm:text-6xl lg:text-8xl font-black leading-[1.05] tracking-tighter overflow-hidden">
            <span className="block">We Build</span>
            <span className="block gradient-text">Digital</span>
            <span className="block">Experiences.</span>
          </h1>

          <p className="hero-description text-gray-400 text-lg leading-8 max-w-lg mt-8">
            We create beautiful, functional and high-performing
            digital experiences that help businesses grow.
          </p>

          <div className="hero-buttons flex flex-wrap gap-4 mt-9">
            <a
              href="#work"
              className="px-7 py-4 rounded-full bg-blue-600 hover:bg-blue-500 transition flex items-center gap-3 font-semibold"
            >
              Explore Our Work <ArrowUpRight size={19} />
            </a>

            <a
              href="#contact"
              className="px-7 py-4 rounded-full border border-white/20 hover:border-blue-500 transition"
            >
              Start a Project
            </a>
          </div>
        </div>

        <div className="hero-visual relative">
          <div className="absolute inset-0 bg-blue-600/20 blur-[100px] rounded-full" />

          <div className="relative border border-white/10 bg-[#111827] rounded-3xl p-5 md:p-8 glow">
            <div className="flex gap-2 mb-8">
              <span className="w-3 h-3 bg-red-400 rounded-full" />
              <span className="w-3 h-3 bg-yellow-400 rounded-full" />
              <span className="w-3 h-3 bg-green-400 rounded-full" />
            </div>

            <div className="text-blue-400 text-sm mb-5">
              DIGITAL / CREATIVE / INNOVATION
            </div>

            <div className="text-4xl md:text-6xl font-black leading-tight">
              Ideas into
              <span className="block gradient-text">Reality.</span>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-10">
              <div className="bg-white/5 p-5 rounded-xl">
                <p className="text-3xl font-bold">01</p>
                <p className="text-xs text-gray-400 mt-2">Design</p>
              </div>
              <div className="bg-blue-600 p-5 rounded-xl">
                <p className="text-3xl font-bold">02</p>
                <p className="text-xs text-blue-100 mt-2">Development</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500"
        aria-label="Scroll to about section"
      >
        <ArrowDown className="animate-bounce" />
      </a>
    </section>
  );
}