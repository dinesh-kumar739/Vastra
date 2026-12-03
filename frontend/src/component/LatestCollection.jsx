
import React, { useContext, useMemo, useEffect, useRef, useState } from "react";
import { shopDataContext } from "../context/ShopContext";
import Card from "./Card";
import Title from "./Title";

function LatestCollection() {
  const { products } = useContext(shopDataContext);

  const latestProducts = useMemo(() => {
    return Array.isArray(products) ? products.slice(0, 8) : [];
  }, [products]);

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
      { threshold: 0.08 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-14"
    >

      {/* Section Heading */}
      <div
        className={`flex flex-col items-center text-center mb-12 md:mb-14 transition-all duration-700 ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-6"
        }`}
      >
        <div className="flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-[#B77B54]" />

          <p className="text-[#B77B54] text-[9px] sm:text-[10px] tracking-[0.3em] font-medium">
            FRESH FROM VASTRA
          </p>

          <span className="w-8 h-px bg-[#B77B54]" />
        </div>

        <Title text1="LATEST" text2="ARRIVALS" />

        <p className="mt-4 text-[#777D7B] text-sm max-w-[500px] leading-7">
          Discover the latest additions to our collection,
          thoughtfully selected for your everyday style.
        </p>

        <div className="mt-7 flex items-center gap-3">
          <span className="font-serif italic text-2xl text-[#B77B54]">
            01
          </span>

          <span className="w-12 h-px bg-[#D8D2C8]" />

          <span className="text-[9px] tracking-[0.25em] text-[#858D89]">
            THE NEW COLLECTION
          </span>
        </div>
      </div>

      {/* Products */}
      {latestProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-6 lg:gap-x-8 gap-y-9 sm:gap-y-12">
          {latestProducts.map((item, index) => (
            <div
              key={item._id}
              className={`transition-all duration-700 ease-out ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: visible ? `${index * 90}ms` : "0ms"
              }}
            >
              <Card
                name={item.name}
                image={item.image1}
                id={item._id}
                price={item.price}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="border border-[#E5E0D7] bg-white/60 py-16 sm:py-20 text-center">
          <p className="font-serif text-2xl sm:text-3xl text-[#182B32]">
            Something beautiful is coming.
          </p>

          <p className="mt-3 text-xs sm:text-sm text-[#858D89]">
            New arrivals are being prepared for you.
          </p>

          <span className="block w-10 h-px bg-[#B77B54] mx-auto mt-7" />
        </div>
      )}

    </section>
  );
}

export default LatestCollection;
