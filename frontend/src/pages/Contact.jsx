
import React from "react";
import Title from "../component/Title";
import contact from "../assets/contact.png";
import NewLetterBox from "../component/NewLetterBox";
import { FaArrowRight } from "react-icons/fa";

function Contact() {
  return (
    <main className="bg-[#FAF9F6] pt-[68px]">

      {/* Hero */}
      <section className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-14 pt-14 pb-12">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[10px] tracking-[0.35em] text-[#B77B54] mb-5">
            WE WOULD LOVE TO HEAR FROM YOU
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#182B32] leading-tight">
            Let's Start a
            <span className="block italic text-[#B77B54]">
              Conversation.
            </span>
          </h1>

          <p className="text-sm text-[#777D7B] leading-7 mt-6">
            Every great experience begins with a conversation.
            Whether you have a question about our collection or
            simply want to connect, we are here to listen.
          </p>
        </div>
      </section>

      {/* Contact Image */}
      <section className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="relative w-full h-[280px] sm:h-[400px] lg:h-[520px] overflow-hidden bg-[#E9E2D6] group">

          <img
            src={contact}
            alt="Vastra luxury fashion atelier workspace"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#182B32]/60 via-transparent to-transparent" />

          <div className="absolute bottom-8 left-7 sm:bottom-12 sm:left-12">
            <p className="text-[10px] tracking-[0.3em] text-[#E9E2D6] mb-3">
              THE VASTRA EXPERIENCE
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-white">
              Style begins with you.
            </h2>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-14 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-20">

          <div>
            <p className="text-[10px] tracking-[0.3em] text-[#B77B54] mb-5">
              GET IN TOUCH
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-[#182B32] leading-snug">
              We're here to make your experience better.
            </h2>

            <p className="text-sm text-[#777D7B] leading-8 mt-6">
              Have questions about a product, your shopping
              experience, or something else? We value every
              conversation and look forward to hearing from you.
            </p>
          </div>

          <div className="flex flex-col justify-center gap-8">

            <div className="border-b border-[#E5E0D7] pb-7">
              <p className="text-[10px] tracking-[0.25em] text-[#B77B54] mb-3">
                CUSTOMER EXPERIENCE
              </p>

              <h3 className="font-serif text-xl text-[#182B32]">
                Here for your journey
              </h3>

              <p className="text-sm text-[#777D7B] leading-7 mt-3">
                Your experience matters to us. We aim to make
                discovering and shopping with Vastra simple
                and enjoyable.
              </p>
            </div>

            <div className="border-b border-[#E5E0D7] pb-7">
              <p className="text-[10px] tracking-[0.25em] text-[#B77B54] mb-3">
                OUR COLLECTION
              </p>

              <h3 className="font-serif text-xl text-[#182B32]">
                Discover your style
              </h3>

              <p className="text-sm text-[#777D7B] leading-7 mt-3">
                Explore thoughtfully presented styles and
                find pieces that complement your wardrobe.
              </p>
            </div>

            <a
              href="/collection"
              className="inline-flex items-center gap-4 text-xs tracking-[0.2em] text-[#182B32] font-semibold hover:text-[#B77B54] transition-colors w-fit"
            >
              EXPLORE COLLECTION
              <FaArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#182B32]">
        <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-14 py-16 md:py-20">
          <NewLetterBox />
        </div>
      </section>

    </main>
  );
}

export default Contact;
