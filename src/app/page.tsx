import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import ReadBar from "@/components/site/ReadBar";
import Hero from "@/components/sections/Hero";
import Facts from "@/components/sections/Facts";
import Overview from "@/components/sections/Overview";
import About from "@/components/sections/About";
import Approach from "@/components/sections/Approach";
import Experience from "@/components/sections/Experience";
import Timeline from "@/components/sections/Timeline";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Activity from "@/components/sections/Activity";
import Writing from "@/components/sections/Writing";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import AgentWidget from "@/components/agent/AgentWidget";
import { getBooking } from "@/lib/booking";

// The page is rebuilt at most every ten minutes. That is how often the check
// behind "Book a call" is repeated (see `src/lib/booking.ts`).
export const revalidate = 600;

// The whole site is this one page. Section order here is the order on screen;
// keep `SECTIONS` in `src/lib/site.ts` in the same order.
export default async function Home() {
  const booking = await getBooking();

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Facts />
        <Overview />
        <About />
        <Approach />
        <Experience />
        <Timeline />
        <Projects />
        <Skills />
        <Activity />
        <Writing />
        <Testimonials />
        <Contact booking={booking} />
      </main>
      <Footer booking={booking} />
      <ReadBar />
      <AgentWidget />
    </>
  );
}
