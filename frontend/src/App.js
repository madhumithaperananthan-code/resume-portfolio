import { useCallback, useEffect, useState } from "react";
import "@/App.css";
import { startLoop, subscribe } from "@/portfolio/loop";
import { initSmooth, getLenis } from "@/portfolio/smooth";
import { SkyCanvas } from "@/portfolio/components/SkyCanvas";
import { Preloader } from "@/portfolio/components/Preloader";
import { Cursor } from "@/portfolio/components/Cursor";
import { Header } from "@/portfolio/components/Header";
import { Hero } from "@/portfolio/components/Hero";
import { About } from "@/portfolio/components/About";
import { Projects } from "@/portfolio/components/Projects";
import { Achievements } from "@/portfolio/components/Achievements";
import { Experience } from "@/portfolio/components/Experience";
import { Skills } from "@/portfolio/components/Skills";
import { Footer } from "@/portfolio/components/Footer";
import { Contact } from "@/portfolio/components/Contact";

export default function App() {
  const [skyReady, setSkyReady] = useState(false);
  const [lit, setLit] = useState(false);
  const onReady = useCallback(() => setSkyReady(true), []);
  const onLift = useCallback(() => setLit(true), []);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const stop = startLoop();
    const lenis = initSmooth();
    lenis.stop();
    const unsub = subscribe((_, now) => lenis.raf(now));
    return () => { unsub(); lenis.destroy(); stop(); };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("loading", !lit);
    if (lit) getLenis()?.start();
  }, [lit]);

  return (
    <div className="App">
      <a className="skip-link" href="#about">Skip to content</a>
      <SkyCanvas onReady={onReady} />
      <Preloader skyReady={skyReady} onLift={onLift} />
      <Cursor />
      <Header />
      <main id="top">
        <Hero lit={lit} />
        <About />
        <Projects />
        <Achievements />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
