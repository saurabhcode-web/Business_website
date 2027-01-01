import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  ["01", "Discovery", "Understanding your business and requirements."],
  ["02", "Strategy", "Planning the structure and user experience."],
  ["03", "Design", "Creating a modern and meaningful interface."],
  ["04", "Development", "Turning designs into working websites."],
];

export default function Process() {
  const section = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".process-step", {
        x: -50,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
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
    <section
      ref={section}
      className="section-padding bg-[#0d111d]"
    >
      <div className="container">
        <p className="section-label">04 / Our Approach</p>

        <h2 className="text-4xl md:text-6xl font-black mt-6 mb-16">
          How We <span className="gradient-text">Work.</span>
        </h2>

        <div className="grid sm:grid-cols-2 gap-8">
          {steps.map(([number, title, description]) => (
            <div
              key={number}
              className="process-step border-t border-white/15 pt-7"
            >
              <span className="text-blue-400 text-sm">{number}</span>
              <h3 className="text-3xl font-bold mt-5">{title}</h3>
              <p className="text-gray-400 mt-4 leading-7 max-w-sm">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}