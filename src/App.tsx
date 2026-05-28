import { useState } from "react";
import Background from "./components/Background";
import Cursor from "./components/Cursor";
import ScrollProgress from "./components/ScrollProgress";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Themes from "./components/Themes";
import Sphere from "./components/Sphere";
import Highlights from "./components/Highlights";
import Schedule from "./components/Schedule";
import Registration from "./components/Registration";
import Gallery from "./components/Gallery";
import Sponsors from "./components/Sponsors";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import RegisterModal from "./components/RegisterModal";
import Loader from "./components/Loader";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = () => setModalOpen(true);

  return (
    <div className="grain relative min-h-screen">
      <Loader />
      <Background />
      <Cursor />
      <ScrollProgress />
      <Nav onRegister={openModal} />

      <main className="relative z-10">
        <Hero onRegister={openModal} />
        <About />
        <Themes />
        <Sphere />
        <Highlights />
        <Schedule />
        <Registration onOpen={openModal} />
        <Gallery />
        <Sponsors />
        <FAQ />
      </main>

      <Footer onRegister={openModal} />
      <RegisterModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
