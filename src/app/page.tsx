import Header from "../components/Header";
import Hero from "../components/Hero";
import Problem from "../components/Problem";
import Product from "../components/Product";
import Services from "../components/Services";
import Tech from "../components/Tech";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "var(--bg)", color: "var(--fg)" }}>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Product />
        <Services />
        <Tech />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
