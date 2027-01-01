
import Navbar from "./components/Navbar";
import CustomCursor from "./components/CustomCursor";
import Preloader from "./components/Preloader";
import Marquee from "./components/Marquee";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import useLenis from "./hooks/useLenis";

function App() {
  useLenis();

  return (
    <>
      <Preloader />
      <CustomCursor />

      <main>
        <Navbar />
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Projects />
        <Process />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

export default App;