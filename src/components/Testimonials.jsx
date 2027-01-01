import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    name: "Alex Morgan",
    role: "Business Owner",
    review:
      "A thoughtful digital experience with a clean design and smooth user journey.",
  },
  {
    name: "Sarah Williams",
    role: "Startup Founder",
    review:
      "The entire website experience feels modern, intuitive and professional.",
  },
];

export default function Testimonials() {
  const section = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonial-card", {
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 0.9,
        scrollTrigger: {
          trigger: section.current,
          start: "top 80%",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={section}
      className="section-padding"
    >
      <div className="container">
        <p className="section-label">05 / Testimonials</p>

        <h2 className="text-4xl md:text-6xl font-black mt-6 mb-14">
          What People <span className="gradient-text">Say.</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((item) => (
            <div
              key={item.name}
              className="testimonial-card border border-white/10 rounded-2xl p-8 md:p-10"
            >
              <Quote className="text-blue-500 mb-8" size={35} />

              <p className="text-xl md:text-2xl leading-relaxed text-gray-200">
                "{item.review}"
              </p>

              <div className="mt-10 border-t border-white/10 pt-6">
                <h3 className="font-bold">{item.name}</h3>
                <p className="text-gray-500 text-sm mt-1">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}