
import React, {
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";

import Title from "./Title";
import { shopDataContext } from "../context/ShopContext";
import Card from "./Card";

function Bestseller() {
  const { products } = useContext(shopDataContext);

  const bestseller = useMemo(() => {
    if (!Array.isArray(products)) return [];

    return products
      .filter((item) => item.bestseller)
      .slice(0, 4);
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
      {
        threshold: 0.08,
        rootMargin: "0px 0px -25px 0px"
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-14"
    >

      {/* Editorial Heading */}
      <div
        className={`relative overflow-hidden bg-[#182B32] px-6 sm:px-10 md:px-14 py-10 sm:py-12 mb-10 md:mb-14 transition-all duration-700 ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-6"
        }`}
      >

        {/* Decorative Elements */}
        <div className="absolute -right-10 -top-20 w-64 h-64 rounded-full border border-white/[0.07]" />
        <div className="absolute -right-2 -top-12 w-48 h-48 rounded-full border border-white/[0.07]" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-end md:justify-between gap-7">

          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-[#D5A17C]" />

              <p className="text-[#D5A17C] text-[9px] sm:text-[10px] tracking-[0.3em]">
                SELECTED FOR YOU
              </p>
            </div>

            <div className="[&_h2]:!text-[#FAF9F6] [&_span]:!text-[#D5A17C]">
              <Title text1="MOST" text2="LOVED" />
            </div>

            <p className="mt-4 text-[#E9E2D6]/75 text-xs sm:text-sm max-w-[450px] leading-7">
              Discover the pieces that stand out in our collection.
              Timeless selections made for your everyday expression.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-serif italic text-5xl sm:text-6xl text-white/[0.12]">
              V.
            </span>

            <div>
              <p className="text-[#D5A17C] text-[9px] tracking-[0.25em]">
                VASTRA EDIT
              </p>

              <p className="text-white/60 text-[9px] tracking-[0.15em] mt-1">
                THE BEST OF OUR COLLECTION
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Bestseller Products */}
      {bestseller.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-6 lg:gap-x-8 gap-y-9 sm:gap-y-12">
          {bestseller.map((item, index) => (
            <div
              key={item._id}
              className={`transition-all duration-700 ease-out ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: visible ? `${index * 110}ms` : "0ms"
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
        <div className="border border-[#E5E0D7] bg-white/60 py-14 sm:py-16 text-center">
          <p className="font-serif text-2xl sm:text-3xl text-[#182B32]">
            A collection worth discovering.
          </p>

          <p className="mt-3 text-xs sm:text-sm text-[#858D89]">
            Our featured pieces will appear here soon.
          </p>

          <span className="block w-10 h-px bg-[#B77B54] mx-auto mt-7" />
        </div>
      )}

      {/* Bottom Editorial Note */}
      {bestseller.length > 0 && (
        <div className="mt-10 flex items-center justify-center gap-4">
          <span className="w-10 h-px bg-[#D8D2C8]" />

          <p className="text-[9px] tracking-[0.25em] text-[#858D89]">
            HANDPICKED FOR YOUR WARDROBE
          </p>

          <span className="w-10 h-px bg-[#D8D2C8]" />
        </div>
      )}

    </section>
  );
}

export default Bestseller;
