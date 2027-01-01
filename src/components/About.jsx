import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const section = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 70,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section.current,
          start: "top 75%",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={section} className="section-padding">
      <div className="container grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="section-label about-reveal">01 / About Us</p>

          <h2 className="about-reveal text-4xl md:text-6xl font-black tracking-tight leading-tight mt-7">
            We turn ideas into
            <span className="gradient-text"> digital reality.</span>
          </h2>
        </div>

        <div>
          <p className="about-reveal text-gray-400 text-lg leading-8">
            NOVA is a creative digital studio focused on building
            modern websites and meaningful digital experiences.
            We combine thoughtful design, clean code and creative
            thinking to help businesses establish their digital presence.
          </p>

          <div className="about-reveal grid grid-cols-2 gap-6 mt-12">
            <div className="border-l-2 border-blue-500 pl-5">
              <h3 className="text-3xl font-bold">Design</h3>
              <p className="text-gray-500 text-sm mt-2">
                Thoughtful experiences
              </p>
            </div>

            <div className="border-l-2 border-blue-500 pl-5">
              <h3 className="text-3xl font-bold">Code</h3>
              <p className="text-gray-500 text-sm mt-2">
                Reliable development
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}