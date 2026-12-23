import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HomeOverview from "@/components/HomeOverview";
import Footer from "@/components/Footer";
import LegacyHashRedirect from "@/components/LegacyHashRedirect";

export default function Home() {
  return (
    <>
      <LegacyHashRedirect />
      <Navbar />
      <main>
        <Hero />
        <HomeOverview />
      </main>
      <Footer />
    </>
  );
}
