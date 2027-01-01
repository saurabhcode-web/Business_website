import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    name: "TechSphere",
    category: "E-commerce Website",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1000",
    url: "#contact",
  },
  {
    number: "02",
    name: "Creative Studio",
    category: "Business Website",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000",
    url: "#contact",
  },
  {
    number: "03",
    name: "Digital Vision",
    category: "Landing Page",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000",
    url: "#contact",
  },
];

export default function Projects() {
  const section = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".project-card", {
        y: 90,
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
    <section id="work" ref={section} className="section-padding">
      <div className="container">
        <p className="section-label">03 / Selected Work</p>

        <h2 className="text-4xl md:text-6xl font-black mt-6 mb-14">
          Featured <span className="gradient-text">Projects.</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <a
              key={project.number}
              href={project.url}
              className={`project-card group block ${
                index === 0 ? "md:col-span-2" : ""
              }`}
              data-cursor
            >
              <div className="relative overflow-hidden rounded-2xl bg-[#111827]">
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  className={`w-full object-cover group-hover:scale-105 transition-transform duration-700 ${
                    index === 0 ? "h-[300px] md:h-[520px]" : "h-[280px]"
                  }`}
                />

                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition" />

                <div className="absolute bottom-6 right-6 bg-blue-600 rounded-full p-4">
                  <ArrowUpRight />
                </div>
              </div>

              <div className="flex justify-between items-start mt-5 gap-4">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold">
                    {project.name}
                  </h3>
                  <p className="text-gray-500 mt-2">
                    {project.category}
                  </p>
                </div>

                <span className="text-gray-500 text-sm">
                  {project.year}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}