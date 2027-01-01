import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const section = useRef(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "Business Website",
    message: "",
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        scrollTrigger: {
          trigger: section.current,
          start: "top 75%",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `New website inquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\nMessage: ${form.message}`
    );

    window.location.href =
      `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      ref={section}
      className="section-padding bg-[#0d111d]"
    >
      <div className="container grid lg:grid-cols-2 gap-16">
      <div>
  <p className="section-label contact-reveal">
    06 / Let's Connect
  </p>

  <h2 className="contact-reveal text-5xl md:text-7xl font-black tracking-tight leading-tight mt-7">
    Have an
    <span className="gradient-text block">Idea?</span>
    Let's Build.
  </h2>

  <p className="contact-reveal text-gray-400 leading-8 mt-7 max-w-md">
    Have a project in mind or want to collaborate?
    I'd love to hear from you. Please visit my portfolio
    and use the contact section to get in touch.
  </p>

  <div className="contact-reveal mt-12 space-y-6">
    <div className="flex gap-4 items-center">
      <Mail className="text-blue-400" />
      <a
        href="https://my-portfolio-three-pied-23.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-300 hover:text-blue-400 transition-colors"
      >
        Contact through my Portfolio
      </a>
    </div>

    <div className="flex gap-4 items-center">
      <MessageCircle className="text-blue-400" />
      <span className="text-gray-300">
        Let's discuss your project
      </span>
    </div>
  </div>
</div>

        <form
          onSubmit={handleSubmit}
          className="contact-reveal border border-white/10 rounded-2xl p-6 md:p-9 space-y-6"
        >
          <div>
            <label className="text-sm text-gray-400 block mb-3">
              Your Name
            </label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
              className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-blue-500 transition"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400 block mb-3">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-blue-500 transition"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400 block mb-3">
              Select Service
            </label>

            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              className="w-full bg-[#111827] border-b border-white/20 py-3 outline-none"
            >
              <option>Business Website</option>
              <option>Landing Page</option>
              <option>E-commerce Website</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-400 block mb-3">
              Project Details
            </label>

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows="4"
              placeholder="Tell us about your project..."
              className="w-full bg-transparent border-b border-white/20 py-3 outline-none resize-none focus:border-blue-500 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 rounded-full py-4 font-semibold flex justify-center items-center gap-3 transition"
          >
            Send Inquiry <ArrowUpRight size={20} />
          </button>
        </form>
      </div>
    </section>
  );
}