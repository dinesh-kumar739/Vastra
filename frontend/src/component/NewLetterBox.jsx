
import React, { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaEnvelope } from "react-icons/fa";

function NewLetterBox() {
  const [email, setEmail] = useState("");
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
      { threshold: 0.15 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Newsletter API connect hone ke baad subscription handle hoga.
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#E9E2D6] py-20 sm:py-24 md:py-28 px-5"
    >

      {/* Decorative Background */}
      <div className="absolute -top-28 -right-20 w-72 h-72 rounded-full border border-[#182B32]/[0.07]" />

      <div className="absolute -bottom-40 -left-24 w-96 h-96 rounded-full border border-[#182B32]/[0.07]" />

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#B77B54]/50 to-transparent" />

      <div
        className={`relative z-10 max-w-[850px] mx-auto text-center transition-all duration-1000 ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8"
        }`}
      >

        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="w-8 h-px bg-[#B77B54]" />

          <p className="text-[#B77B54] text-[9px] sm:text-[10px] tracking-[0.35em]">
            STAY IN THE KNOW
          </p>

          <span className="w-8 h-px bg-[#B77B54]" />
        </div>

        {/* Heading */}
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[60px] text-[#182B32] leading-[1.15]">
          A little more
          <span className="italic text-[#B77B54]"> Vastra </span>
          <span className="block sm:inline">in your inbox.</span>
        </h2>

        {/* Description */}
        <p className="mt-6 text-xs sm:text-sm text-[#626B68] leading-7 max-w-[510px] mx-auto">
          Stay connected with the latest collections, style inspiration
          and updates from Vastra.
        </p>

        {/* Newsletter Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 max-w-[570px] mx-auto"
        >
          <div className="flex flex-col sm:flex-row gap-3">

            <div className="relative flex-1 min-w-0 group">
              <FaEnvelope
                className="absolute left-5 top-1/2 -translate-y-1/2 text-[#A49A8E] group-focus-within:text-[#B77B54] transition-colors"
                size={14}
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                aria-label="Email address"
                className="w-full h-[56px] bg-[#FAF9F6] border border-[#D4C8B8] pl-12 pr-5 text-sm text-[#182B32] placeholder:text-[#A49A8E] outline-none focus:border-[#B77B54] focus:ring-1 focus:ring-[#B77B54]/20 transition-all duration-300"
              />
            </div>

            <button
              type="submit"
              className="group min-h-[56px] bg-[#182B32] text-[#FAF9F6] px-8 flex items-center justify-center gap-4 text-[10px] tracking-[0.2em] hover:bg-[#B77B54] transition-all duration-300"
            >
              SUBSCRIBE

              <FaArrowRight
                size={12}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

          </div>
        </form>

        {/* Footer Note */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <span className="w-1 h-1 rounded-full bg-[#B77B54]" />

          <p className="text-[9px] sm:text-[10px] text-[#777D7B] tracking-[0.12em]">
            STAY INSPIRED. UNSUBSCRIBE WHENEVER YOU WISH.
          </p>

          <span className="w-1 h-1 rounded-full bg-[#B77B54]" />
        </div>

        {/* Bottom Decoration */}
        <div className="mt-12 flex items-center justify-center">
          <span className="w-12 h-px bg-[#B77B54]/40" />
          <span className="mx-3 font-serif italic text-sm text-[#B77B54]">
            V
          </span>
          <span className="w-12 h-px bg-[#B77B54]/40" />
        </div>

      </div>
    </section>
  );
}

export default NewLetterBox;
