import { useEffect } from "react";
import Lenis from "lenis";
import { Toaster } from "sonner";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Menu from "@/components/Menu";
import Ambiente from "@/components/Ambiente";
import WineSection from "@/components/WineSection";
import Chefs from "@/components/Chefs";
import Reservations from "@/components/Reservations";
import Footer from "@/components/Footer";

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-parchment text-espresso font-jost overflow-x-hidden" data-testid="app-root">
      <Navbar />
      <Hero />
      <Story />
      <Menu />
      <Ambiente />
      <WineSection />
      <Chefs />
      <Reservations />
      <Footer />
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "#1C1208",
            color: "#FFF8EE",
            border: "1px solid #C9953C",
            fontFamily: "Jost, sans-serif",
          },
        }}
      />
    </div>
  );
}
