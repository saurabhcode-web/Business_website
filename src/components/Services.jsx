import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Monitor,
  ShoppingBag,
  Palette,
  Code,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: "01",
    title: "Business Websites",
    description:
      "Professional websites that establish your business online.",
    icon: Monitor,
  },
  {
    number: "02",
    title: "Landing Pages",
    description:
      "Beautiful landing pages designed around your business goals.",
    icon: Palette,
  },
  {
    number: "03",
    title: "E-commerce",
    description:
      "Modern shopping experiences with intuitive interfaces.",
    icon: ShoppingBag,
  },
  {
    number: "04",
    title: "Web Development",
    description:
      "Responsive, functional and scalable frontend experiences.",
    icon: Code,
  },
];

export default function Services() {
  const section = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        y: 80,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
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
      id="services"
      ref={section}
      className="section-padding bg-[#0d111d]"
    >
      <div className="container">
        <p className="section-label">02 / What We Do</p>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mt-6 mb-14">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight">
            Our <span className="gradient-text">Services.</span>
          </h2>

          <p className="text-gray-400 max-w-sm leading-7">
            Digital solutions built to make your business stand out.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.number}
                className="service-card group border border-white/10 rounded-2xl p-8 md:p-10 hover:bg-blue-600 hover:border-blue-500 transition-all duration-500"
              >
                <div className="flex justify-between items-center">
                  <span className="text-blue-400 group-hover:text-white">
                    {service.number}
                  </span>
                  <Icon
                    size={30}
                    className="text-blue-400 group-hover:text-white"
                  />
                </div>

                <h3 className="text-2xl md:text-3xl font-bold mt-14">
                  {service.title}
                </h3>

                <p className="text-gray-400 group-hover:text-blue-100 mt-4 leading-7">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}