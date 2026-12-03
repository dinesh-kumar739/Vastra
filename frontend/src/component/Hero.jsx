
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight
} from "react-icons/fa";

function Hero({ heroData, heroCount, setHeroCount }) {
  const navigate = useNavigate();
  const totalSlides = 4;

  const [animateText, setAnimateText] = useState(true);

  useEffect(() => {
    setAnimateText(false);

    const frame = requestAnimationFrame(() => {
      setAnimateText(true);
    });

    return () => cancelAnimationFrame(frame);
  }, [heroCount]);

  const goToSlide = (index) => {
    setHeroCount((index + totalSlides) % totalSlides);
  };

  return (
    <div className="relative z-10 min-h-[570px] md:min-h-[650px] lg:min-h-[690px] max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20 flex items-center">

      {/* Hero Content */}
      <div className="max-w-[780px] w-full pt-6 pb-16 md:pb-10">

        <div
          className={`transition-all duration-700 ease-out ${
            animateText
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-6">
            <span className="w-9 h-px bg-[#D5A17C]" />

            <p className="text-[#D5A17C] text-[10px] sm:text-xs tracking-[0.35em] font-medium">
              {heroData.eyebrow}
            </p>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-[#FAF9F6] text-[46px] sm:text-6xl md:text-7xl lg:text-[88px] leading-[1.08] tracking-tight">
            {heroData.text1}
            <br />

            <span className="italic text-[#D5A17C]">
              {heroData.text2}
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 md:mt-7 max-w-[440px] text-[#F0EDE7] text-sm sm:text-base leading-7 tracking-wide">
            {heroData.description}
          </p>

          {/* CTA */}
          <button
            type="button"
            onClick={() => navigate("/collection")}
            className="group mt-9 md:mt-10 inline-flex items-center gap-6 bg-[#FAF9F6] text-[#182B32] px-7 sm:px-9 py-4 sm:py-[18px] text-[10px] sm:text-xs tracking-[0.2em] font-semibold transition-all duration-300 hover:bg-[#B77B54] hover:text-white hover:gap-9 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D5A17C]"
          >
            {heroData.button}

            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Slider Controls */}
        <div className="flex flex-wrap items-center gap-5 sm:gap-7 mt-14 md:mt-16">

          {/* Previous */}
          <button
            type="button"
            onClick={() => goToSlide(heroCount - 1)}
            aria-label="Previous slide"
            className="w-9 h-9 border border-white/30 text-white/80 flex items-center justify-center hover:bg-white hover:text-[#182B32] transition-all duration-300"
          >
            <FaChevronLeft size={11} />
          </button>

          {/* Slide Indicators */}
          <div className="flex items-center gap-3 sm:gap-4">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={heroCount === index ? "true" : undefined}
                onClick={() => goToSlide(index)}
                className="group h-6 flex items-center"
              >
                <span
                  className={`block h-[2px] transition-all duration-500 ${
                    heroCount === index
                      ? "w-10 sm:w-12 bg-[#D5A17C]"
                      : "w-5 sm:w-6 bg-white/40 group-hover:bg-white"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Next */}
          <button
            type="button"
            onClick={() => goToSlide(heroCount + 1)}
            aria-label="Next slide"
            className="w-9 h-9 border border-white/30 text-white/80 flex items-center justify-center hover:bg-white hover:text-[#182B32] transition-all duration-300"
          >
            <FaChevronRight size={11} />
          </button>

          {/* Slide Number */}
          <span className="text-[#FAF9F6] text-[10px] sm:text-xs tracking-[0.2em] tabular-nums">
            <span className="text-[#D5A17C]">
              0{heroCount + 1}
            </span>
            <span className="mx-2 text-white/40">/</span>
            0{totalSlides}
          </span>
        </div>
      </div>

      {/* Bottom Editorial Label */}
      <div className="absolute bottom-7 right-6 sm:right-12 lg:right-20 hidden sm:flex items-center gap-3">
        <span className="w-8 h-px bg-[#D5A17C]/70" />

        <p className="text-[9px] tracking-[0.3em] text-white/70">
          VASTRA — EST. IN STYLE
        </p>
      </div>
    </div>
  );
}

export default Hero;
