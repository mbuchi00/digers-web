import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Menu } from "@/components/Menu";
import { Hours } from "@/components/Hours";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingCTA } from "@/components/FloatingCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Process />
        <Menu />
        <Hours />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
