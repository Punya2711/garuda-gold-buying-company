/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Coins,
  Flame,
  Shield,
  ArrowRight,
  Lock,
  Scale,
  Handshake,
  Users,
  CheckCircle,
  Check,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Clock,
  Sparkles,
  TrendingUp,
  Award,
  ChevronDown
} from "lucide-react";

// Components
import { CrestLogo } from "./components/CrestLogo";
import { GoldParticleBackground } from "./components/GoldParticleBackground";
import { Testimonials } from "./components/Testimonials";

// Types
import { ServiceItem, ContactFormData, TimelineStep, StatsItem } from "./types";

// Animated Counter for Premium Statistics Look
const AnimatedCounter: React.FC<{ target: number; suffix?: string; duration?: number }> = ({
  target,
  suffix = "",
  duration = 2000,
}) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTimestamp: number | null = null;
          
          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setCount(Math.floor(progress * target));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setCount(target);
            }
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    return () => observer.disconnect();
  }, [target, duration, hasAnimated]);

  return (
    <span ref={elementRef} className="font-mono font-bold tracking-tight text-white">
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
};

export default function App() {
  // Loading & Premium Intro Screen
  const [loading, setLoading] = useState(true);
  const [loadingText, setLoadingText] = useState("Assessing Brand Heritage...");

  // Form State
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  
  // Custom Floating Notification or Success Form Overlay
  const [submitted, setSubmitted] = useState(false);
  
  // Lock Market Rates state
  const [lockedRate, setLockedRate] = useState<{
    weight: number;
    karat: number;
    valuation: number;
  } | null>(null);

  // Layout Scroll state
  const [scrollProgress, setScrollProgress] = useState(0);
  const [navbarScrolled, setNavbarScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Elegant Multi-phase brand loader text
    const textPhases = [
      { t: 0, txt: "Honoring Gold Legacies..." },
      { t: 800, txt: "Stabilizing Spot Price Feeds..." },
      { t: 1600, txt: "Securing Luxury Standard..." },
    ];

    textPhases.forEach((phase) => {
      setTimeout(() => {
        setLoadingText(phase.txt);
      }, phase.t);
    });

    const loadTimer = setTimeout(() => {
      setLoading(false);
    }, 2400);

    return () => clearTimeout(loadTimer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate Scroll progress for upper line
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
      
      // Calculate Sticky Navbar state
      if (window.scrollY > 40) {
        setNavbarScrolled(true);
      } else {
        setNavbarScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Capture valuation locks from Calculator
  const handleSecureRate = (weight: number, karat: number, valuation: number) => {
    // Set direct states
    setLockedRate({ weight, karat, valuation });
    
    // Auto-compose detailed luxury prefilled request body
    const formattedAmt = new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(valuation);

    setFormData((prev) => ({
      ...prev,
      message: `Dear Garuda Service Panel, I would like to lock in and schedule an evaluation for my gold assets. \n\n• Gold weight: ${weight}g \n• Gold standard: ${karat}K Purity\n• Estimated market valuation locked: ${formattedAmt}.\n\nPlease arrange a secure transaction.`,
    }));

    // Scroll smoothly to contact session
    const contactSection = document.getElementById("contact-section");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitContactForm = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate luxury API gateway post
    setSubmitted(true);
    setTimeout(() => {
      // Automatic clear out after modal displays
      setFormData({ name: "", phone: "", email: "", message: "" });
      setLockedRate(null);
    }, 6000);
  };

  return (
    <>
      {/* 1. Custom Golden Scroll progress line */}
      <div className="scroll-progress-indicator" style={{ width: `${scrollProgress}%` }} />

      {/* 2. Premium Loading Animation with Garuda logo */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
            className="fixed inset-0 w-full h-full bg-[#FAF7F2] z-[99999] flex flex-col items-center justify-center"
          >
            {/* Subtle luxury glow sphere behind */}
            <div className="absolute w-[250px] h-[250px] bg-maroon-primary/5 rounded-full blur-[80px]" />
            
            <div className="max-w-xs w-full text-center relative z-10 px-4">
              {/* Rotating glowing border around vector */}
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="w-48 h-48 mx-auto filter drop-shadow-[0_0_15px_rgba(107,31,31,0.2)]"
              >
                <CrestLogo size="100%" showBg={true} animate={true} />
              </motion.div>

              {/* Progress bar and text */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-6 flex flex-col items-center"
              >
                <p className="text-xs tracking-widest font-serif text-maroon-primary uppercase font-bold">
                  GARUDA GOLD BUYING CO.
                </p>
                <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-gold-primary to-transparent my-3" />
                <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-600 h-4">
                  {loadingText}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Website Wrapper */}
      <div className="min-h-screen relative overflow-hidden bg-[#FAF7F2] text-[#1F1515] selection:bg-maroon-primary selection:text-white">
        
        {/* Soft, moving gradient lighting orb */}
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(107,31,31,0.03),transparent_60%)] pointer-events-none z-0" />
        <div className="absolute top-[40%] right-[10%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.02),transparent_70%)] pointer-events-none z-0" />
        <div className="absolute bottom-[15%] left-[15%] w-[550px] h-[550px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(107,31,31,0.03),transparent_65%)] pointer-events-none z-0" />

        {/* 1. Global Particles */}
        <GoldParticleBackground />

        {/* 3. Navigation Bar (Sticky with Glassmorphism) */}
        <nav
          className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
            navbarScrolled
              ? "glass-nav py-3 shadow-md"
              : "bg-transparent py-6 border-b border-[#D4AF37]/20"
          }`}
          id="navbar"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            {/* Logo and Brand Title leading layout */}
            <a
              href="#home"
              className="flex items-center gap-2 group transition-transform hover:scale-102"
              id="nav-logo"
            >
              <div className="w-12 h-12 flex-shrink-0">
                <CrestLogo size="100%" hideText={true} showBg={true} animate={false} />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-serif font-black text-[15px] leading-tight tracking-[2px] text-transparent bg-clip-text bg-gradient-to-r from-maroon-primary via-gold-primary to-maroon-dark font-bold group-hover:text-gold-dark transition-colors">
                  GARUDA GOLD
                </span>
                <span className="text-[8px] font-mono uppercase tracking-[3px] text-maroon-primary/80 font-bold">
                  Buying Company
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links (Rolex minimalism) */}
            <div className="hidden lg:flex items-center gap-8 font-serif text-[11.5px] uppercase tracking-[2.5px] font-semibold text-neutral-805">
              <a href="#home" className="hover:text-maroon-primary transition-colors text-maroon-primary">Home</a>
              <a href="#about-us" className="text-neutral-700 hover:text-maroon-primary transition-colors">About Us</a>
              <a href="#services" className="text-neutral-700 hover:text-maroon-primary transition-colors">Services</a>
              <a href="#why-choose-us" className="text-neutral-700 hover:text-maroon-primary transition-colors">Why Choose Us</a>
              <a href="#process" className="text-neutral-700 hover:text-maroon-primary transition-colors">Our Process</a>
              <a href="#testimonials" className="text-neutral-700 hover:text-maroon-primary transition-colors">Testimonials</a>
            </div>

            {/* CTA action on Navbar */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="#contact-section"
                className="py-2.5 px-4 rounded-md border border-gold-primary/30 text-maroon-primary bg-maroon-primary/5 hover:bg-maroon-primary hover:text-white text-xs font-serif tracking-widest uppercase transition-all duration-305 pointer-events-auto font-semibold"
                id="cta-nav"
              >
                Free valuation
              </a>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-maroon-primary hover:bg-neutral-100 rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle Menu"
              id="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Drawer (Glass animated drop) */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="lg:hidden glass-panel border-b border-gold-primary/20 overflow-hidden w-full absolute top-[100%] left-0 z-40"
                id="mobile-drawer"
              >
                <div className="px-5 py-6 flex flex-col gap-5 font-serif uppercase tracking-widest text-xs font-semibold text-neutral-800 text-left">
                  <a
                    href="#home"
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-maroon-primary transition-colors py-1.5"
                  >
                    Home
                  </a>
                  <a
                    href="#about-us"
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-maroon-primary transition-colors py-1.5"
                  >
                    About Us
                  </a>
                  <a
                    href="#services"
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-maroon-primary transition-colors py-1.5"
                  >
                    Services
                  </a>
                  <a
                    href="#why-choose-us"
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-maroon-primary transition-colors py-1.5"
                  >
                    Why Choose Us
                  </a>
                  <a
                    href="#process"
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-maroon-primary transition-colors py-1.5"
                  >
                    Our Process
                  </a>
                  <a
                    href="#testimonials"
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-maroon-primary transition-colors py-1.5"
                  >
                    Testimonials
                  </a>
                  <div className="border-t border-neutral-200 pt-4 flex flex-col gap-3">
                    <a
                      href="#contact-section"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-3 px-4 w-full bg-gradient-to-r from-maroon-primary to-maroon-dark text-white rounded flex items-center justify-center tracking-widest uppercase text-xs font-bold"
                    >
                      Get in Touch
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* 2. Hero Section (Parallax visual field with interactive split columns) */}
        <section
          id="home"
          className="min-h-screen flex flex-col justify-center items-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden z-10"
        >
          {/* Subtle Golden ring glow in center background */}
          <div className="absolute w-[400px] h-[400px] sm:w-[800px] sm:h-[800px] rounded-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.06),transparent_70%)] filter blur-3xl pointer-events-none -z-10" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full max-w-7xl mx-auto">
            {/* Left Column: Premium content presentation */}
            <div className="col-span-1 lg:col-span-7 flex flex-col items-start text-left space-y-6">
              
              {/* ISO / Authorized tag with moving glow dot */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-gold-primary/30 bg-maroon-primary/5 text-xs font-serif tracking-[1.5px] uppercase text-maroon-primary font-bold shadow-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-maroon-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-maroon-primary"></span>
                </span>
                AUTHORIZED GOLD EXCHANGE STATION
              </motion.div>

              {/* Shimmer Tagline */}
              <motion.span
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-[10px] sm:text-xs tracking-[8px] font-mono text-maroon-primary uppercase font-bold"
              >
                "Every Gold Speaks Something"
              </motion.span>

              {/* Main Headline with Custom Shimmer effect */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="font-serif font-bold text-4xl sm:text-5xl md:text-6.5xl tracking-tight leading-[1.1] text-neutral-900"
                id="hero-headline"
              >
                Sell Your Gold with Complete{" "}
                <span className="amber-glow block sm:inline gold-text-shimmer bg-clip-text text-transparent bg-gradient-to-r from-maroon-primary to-gold-dark font-black">
                  Trust and Confidence
                </span>
              </motion.h1>

              {/* Subheadline description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="font-sans text-neutral-700 text-base sm:text-lg font-light leading-relaxed max-w-xl"
                id="hero-subheadline"
              >
                We provide premium, transparent, and lab-certified gold evaluations with highly competitive market spot rates and immediate, secure bank settlements.
              </motion.p>

              {/* Hero Buttons links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4"
                id="hero-button-group"
              >
                <a
                  href="#contact-section"
                  className="py-4 px-8 bg-gradient-to-r from-maroon-primary to-maroon-dark hover:from-maroon-dark hover:to-neutral-900 text-gold-light border border-gold-primary/30 rounded-lg text-sm tracking-wider font-semibold uppercase transition-all duration-300 text-center gold-glow-button hover:-translate-y-1 block cursor-pointer"
                >
                  Request Valuation
                </a>
                <a
                  href="#contact-section"
                  className="py-4 px-8 bg-white hover:bg-neutral-50 text-maroon-primary border border-neutral-200 rounded-lg text-sm tracking-wider font-semibold uppercase transition-all duration-300 text-center hover:-translate-y-1 block cursor-pointer shadow-sm"
                >
                  Contact Us
                </a>
              </motion.div>
            </div>

            {/* Right Column: Fancy Over-The-Top Floating Gold visual frame */}
            <div className="col-span-1 lg:col-span-5 relative flex justify-center items-center w-full z-10 py-8">
              
              {/* Pulsing luxurious background halo */}
              <div className="absolute inset-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12),transparent_70%)] filter blur-2xl -z-10 animate-pulse" />
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-md sm:max-w-none"
              >
                {/* Asynchronous floating gold elements */}
                <motion.div
                  animate={{
                    y: [-12, 12, -12],
                    rotate: [2, -2, 2],
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative rounded-2xl overflow-hidden p-3 bg-white/80 border border-gold-primary/30 shadow-2xl backdrop-blur-md group cursor-pointer"
                  id="hero-image-frame"
                >
                  {/* Glowing thin golden frame border accent with glass reflection shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-gold-primary/20 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Actual Gold Image Render */}
                  <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-neutral-900 border border-gold-primary/10">
                    <img
                      src="/src/assets/images/luxury_gold_bars_1781511268885.jpg"
                      alt="Garuda Luxury 24k Gold Bars"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark gradient shadow inside image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                    {/* Laser sweep reflection glare over the image */}
                    <div className="absolute inset-0 w-[50%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-120%] group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out pointer-events-none" />
                    
                    {/* Live Spot reference overlay on image footer */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-black/65 backdrop-blur-sm rounded-lg py-2 px-3 border border-white/10 text-white font-mono text-[10px] sm:text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                        <span>LIVE GOLD SPOT FEED</span>
                      </div>
                      <div className="text-right text-gold-primary font-bold">
                        99.9% Purity Standards
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Badge overlaying the card top-right */}
                <motion.div
                  animate={{
                    y: [10, -10, 10],
                    x: [-5, 5, -5],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -top-6 -right-4 bg-maroon-primary text-[#FAF7F2] py-2.5 px-4 rounded-xl border border-gold-primary/45 shadow-xl flex items-center gap-2 z-20 pointer-events-none"
                >
                  <Award className="w-4 h-4 text-gold-light" />
                  <div className="text-left">
                    <span className="block text-[8px] font-mono tracking-widest uppercase text-gold-light/75">EXPERTISED BY</span>
                    <span className="block font-serif text-[10px] font-bold tracking-wide">GARUDA VALUERS</span>
                  </div>
                </motion.div>

                {/* Floating Badge overlaying the card bottom-left */}
                <motion.div
                  animate={{
                    y: [-6, 6, -6],
                  }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -bottom-6 -left-4 bg-white/95 text-neutral-900 py-3 px-4 rounded-xl border border-gold-primary/25 shadow-lg flex items-center gap-2 z-20 pointer-events-none"
                >
                  <Shield className="w-4.5 h-4.5 text-maroon-primary shrink-0" />
                  <div className="text-left font-sans">
                    <span className="block text-[8px] font-mono tracking-wider text-neutral-500 uppercase font-bold">SECURITY POLICY</span>
                    <span className="block text-[10px] font-bold text-maroon-primary">100% Insured Valuations</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Mouse scroll-down luxurious anchor decoration */}
          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-8 flex flex-col items-center gap-1.5 opacity-60 text-maroon-primary"
          >
            <span className="text-[9px] font-mono uppercase tracking-[2px] font-semibold text-maroon-primary">Explore details</span>
            <ChevronDown className="w-5 h-5 text-maroon-primary" />
          </motion.div>
        </section>

        {/* Dynamic decorative Section Divider */}
        <div className="max-w-md mx-auto h-[1px] bg-gradient-to-r from-transparent via-maroon-primary/20 to-transparent my-4" />

        {/* 3. About Company Section */}
        <section id="about-us" className="py-24 px-4 relative z-10 max-w-7xl mx-auto flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side: Premium Vector Crest Shield Display paired with modern laboratory assay image */}
            <div className="col-span-1 lg:col-span-5 relative flex justify-center items-center py-6">
              <div className="relative w-full max-w-sm aspect-[4/5] sm:aspect-[3/4]" id="about-crest-card">
                {/* Back layer: Crest Logo Card */}
                <motion.div
                  whileInView={{ opacity: [0, 1], x: [-30, 0], rotate: [-4, -2] }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="absolute left-0 top-0 w-[78%] h-[78%] rounded-2xl border border-gold-primary/20 bg-white/95 p-5 shadow-lg flex flex-col items-center justify-center z-10"
                >
                  <div className="w-20 h-20 relative mb-2">
                    <CrestLogo size="100%" showBg={true} animate={false} />
                  </div>
                  <span className="text-[10px] tracking-widest font-mono text-neutral-800 uppercase font-black text-center">
                    ESTD 1996
                  </span>
                  <p className="text-[9px] font-sans font-medium text-center text-neutral-500 mt-1 max-w-[130px]">
                    Under continuous dual custody compliance.
                  </p>
                </motion.div>

                {/* Front layer: Modern spectrometer laboratory assay image */}
                <motion.div
                  whileInView={{ opacity: [0, 1], x: [30, 0], y: [40, 0], rotate: [2, 0] }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                  className="absolute right-0 bottom-0 w-[82%] h-[76%] rounded-2xl overflow-hidden border border-gold-primary/30 bg-neutral-950 p-1.5 shadow-2xl z-20 group cursor-pointer"
                >
                  <div className="relative w-full h-full rounded-xl overflow-hidden bg-neutral-900 aspect-[4/3] sm:aspect-auto">
                    <img
                      src="/src/assets/images/gold_assay_lab_1781511666373.jpg"
                      alt="Garuda Gold Spectral Testing Lab"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                    
                    {/* Laser sweep reflection glare over the image */}
                    <div className="absolute inset-0 w-[50%] h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12 translate-x-[-120%] group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out pointer-events-none" />

                    <div className="absolute bottom-3 left-3 right-3 text-left">
                      <span className="block text-[8px] font-mono text-gold-primary tracking-widest font-black uppercase">
                        XRF SPECTROMETER TECHNOLOGY
                      </span>
                      <strong className="block font-serif text-[11px] text-white font-medium mt-0.5">
                        German Laser Assay Precision
                      </strong>
                    </div>
                  </div>
                </motion.div>
                
                {/* Embedded decorative glowing orb */}
                <div className="absolute -z-10 w-48 h-48 rounded-full bg-gold-primary/10 blur-3xl top-1/4 left-1/4 animate-pulse pointer-events-none" />
              </div>
            </div>

            {/* Right side content editorial info */}
            <div className="col-span-1 lg:col-span-7 space-y-6 text-left">
              <motion.span
                whileInView={{ opacity: [0, 1], x: [-15, 0] }}
                viewport={{ once: true }}
                className="text-[10px] tracking-widest uppercase font-mono text-maroon-primary font-bold inline-block border-l-2 border-gold-primary pl-3"
              >
                Prestigious Legacy
              </motion.span>
              
              <motion.h2
                whileInView={{ opacity: [0, 1], y: [20, 0] }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-serif font-semibold text-3xl sm:text-4xl text-neutral-900 tracking-tight"
                id="about-headline"
              >
                About Garuda Gold Buying Company
              </motion.h2>

              {/* Vector Gold Divider bar */}
              <div className="w-24 h-[1.5px] bg-gradient-to-r from-gold-primary via-gold-light to-transparent" />

              <motion.div
                whileInView={{ opacity: [0, 1], y: [15, 0] }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="font-sans text-neutral-700 font-normal text-base leading-relaxed space-y-4"
              >
                <p>
                  Garuda Gold Buying Company is a trusted, peerless gold purchasing institution dedicated to providing fair diamond evaluations, completely transparent scientific transactions, and highly competitive market rates. Our pledge is to ensure every esteemed customer receives the absolute, uncompromised real-time value of their precious gold commodities.
                </p>
                <p>
                  We operate with a conviction that{" "}
                  <strong className="text-maroon-primary font-semibold">every piece of gold carries a majestic story</strong>,
                  spanning generations. Our sole mission is to honor that inherent value with unyielding integrity, professional, laboratory-grade assay spectrometry, and precise financial integrity.
                </p>
              </motion.div>

              {/* Core attributes small grid */}
              <div className="grid grid-cols-2 gap-4 pt-4 text-xs font-serif tracking-widest text-maroon-primary max-w-md font-bold">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-maroon-primary shrink-0" /> Authorized Valuation
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-maroon-primary shrink-0" /> Bank-Grade Security
                </div>
              </div>
            </div>
          </div>
        </section>



        {/* 4. Services Section */}
        <section id="services" className="py-24 px-4 relative z-10 max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-[10px] tracking-widest uppercase font-mono text-maroon-primary font-bold">
              What We Offer
            </span>
            <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-neutral-900 tracking-tight" id="services-headline">
              Elite Gold Purchasing Solutions
            </h2>
            <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-gold-primary to-transparent mx-auto" />
            <p className="text-neutral-600 text-sm font-sans font-normal max-w-xl mx-auto">
              We employ professional, bank-grade gold testing standards for ornaments of any calibre, weight, or format.
            </p>
          </div>

          {/* Custom editorial split: Molten gold casting display on left, services cards on right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch" id="services-grid">
            
            {/* Left Column: Breathtaking Casting Process visual container */}
            <motion.div
              whileInView={{ opacity: [0, 1], x: [-30, 0] }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="col-span-1 lg:col-span-5 relative rounded-2xl overflow-hidden border border-gold-primary/30 shadow-2xl bg-neutral-950 p-8 flex flex-col justify-between group cursor-pointer min-h-[380px] lg:min-h-auto"
            >
              {/* Background cover image with custom parallax depth */}
              <div className="absolute inset-0 z-0">
                <img
                  src="/src/assets/images/molten_gold_1781511684891.jpg"
                  alt="Sovereign Purity Gold Casting"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1500ms] opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Dynamic badge at top-left */}
              <div className="relative z-10 text-left">
                <span className="text-[9px] font-mono uppercase tracking-[3px] text-[#FAF7F2] bg-maroon-primary/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-gold-primary/35">
                  Sovereign Refinery
                </span>
                <h3 className="font-serif text-3xl font-bold text-white tracking-wide leading-tight pt-4 max-w-xs">
                  Sovereign Purity Casting
                </h3>
              </div>

              {/* Bottom detail parameters & live metrics */}
              <div className="relative z-10 text-left">
                <p className="font-sans text-[#E6DFD5] text-xs font-light max-w-sm leading-relaxed mb-6">
                  We melt and cast raw gold ornaments immediately under biometric custodial security, securing real-team weight and value assets.
                </p>
                <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-white font-mono text-[10px] tracking-wider">
                  <div>
                    <span className="block text-gold-primary font-black text-sm">1,064°C</span>
                    <span className="text-neutral-400">Pure Melting Point</span>
                  </div>
                  <div>
                    <span className="block text-gold-primary font-black text-sm">99.99%</span>
                    <span className="text-neutral-400">Assay Maximums</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Balanced sub-grid of the six premium service categories */}
            <div className="col-span-1 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
              {[
                {
                  title: "Gold Buying",
                  desc: "Fair and scientific valuation of gold bars, standard coins, antique ornaments, or scrap items with absolute clarity.",
                  icon: <Coins className="w-5 h-5 text-maroon-primary shrink-0" />,
                },
                {
                  title: "Gold Evaluation",
                  desc: "Professional assessment utilizing modern German XRF spectrometer test machines with zero melt or slice damage.",
                  icon: <Scale className="w-5 h-5 text-maroon-primary shrink-0" />,
                },
                {
                  title: "Instant Payment",
                  desc: "Immediate payouts via RTGS, IMPS bank wire transfer, demand drafts, or currency settlements right after assessment.",
                  icon: <Coins className="w-5 h-5 text-maroon-primary shrink-0" />,
                },
                {
                  title: "Transparent Pricing",
                  desc: "Live daily spot-rate indexes. Fully disclosed metrics with no hidden evaluation margins or custom commissions.",
                  icon: <TrendingUp className="w-5 h-5 text-maroon-primary shrink-0" />,
                },
                {
                  title: "Customer Consultation",
                  desc: "Expert, non-obligatory advice on jewelry equity evaluations, sovereign coin values, and market cycles.",
                  icon: <Handshake className="w-5 h-5 text-maroon-primary shrink-0" />,
                },
                {
                  title: "Secure Transactions",
                  desc: "Utmost discretion and elite safe-deposit workspace monitoring to guarantee safety inside our high-end Bangalore branches.",
                  icon: <Shield className="w-5 h-5 text-maroon-primary shrink-0" />,
                },
              ].map((srv, index) => (
                <motion.div
                  key={srv.title}
                  whileInView={{ opacity: [0, 1], y: [20, 0] }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  className="group relative rounded-xl p-5 bg-white border border-gold-primary/20 overflow-hidden text-left hover:-translate-y-1 transition-all duration-300 shadow-sm hover:border-maroon-primary/40 hover:shadow-md"
                >
                  {/* Floating light ray inside card */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-maroon-primary/5 rounded-full blur-xl group-hover:bg-gold-primary/5 transition-colors duration-500 pointer-events-none" />

                  <div className="w-10 h-10 bg-maroon-primary/5 border border-gold-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-gold-primary/10 transition-colors duration-300">
                    {srv.icon}
                  </div>

                  <h3 className="font-serif font-bold text-base text-maroon-primary tracking-wide mb-2">
                    {srv.title}
                  </h3>
                  <p className="font-sans text-xs text-neutral-600 font-normal leading-relaxed">
                    {srv.desc}
                  </p>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* Section Divider */}
        <div className="max-w-md mx-auto h-[1px] bg-gradient-to-r from-transparent via-maroon-primary/20 to-transparent my-4" />

        {/* 5. Why Choose Us (Luxury Timeline / Alternating grid) */}
        <section id="why-choose-us" className="py-24 px-4 relative z-10 max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <span className="text-[10px] tracking-widest uppercase font-mono text-maroon-primary font-bold">
              Unmatched Merit
            </span>
            <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-neutral-900 tracking-tight" id="why-headline">
              Why Prestigious Customers Select Garuda
            </h2>
            <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-gold-primary to-transparent mx-auto" />
            <p className="text-neutral-600 text-sm font-sans font-normal max-w-md mx-auto">
              Our gold buying protocols establish standard benchmarks in transparency, pricing, and comfort.
            </p>
          </div>

          {/* Clean split layout: Timeline of merit on left, solid vault visualizer on right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full max-w-7xl mx-auto">
            
            {/* Left Column: Timeline list */}
            <div className="col-span-1 lg:col-span-7 space-y-10 text-left relative pl-6 sm:pl-10 border-l border-gold-primary/30" id="why-timeline">
              {[
                {
                  title: "Trusted Professionals",
                  desc: "All our appraisal associates undergo stringent verification, bank compliance audits, and advanced laboratory metallurgy credentials.",
                },
                {
                  title: "Accurate Valuation",
                  desc: "No scrap estimation approximations. We utilize aerospace-grade energy dispersive spectrometry to evaluate pure gold atoms accurately down to 0.01%.",
                },
                {
                  title: "Transparent Process",
                  desc: "Honest evaluation tables under customer surveillance cameras. Every step of the weighing, purity check, and calculation is recorded.",
                },
                {
                  title: "Instant Payments",
                  desc: "No standard credit deferrals or collection delays. Your locked rate proceeds are transferred via bank IMPS within 15 minutes of signing.",
                },
                {
                  title: "Customer Satisfaction",
                  desc: "Elite customer service lounges, private consultations, complimentary assays, and completely premium comfort throughout.",
                },
                {
                  title: "Secure Transactions",
                  desc: "Absolute customer asset protection. Full compliance with Indian regulations, biometric security gates, and strict customer confidentiality.",
                },
              ].map((p, idx) => (
                <motion.div
                  key={p.title}
                  whileInView={{ opacity: [0, 1], x: [-15, 0] }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.04 }}
                  className="relative group"
                >
                  {/* Checkmark bead connector */}
                  <div className="absolute -left-[35px] sm:-left-[51px] top-1 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white border-2 border-maroon-primary flex items-center justify-center text-maroon-primary group-hover:bg-maroon-primary group-hover:text-white transition-all duration-300 shadow-sm z-10">
                    <Check className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 stroke-[2.5]" />
                  </div>

                  <div className="bg-white p-5 rounded-lg border border-gold-primary/20 shadow-sm group-hover:border-maroon-primary/40 group-hover:shadow-md transition-all duration-300">
                    <h3 className="font-serif font-bold text-base text-maroon-primary tracking-wide mb-1.5">
                      {p.title}
                    </h3>
                    <p className="font-sans text-xs text-neutral-600 font-normal leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right Column: Floating Vault Secure display */}
            <div className="col-span-1 lg:col-span-5 relative flex justify-center items-center py-6">
              
              {/* Back illumination */}
              <div className="absolute w-64 h-64 bg-gold-primary/5 blur-3xl rounded-full animate-pulse pointer-events-none" />

              <motion.div
                whileInView={{ opacity: [0, 1], y: [35, 0], scale: [0.95, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative w-full max-w-sm rounded-2xl overflow-hidden p-3 bg-white/70 border border-gold-primary/30 shadow-2xl backdrop-blur-md group cursor-pointer"
              >
                {/* Reflections */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-gold-primary/10 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-neutral-900 border border-gold-primary/10">
                  <img
                    src="/src/assets/images/gold_vault_1781511701762.jpg"
                    alt="Garuda Dual Custodian Vault Protection"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />
                  
                  {/* Sweep flare reflection */}
                  <div className="absolute inset-0 w-[50%] h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-125%] group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out pointer-events-none" />
                  
                  <div className="absolute bottom-4 left-4 right-4 text-left space-y-1">
                    <span className="inline-flex items-center gap-1.5 text-[8px] font-mono text-gold-primary tracking-widest font-black uppercase text-left">
                      <Shield className="w-2.5 h-2.5 animate-pulse" /> DUAL-AUTHENTICATED VAULTS
                    </span>
                    <h4 className="font-serif text-xs text-white font-semibold">
                      State-of-the-Art Biometric Security
                    </h4>
                  </div>
                </div>

                {/* Vault parameter bullets on the container box footer */}
                <div className="pt-4 px-2 text-left space-y-2 font-sans text-[10px] text-neutral-600">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-maroon-primary shrink-0" />
                    <span>Heavy grade circular physical containment shield</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-maroon-primary shrink-0" />
                    <span>24/7 CCTV recordings under dual custodian presence</span>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </section>

        {/* Section Divider */}
        <div className="max-w-md mx-auto h-[1px] bg-gradient-to-r from-transparent via-maroon-primary/25 to-transparent my-4" />

        {/* 6. Process Section (Elegant Flow badges) */}
        <section id="process" className="py-24 px-4 relative z-10 max-w-7xl mx-auto bg-neutral-100/50 rounded-2xl border border-gold-primary/10">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <span className="text-[10px] tracking-widest uppercase font-mono text-maroon-primary font-bold">
              Procedural Simplicity
            </span>
            <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-maroon-primary tracking-tight" id="process-headline">
              A Four-Step Sovereign Process
            </h2>
            <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-maroon-primary/25 to-transparent mx-auto" />
            <p className="text-neutral-600 text-sm font-sans font-normal max-w-md mx-auto">
              Our gold exchange process is deliberate, private, and takes less than thirty minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto relative text-center" id="process-steps">
            {[
              {
                step: "Step 1",
                title: "Bring Your Gold",
                desc: "Walk in with your jewelry items, scrap metals, family ornaments, or gold coins. No appointment required.",
              },
              {
                step: "Step 2",
                title: "Professional Evaluation",
                desc: "We perform automated laser spectrometer purity tests, weigh it on calibrated scales, and determine pure gram levels.",
              },
              {
                step: "Step 3",
                title: "Market Price Calculation",
                desc: "We convert physical mass straight to gold value based on the live sovereign daily index, showing full calculations.",
              },
              {
                step: "Step 4",
                title: "Instant Payment",
                desc: "Secure instant cash allocations up to legal boundaries or immediate direct RTGS/bank wire directly into your account.",
              },
            ].map((item, idx) => (
              <motion.div
                key={item.step}
                whileInView={{ opacity: [0, 1], y: [15, 0] }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="relative flex flex-col items-center p-6 bg-white border border-gold-primary/25 rounded-xl shadow-sm hover:border-maroon-primary/30 transition-all duration-300"
              >
                {/* Arrow connector for desktop layout */}
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-[25%] -right-[15%] w-[30%] h-[1px] bg-gradient-to-r from-gold-primary to-transparent pointer-events-none z-0" />
                )}

                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-maroon-primary bg-maroon-primary/5 px-3 py-1 rounded-full border border-maroon-primary/15 mb-4 z-10">
                  {item.step}
                </span>

                <h3 className="font-serif font-bold text-base text-maroon-primary tracking-wide mb-3 z-10">
                  {item.title}
                </h3>
                <p className="font-sans text-xs text-neutral-600 font-normal leading-relaxed z-10">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section Divider */}
        <div className="max-w-md mx-auto h-[1px] bg-gradient-to-r from-transparent via-maroon-primary/25 to-transparent my-4" />

        {/* 7. Statistics Section */}
        <section className="py-20 px-4 relative z-10 text-center bg-white/75 border-y border-gold-primary/20 shadow-sm rounded-xl" id="statistics-section">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-maroon-primary/15">
            {[
              {
                value: 10000,
                suffix: "+",
                label: "Satisfied Customers",
              },
              {
                value: 500,
                suffix: " Cr+",
                label: "Gold Purchased (INR)",
              },
              {
                value: 100,
                suffix: "%",
                label: "Transparent Settlements",
              },
              {
                value: 15,
                suffix: "+",
                label: "Years of Heritage Trust",
              },
            ].map((stat, idx) => (
              <div key={stat.label} className="pt-6 md:pt-0 pb-2 flex flex-col items-center justify-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-black font-mono tracking-tight text-maroon-primary mb-2">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-[10px] sm:text-xs tracking-widest font-serif text-neutral-700 uppercase font-bold">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section Divider */}
        <div className="max-w-md mx-auto h-[1px] bg-gradient-to-r from-transparent via-maroon-primary/25 to-transparent my-4" />

        {/* 8. Testimonials Section */}
        <section id="testimonials" className="py-24 px-4 relative z-10 text-center">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-[10px] tracking-widest uppercase font-mono text-maroon-primary font-bold">
              Voices of Trust
            </span>
            <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-maroon-primary tracking-tight" id="testimonials-headline">
              Client Testimonials
            </h2>
            <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-maroon-primary/25 to-transparent mx-auto" />
            <p className="text-neutral-600 text-sm font-sans font-normal max-w-sm mx-auto">
              Read how sellers from Bangalore describe their pricing appraisal and security with us.
            </p>
          </div>

          <Testimonials />
        </section>

        {/* Section Divider */}
        <div className="max-w-md mx-auto h-[1px] bg-gradient-to-r from-transparent via-maroon-primary/25 to-transparent my-4" />

        {/* 9. Contact Us Section (Dual design form) */}
        <section id="contact-section" className="py-24 px-4 relative z-10 max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-[10px] tracking-widest uppercase font-mono text-maroon-primary font-bold">
              Connect With Us
            </span>
            <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-maroon-primary tracking-tight">
              Request Your Confidential Valuation
            </h2>
            <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-maroon-primary/25 to-transparent mx-auto" />
            <p className="text-neutral-600 text-sm font-sans font-normal max-w-md mx-auto">
              Ready to convert your gold assets? Submit our confidential form for valuation locking.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Left Column: Form Content */}
            <div className="col-span-1 lg:col-span-7">
              <div className="bg-white rounded-2xl p-6 sm:p-8 md:p-10 border border-gold-primary/25 shadow-md relative">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 px-4 text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mx-auto">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h3 className="font-serif font-semibold text-2xl text-maroon-primary">
                      Valuation Intake Registered
                    </h3>
                    <p className="font-sans text-neutral-700 text-sm max-w-md mx-auto">
                      Your confidential gold request is secured. Our executive panel in Bangalore will contact you shortly to schedule an appraisal.
                    </p>
                    <div className="text-xs text-neutral-500 font-mono">
                      Security Reference Token: GRD-{Math.floor(100000 + Math.random() * 900000)}
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmitContactForm} className="space-y-6 text-left" id="contact-form">
                    {/* Locked rate notification bubble inside form */}
                    {lockedRate && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-4 bg-maroon-primary/5 rounded-lg border border-gold-primary/40 flex items-center justify-between text-xs font-sans gap-2 animate-pulse"
                      >
                        <div>
                          <strong className="text-maroon-primary font-bold block">
                            Locked Estimated Valuation:
                          </strong>
                          <span className="text-neutral-700">
                            {lockedRate.weight}g of {lockedRate.karat}K Gold purity
                          </span>
                        </div>
                        <div className="text-right font-mono font-bold text-maroon-primary text-sm bg-maroon-primary/10 px-2 py-1 rounded">
                          {new Intl.NumberFormat("en-IN", {
                            style: "currency",
                            currency: "INR",
                            maximumFractionDigits: 0,
                          }).format(lockedRate.valuation)}
                        </div>
                      </motion.div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div className="relative">
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder=" "
                          className="peer w-full bg-neutral-50/70 text-[#1F1515] font-sans text-sm rounded-lg px-4 py-3.5 border border-gold-primary/20 focus:border-maroon-primary focus:outline-none placeholder-transparent"
                          id="form-name"
                        />
                        <label className="absolute left-4 top-3.5 text-xs text-neutral-500 font-sans pointer-events-none transition-all duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:top-3.5 peer-focus:text-xs peer-focus:top-1.5 peer-focus:-translate-y-4 peer-focus:left-3 peer-focus:px-1 peer-focus:bg-white peer-focus:text-maroon-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:top-1.5 peer-not-placeholder-shown:-translate-y-4 peer-not-placeholder-shown:left-3 peer-not-placeholder-shown:px-1 peer-not-placeholder-shown:bg-white peer-not-placeholder-shown:text-maroon-primary font-semibold">
                          Full Name
                        </label>
                      </div>

                      {/* Phone Input */}
                      <div className="relative">
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder=" "
                          className="peer w-full bg-neutral-50/70 text-[#1F1515] font-sans text-sm rounded-lg px-4 py-3.5 border border-gold-primary/20 focus:border-maroon-primary focus:outline-none placeholder-transparent"
                          id="form-phone"
                        />
                        <label className="absolute left-4 top-3.5 text-xs text-neutral-500 font-sans pointer-events-none transition-all duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:top-3.5 peer-focus:text-xs peer-focus:top-1.5 peer-focus:-translate-y-4 peer-focus:left-3 peer-focus:px-1 peer-focus:bg-white peer-focus:text-maroon-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:top-1.5 peer-not-placeholder-shown:-translate-y-4 peer-not-placeholder-shown:left-3 peer-not-placeholder-shown:px-1 peer-not-placeholder-shown:bg-white peer-not-placeholder-shown:text-maroon-primary font-semibold">
                          Phone Number
                        </label>
                      </div>
                    </div>

                    {/* Email Input */}
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder=" "
                        className="peer w-full bg-neutral-50/70 text-[#1F1515] font-sans text-sm rounded-lg px-4 py-3.5 border border-gold-primary/20 focus:border-maroon-primary focus:outline-none placeholder-transparent"
                        id="form-email"
                      />
                      <label className="absolute left-4 top-3.5 text-xs text-neutral-500 font-sans pointer-events-none transition-all duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:top-3.5 peer-focus:text-xs peer-focus:top-1.5 peer-focus:-translate-y-4 peer-focus:left-3 peer-focus:px-1 peer-focus:bg-white peer-focus:text-maroon-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:top-1.5 peer-not-placeholder-shown:-translate-y-4 peer-not-placeholder-shown:left-3 peer-not-placeholder-shown:px-1 peer-not-placeholder-shown:bg-white peer-not-placeholder-shown:text-maroon-primary font-semibold">
                        Email Address
                      </label>
                    </div>

                    {/* Message Input */}
                    <div className="relative">
                      <textarea
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder=" "
                        className="peer w-full bg-neutral-50/70 text-[#1F1515] font-sans text-sm rounded-lg px-4 py-3.5 border border-gold-primary/20 focus:border-maroon-primary focus:outline-none placeholder-transparent resize-y"
                        id="form-message"
                      />
                      <label className="absolute left-4 top-3.5 text-xs text-neutral-500 font-sans pointer-events-none transition-all duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:top-3.5 peer-focus:text-xs peer-focus:top-1.5 peer-focus:-translate-y-4 peer-focus:left-3 peer-focus:px-1 peer-focus:bg-white peer-focus:text-maroon-primary peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:top-1.5 peer-not-placeholder-shown:-translate-y-4 peer-not-placeholder-shown:left-3 peer-not-placeholder-shown:px-1 peer-not-placeholder-shown:bg-white peer-not-placeholder-shown:text-maroon-primary font-semibold">
                        Asset details or message
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-maroon-primary to-maroon-dark text-gold-light border border-gold-primary/30 hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] rounded-lg font-serif font-bold text-xs tracking-widest uppercase transition-all duration-300 cursor-pointer text-center"
                      id="btn-form-submit"
                    >
                      Secure confidential request
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right Column: Corporate Location Info */}
            <div className="col-span-1 lg:col-span-5 flex flex-col justify-between space-y-8 text-left">
              <div className="space-y-6">
                <CrestLogo size="130" hideText={true} showBg={true} />
                
                <h3 className="font-serif font-bold text-2xl text-maroon-primary tracking-wide">
                  Garuda Gold Head Quarters
                </h3>
                
                <p className="font-sans text-neutral-600 text-xs font-normal leading-relaxed">
                  Every asset evaluation is held inside secure, bombproof vaults under dual-custodian surveillance. Your transaction privacy is protected down to absolute legal standards.
                </p>

                {/* Info List */}
                <div className="space-y-4 pt-4 text-xs font-sans text-neutral-800 font-semibold">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded bg-maroon-primary/10 border border-gold-primary/25 text-maroon-primary shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span>garudagoldbuyingcompany@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded bg-maroon-primary/10 border border-gold-primary/25 text-maroon-primary shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <span>+91 88848 48204</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded bg-maroon-primary/10 border border-gold-primary/25 text-maroon-primary shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <span>Bangalore, Karnataka, India</span>
                  </div>
                </div>
              </div>

              {/* Social Channels with premium hovers */}
              <div className="pt-6 border-t border-neutral-200 text-left">
                <h4 className="text-[10px] tracking-widest font-mono text-neutral-600 uppercase font-bold mb-4">
                  Secured Social Channels
                </h4>
                <div className="flex gap-4" id="social-handles">
                  {[
                    { icon: <Facebook className="w-4.5 h-4.5" />, link: "#", name: "Facebook" },
                    { icon: <Instagram className="w-4.5 h-4.5" />, link: "#", name: "Instagram" },
                    { icon: <Linkedin className="w-4.5 h-4.5" />, link: "#", name: "LinkedIn" },
                    {
                      icon: (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 448 512"
                          className="w-4.5 h-4.5 fill-current"
                        >
                          <path d="M380.9 97.1C139 362 0 432 0 432s115.1 48 335.4-86.9c0 0-48.4-1.2-83.3-24.5 0 0 102.2-22.1 146.5-70.3 0 0-51.1-6.1-80.5-34.9 0 0 98.7-25.1 113.6-76 0 0-48.3-4.1-73.6-21.7 0 0 90.1-42.3 80.5-115.3 0-1.1-51.1 27.2-121.2-5.3z" />
                        </svg>
                      ),
                      link: "https://wa.me/918884848204",
                      name: "WhatsApp",
                    },
                  ].map((soc) => (
                    <a
                      key={soc.name}
                      href={soc.link}
                      className="w-9 h-9 rounded-full border border-gold-primary/25 bg-white text-maroon-primary hover:bg-maroon-primary hover:text-white transition-all duration-500 flex items-center justify-center hover:scale-110 active:scale-95 cursor-pointer shadow-sm"
                      title={soc.name}
                      id={`social-link-${soc.name.toLowerCase()}`}
                    >
                      {soc.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Footer Section (Luxury Deep Maroon Backdrop) */}
        <footer className="bg-[#2D0A0A] pt-20 pb-10 border-t border-gold-primary/20 z-10 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 text-left">
            
            {/* Column 1 Logo details */}
            <div className="lg:col-span-5 space-y-4">
              <div className="w-16 h-16">
                <CrestLogo size="100%" hideText={true} showBg={true} />
              </div>
              <h4 className="font-serif font-black text-lg tracking-widest text-[#F9F8F6]">
                GARUDA GOLD BUYING CO.
              </h4>
              <p className="font-serif italic text-xs text-gold-primary leading-relaxed opacity-95">
                "Every Gold Speaks Something"
              </p>
              <p className="font-sans text-[#E6DFD5] text-xs font-light max-w-sm">
                A premier, licensed precious trade financial service dedicated to high-purity assays, computerized spectrometry evaluations, and instant settlement security parameters across India.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2 space-y-4 text-xs font-serif tracking-widest">
              <h4 className="text-gold-light uppercase text-xs font-bold border-b border-white/[0.05] pb-2">
                Quick Links
              </h4>
              <ul className="space-y-4 font-sans font-light text-[#E6DFD5] uppercase text-[10px]">
                <li><a href="#home" className="hover:text-gold-primary transition-colors">Home</a></li>
                <li><a href="#about-us" className="hover:text-gold-primary transition-colors font-semibold">About Us</a></li>
                <li><a href="#services" className="hover:text-gold-primary transition-colors">Services</a></li>
                <li><a href="#why-choose-us" className="hover:text-gold-primary transition-colors">Why Choose Us</a></li>
              </ul>
            </div>

            {/* Column 3: Services details */}
            <div className="lg:col-span-2 space-y-4 text-xs font-serif tracking-widest">
              <h4 className="text-gold-light uppercase text-xs font-bold border-b border-white/[0.05] pb-2">
                Our Services
              </h4>
              <ul className="space-y-4 font-sans font-light text-[#E6DFD5] text-[11px] capitalize">
                <li><a href="#services" className="hover:text-gold-primary transition-colors">Gold Appraisals</a></li>
                <li><a href="#services" className="hover:text-gold-primary transition-colors">German Spectrometry</a></li>
                <li><a href="#contact-section" className="hover:text-gold-primary transition-colors font-semibold">Immediate Settlement</a></li>
                <li><a href="#services" className="hover:text-gold-primary transition-colors">Sovereign Mint Consults</a></li>
              </ul>
            </div>

            {/* Column 4: Location details */}
            <div className="lg:col-span-3 space-y-4 text-xs font-sans">
              <h4 className="font-serif text-gold-light tracking-widest uppercase text-xs font-bold border-b border-white/[0.05] pb-2">
                Contact Details
              </h4>
              <div className="space-y-3 pt-1 text-[#E6DFD5] font-light text-[11px]">
                <p className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-gold-primary shrink-0" /> Bangalore, Karnataka, India
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-gold-primary shrink-0" /> garudagoldbuyingcompany@gmail.com
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-gold-primary shrink-0" /> +91 88848 48204
                </p>
              </div>
            </div>
          </div>

          {/* Under copyright bar */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/[0.04] mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono tracking-widest text-[#E6DFD5] opacity-80 gap-4">
            <span>© 2026 Garuda Gold Buying Company. All Rights Reserved.</span>
            <div className="flex gap-4">
              <span className="cursor-pointer hover:text-gold-primary transition-colors">PRIVACY CODE</span>
              <span>•</span>
              <span className="cursor-pointer hover:text-gold-primary transition-colors">COMPLIANCE PROTOCOLS</span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
