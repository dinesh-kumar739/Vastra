
import React, { useEffect, useRef, useState } from "react";
import LatestCollection from "../component/LatestCollection";
import Bestseller from "../component/Bestseller";

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`
        transition-all duration-700 ease-out
        motion-reduce:transition-none
        ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8"
        }
        ${className}
      `}
    >
      {children}
    </div>
  );
}

function Product() {
  return (
    <section className="relative w-full overflow-hidden bg-[#FAF9F6] py-16 sm:py-20 md:py-24">

      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[280px] h-[280px] rounded-full bg-[#E9E2D6]/30 blur-3xl pointer-events-none" />

      <div className="absolute bottom-20 left-0 w-[220px] h-[220px] rounded-full bg-[#B77B54]/[0.04] blur-3xl pointer-events-none" />

      <div className="relative z-10">

        {/* Editorial Introduction */}
        <Reveal>
          <div className="max-w-[1450px] mx-auto px-5 sm:px-8 lg:px-14 mb-12 md:mb-16">

            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-[#B77B54]" />

              <p className="text-[9px] sm:text-[10px] tracking-[0.3em] text-[#B77B54] font-medium">
                THE ART OF DRESSING
              </p>
            </div>

            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">

              <div>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#182B32] leading-tight">
                  Curated for
                  <span className="italic text-[#B77B54]"> your style.</span>
                </h2>

                <p className="mt-4 max-w-[520px] text-sm leading-7 text-[#777D7B]">
                  Discover thoughtfully selected pieces that bring
                  together timeless elegance and everyday expression.
                </p>
              </div>

              <div className="hidden md:block text-right">
                <p className="font-serif italic text-5xl text-[#182B32]/10">
                  V.
                </p>

                <p className="text-[9px] tracking-[0.25em] text-[#858D89]">
                  THE VASTRA EDIT
                </p>
              </div>
            </div>

            <div className="w-full h-px bg-[#E5E0D7] mt-9" />
          </div>
        </Reveal>

        {/* Latest Collection */}
        <Reveal>
          <LatestCollection />
        </Reveal>

        {/* Collection Divider */}
        <div className="max-w-[1450px] mx-auto px-5 sm:px-8 lg:px-14 my-16 md:my-24">
          <div className="flex items-center gap-5">
            <span className="flex-1 h-px bg-[#E5E0D7]" />

            <span className="font-serif italic text-xl text-[#B77B54]">
              V
            </span>

            <span className="flex-1 h-px bg-[#E5E0D7]" />
          </div>
        </div>

        {/* Bestselling Collection */}
        <Reveal>
          <Bestseller />
        </Reveal>

      </div>
    </section>
  );
}

export default Product;
