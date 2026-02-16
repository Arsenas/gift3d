import "./App.css";

import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Products } from "./components/sections/Products";
import { HowItWorks } from "./components/sections/HowItWorks";
import { Gallery } from "./components/sections/Gallery";
import { Reviews } from "./components/sections/Reviews";
import { FAQ } from "./components/sections/FAQ";
import { FinalCTA } from "./components/sections/FinalCTA";

export function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Products />
        <HowItWorks />
        <Gallery />
        <Reviews />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
