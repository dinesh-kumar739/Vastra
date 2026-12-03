
import React, { useEffect, useRef, useState } from "react";
import { RiShoppingBag3Line } from "react-icons/ri";
import { TbRosetteDiscountCheck } from "react-icons/tb";
import { BiSupport } from "react-icons/bi";
import { FaArrowRight } from "react-icons/fa";

function OurPolicy() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;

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
      { threshold: 0.12 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: RiShoppingBag3Line,
      number: "01",
      title: "Easy Shopping",
      description:
        "A simple and convenient way to explore styles and find your favourites."
    },
    {
      icon: TbRosetteDiscountCheck,
      number: "02",
      title: "Curated Collection",
      description:
        "Explore a selection of clothing styles chosen for your wardrobe."
    },
    {
      icon: BiSupport,
      number: "03",
      title: "Customer Support",
      description:
        "Need assistance? Get in touch with the Vastra team for help."
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#182B32] text-[#FAF9F6] py-20 sm:py-24 md:py-28 px-5 sm:px-10"
    >

      {/* Background Decoration */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full border border-white/[0.05]" />

      <div className="absolute -bottom-40 -right-20 w-[450px] h-[450px] rounded-full border border-white/[0.05]" />

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#B77B54]/60 to-transparent" />

      <div className="relative z-10 max-w-[1400px] mx-auto">

        {/* Heading */}
        <div
          className={`text-center mb-16 md:mb-20 transition-all duration-700 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-8 h-px bg-[#D5A17C]" />

            <p className="text-[#D5A17C] text-[9px] sm:text-[10px] tracking-[0.35em]">
              THE VASTRA PROMISE
            </p>

            <span className="w-8 h-px bg-[#D5A17C]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight text-[#FAF9F6]">
            A Better
            <span className="italic text-[#D5A17C]"> Experience.</span>
          </h2>

          <p className="text-[#D8DEDC] text-sm mt-5 max-w-[510px] mx-auto leading-7">
            Thoughtful details, a curated collection and a shopping
            experience designed around you.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-7">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.number}
                style={{
                  transitionDelay: visible ? `${index * 130}ms` : "0ms"
                }}
                className={`group relative border border-white/10 bg-white/[0.025] hover:bg-white/[0.06] hover:border-[#D5A17C]/40 px-7 sm:px-9 py-10 sm:py-12 flex flex-col items-center text-center transition-all duration-700 ${
                  visible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
              >

                {/* Number */}
                <span className="absolute top-5 right-6 text-[9px] tracking-[0.2em] text-white/30">
                  {feature.number}
                </span>

                {/* Icon */}
                <div className="relative w-[76px] h-[76px] rounded-full border border-[#D5A17C]/35 flex items-center justify-center mb-7 transition-all duration-500 group-hover:border-[#D5A17C] group-hover:scale-110">
                  <div className="absolute inset-2 rounded-full bg-[#D5A17C]/[0.07] group-hover:bg-[#D5A17C]/[0.15] transition-colors duration-500" />

                  <Icon
                    size={34}
                    className="relative z-10 text-[#D5A17C] transition-transform duration-500 group-hover:-translate-y-1"
                  />
                </div>

                {/* Content */}
                <h3 className="font-serif text-xl sm:text-2xl tracking-wide text-[#FAF9F6]">
                  {feature.title}
                </h3>

                <p className="text-[#C5CECB] text-xs sm:text-sm leading-7 mt-4 max-w-[290px]">
                  {feature.description}
                </p>

                {/* Bottom Accent */}
                <span className="w-8 h-px bg-[#D5A17C]/60 mt-8 transition-all duration-500 group-hover:w-16" />

              </div>
            );
          })}

        </div>

        {/* Bottom Brand Note */}
        <div
          className={`flex items-center justify-center gap-4 mt-14 md:mt-16 transition-all duration-700 delay-300 ${
            visible
              ? "opacity-100"
              : "opacity-0"
          }`}
        >
          <span className="w-8 h-px bg-white/20" />

          <p className="text-[9px] tracking-[0.3em] text-white/50">
            MADE TO BE YOURS
          </p>

          <span className="w-8 h-px bg-white/20" />
        </div>

      </div>
    </section>
  );
}

export default OurPolicy;
