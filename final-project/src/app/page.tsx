import { getSession } from "@/lib/auth";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Process from "@/components/Process";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ThreeBackground from "@/components/ThreeBackground";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const session = await getSession();

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-bg text-text-primary selection:bg-accent selection:text-bg">
      {/* 3D Moving Mesh element that scrolls smoothly on desktop & mobile */}
      <ThreeBackground />

      <Header user={session} />
      <Hero />
      <Services />
      <Work />
      <Process />
      <Clients />
      <Contact />
      <Footer />
    </main>
  );
}
