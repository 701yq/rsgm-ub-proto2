// src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";                // ⬅️ pakai Hero (bukan HeroSearch)
import ServicesGrid from "./components/ServicesGrid";
import ArticlesSection from "./components/ArticlesSection";
import Footer from "./components/Footer";

import DoctorsBySpeciality from "./pages/DoctorsBySpeciality";
import DoctorDetail from "./pages/DoctorDetail";
import AppointmentForm from "./pages/AppointmentForm";
import ArticleDetail from "./pages/ArticleDetail";

import Reveal from "./components/Reveal";           // animasi scroll-in

function HomePage() {
  return (
    <>
      <Navbar />

      {/* Hero tanpa fitur search */}
      <Reveal variant="fade">
        <Hero />
      </Reveal>

      <Reveal variant="fade-up" delay={80}>
        <ServicesGrid />
      </Reveal>

      <Reveal variant="fade-up" delay={120}>
        <ArticlesSection />
      </Reveal>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing */}
        <Route path="/" element={<HomePage />} />

        {/* Daftar dokter per spesialis */}
        <Route
          path="/layanan/:spec"
          element={
            <>
              <Navbar />
              <DoctorsBySpeciality />
              <Footer />
            </>
          }
        />

        {/* Detail dokter */}
        <Route
          path="/dokter/:id"
          element={
            <>
              <Navbar />
              <DoctorDetail />
              <Footer />
            </>
          }
        />

        {/* Buat janji */}
        <Route
          path="/janji/:id"
          element={
            <>
              <Navbar />
              <AppointmentForm />
              <Footer />
            </>
          }
        />

        {/* Artikel detail */}
        <Route
          path="/artikel/:slug"
          element={
            <>
              <Navbar />
              <ArticleDetail />
              <Footer />
            </>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}
