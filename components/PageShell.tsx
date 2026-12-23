import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/** Shared frame for every portfolio page: fixed top menu, page content, footer. */
export default function PageShell({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="min-h-[70vh] pt-6">
        {title && <h1 className="sr-only">{title}</h1>}
        {children}
      </main>
      <Footer />
    </>
  );
}
