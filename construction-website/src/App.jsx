import React from "react";
import TopBar from "./components/Topbar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import About from "./components/About";
import Services from "./components/Services";
import CTA from "./components/CTA";
import Process from "./components/Process";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import Clients from "./components/Clients";
import Quote from "./components/Quote";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <TopBar />
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Services />
      <CTA />
      <Process />
      <Projects />
      <Testimonials />
      <Clients />
      <Quote />
      <Footer/>
    </>
  );
}

export default App;