import Hero from "./sections/Hero";
import About from "./sections/About";
import Concept from "./sections/Concept";
import Deliverable from "./sections/Deliverable";
import Contact from "./sections/Contact";

export default function Home() {
  return (
    <main className="bg-white text-black">

      <Hero />
      <About />
      <Concept />
      <Deliverable />
      <Contact />

    </main>
  );
}
