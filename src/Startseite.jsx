
import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import Benefits from "./Benefits";
import Cards from "./Cards";
import Testimonials from "./Testimonials";
import Services from "./Services";
import ContactSection from "./ContactSection";
import AboutSection from "./AboutSection";
import Confirmation from "./Confirmation";
import Footer from "./Footer";
import BottomBar from "./BottomBar";

const Startseite = () =>{
    return(
        <>
        
        <HeroSection />
        <Benefits />
        <Cards />
        <Testimonials />
        <Services />
        <ContactSection />
        <AboutSection />
        <Confirmation />
        <Footer />
        <BottomBar />
        </>
    )
}
export default Startseite;