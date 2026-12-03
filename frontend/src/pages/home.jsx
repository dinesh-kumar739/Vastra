
import React, { useEffect, useRef, useState } from "react";

import Background from "../component/Background";
import Hero from "../component/Hero";
import Product from "./Product";
import OurPolicy from "../component/OurPolicy";
import NewLetterBox from "../component/NewLetterBox";
import Footer from "../component/Footer";
import ProductMarquee from "../component/ProductMarquee";

// Hero slides
const heroData = [
  {
    eyebrow: "THE NEW SEASON EDIT",
    text1: "Style That",
    text2: "Speaks You.",
    description:
      "Discover timeless pieces designed to make every moment feel special.",
    button: "EXPLORE COLLECTION"
  },
  {
    eyebrow: "EFFORTLESS EVERYDAY STYLE",
    text1: "Made For",
    text2: "Your Moments.",
    description:
      "Find the perfect balance of comfort, confidence and elegance.",
    button: "DISCOVER MORE"
  },
  {
    eyebrow: "THE VASTRA COLLECTION",
    text1: "A New Way",
    text2: "To Express.",
    description:
      "Explore thoughtfully selected styles for your wardrobe.",
    button: "SHOP NOW"
  },
  {
    eyebrow: "DRESS YOUR WAY",
    text1: "Own Your",
    text2: "Elegance.",
    description:
      "Your personal style deserves something extraordinary.",
    button: "VIEW COLLECTION"
  }
];

// Scroll reveal wrapper
function RevealSection({ children, className = "" }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`
        w-full
        transition-[opacity,transform]
        duration-700
        ease-out
        motion-reduce:transition-none
        ${
          isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8"
        }
        ${className}
      `}
    >
      {children}
    </section>
  );
}

function Home() {
  const [heroCount, setHeroCount] = useState(0);

  // Automatic hero slider
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroCount((prev) =>
        prev === heroData.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="relative w-full overflow-hidden bg-[#FAF9F6] pt-[68px] pb-[64px] md:pb-0">

      {/* Hero Section */}
      <section
        aria-label="Vastra featured collections"
        className="
          relative isolate w-full overflow-hidden
          min-h-[570px]
          md:min-h-[650px]
          lg:min-h-[690px]
          bg-[#182B32]
          animate-[heroEntrance_900ms_ease-out_both]
        "
      >
        <Background heroCount={heroCount} />

        <Hero
          heroCount={heroCount}
          setHeroCount={setHeroCount}
          heroData={heroData[heroCount]}
        />
      </section>

      {/* Product Marquee */}
      <RevealSection>
        <ProductMarquee />
      </RevealSection>

      {/* Featured Products */}
      <Product />

      {/* Brand Policies */}
      <RevealSection>
        <OurPolicy />
      </RevealSection>

      {/* Newsletter */}
      <RevealSection>
        <NewLetterBox />
      </RevealSection>

      {/* Footer */}
      <RevealSection>
        <Footer />
      </RevealSection>

      {/* Homepage Animations */}
      <style>{`
        @keyframes heroEntrance {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .motion-reduce\\:transition-none {
            transition: none !important;
          }

          section {
            scroll-behavior: auto;
          }
        }
      `}</style>

    </main>
  );
}

export default Home;
