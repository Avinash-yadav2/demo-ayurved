import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import HomeSections from "@/components/HomeSections";
import Footer from "@/components/Footer";
import ModalsAndDrawers from "@/components/ModalsAndDrawers";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroBanner />
        <HomeSections />
      </main>
      <Footer />
      <ModalsAndDrawers />
    </div>
  );
}
