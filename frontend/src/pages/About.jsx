
import React from "react";
import { useNavigate } from "react-router-dom";
import about from "../assets/about.png";
import NewLetterBox from "../component/NewLetterBox";
import { FaArrowRight, FaCheck } from "react-icons/fa";

function About() {
  const navigate = useNavigate();

  const features = [
    {
      number: "01",
      title: "Thoughtful Style",
      description:
        "Discover everyday essentials and contemporary styles that bring simplicity and personality to your wardrobe."
    },
    {
      number: "02",
      title: "Shopping Made Simple",
      description:
        "Explore our collections through a clean, intuitive shopping experience designed around your convenience."
    },
    {
      number: "03",
      title: "Your Individuality",
      description:
        "We believe fashion is a personal expression. Find pieces that reflect your taste, confidence and identity."
    }
  ];

  return (
    <main className="bg-[#FAF9F6] pt-[68px] overflow-hidden">

      {/* Hero Section */}
      <section className="relative bg-[#182B32] text-[#FAF9F6] px-5 sm:px-8 lg:px-14 py-20 md:py-28">
        <div className="max-w-[1450px] mx-auto text-center">
          <p className="text-[10px] tracking-[0.4em] text-[#B77B54] mb-7">
            THE STORY OF VASTRA
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl leading-tight">
            More than fashion.
            <span className="block italic text-[#D2A17F] mt-2">
              A way of expression.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base leading-8 text-[#D2D9D6] mt-8">
            We believe what you wear is a reflection of who you are.
            Vastra brings together modern style, simplicity and
            individuality in one place.
          </p>

          <button
            onClick={() => navigate("/collection")}
            className="mt-10 inline-flex items-center gap-4 border border-[#B77B54] px-9 py-4 text-[10px] tracking-[0.25em] text-[#FAF9F6] hover:bg-[#B77B54] transition-colors"
          >
            EXPLORE OUR COLLECTION
            <FaArrowRight />
          </button>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-px bg-[#B77B54]/50" />
      </section>

      {/* Brand Story */}
      <section className="max-w-[1450px] mx-auto px-5 sm:px-8 lg:px-14 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Image */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-28 h-28 border border-[#B77B54]" />

            <div className="relative z-10 bg-[#E9E2D6] overflow-hidden">
              <img
                src={about}
                alt="Vastra brand story"
                className="w-full aspect-[5/4] lg:aspect-[4/5] object-cover"
              />
            </div>

            <div className="absolute -bottom-4 -right-4 w-28 h-28 border border-[#B77B54]" />
          </div>

          {/* Text */}
          <div className="flex flex-col">
            <p className="text-[10px] tracking-[0.35em] text-[#B77B54] mb-5">
              WHO WE ARE
            </p>

            <h2 className="font-serif text-4xl sm:text-5xl text-[#182B32] leading-tight">
              Designed around
              <span className="block italic text-[#B77B54]">
                your everyday.
              </span>
            </h2>

            <div className="w-14 h-[2px] bg-[#B77B54] mt-7 mb-8" />

            <p className="text-sm leading-8 text-[#626B68]">
              VASTRA is a modern clothing destination built for
              individuals who value both style and simplicity.
              Our aim is to make fashion accessible without
              compromising on comfort, design or affordability.
            </p>

            <p className="text-sm leading-8 text-[#626B68] mt-5">
              We bring together everyday essentials and
              contemporary pieces that fit naturally into
              modern lifestyles. From casual wear to versatile
              styles, our collection is designed to give you
              room to express yourself.
            </p>

            <p className="text-sm leading-8 text-[#626B68] mt-5">
              We believe clothing is more than appearance.
              It is an expression of confidence, personality
              and individuality. That belief is at the heart
              of everything we want Vastra to represent.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-[#E9E2D6] py-20 md:py-28 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1050px] mx-auto text-center">
          <p className="text-[10px] tracking-[0.35em] text-[#B77B54] mb-6">
            WHAT WE BELIEVE IN
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#182B32]">
            Our Mission
          </h2>

          <div className="w-14 h-[2px] bg-[#B77B54] mx-auto mt-7 mb-9" />

          <p className="font-serif text-xl sm:text-2xl leading-relaxed text-[#34464A]">
            To make everyday fashion a more personal experience
            by bringing together comfort, style and simplicity.
          </p>

          <p className="text-sm leading-8 text-[#626B68] max-w-3xl mx-auto mt-7">
            At Vastra, we want to empower individuals to express
            themselves confidently through thoughtfully selected
            apparel. We believe in building a brand around
            simplicity, evolving styles and a shopping experience
            that puts the customer first.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-[1450px] mx-auto px-5 sm:px-8 lg:px-14 py-20 md:py-28">

        <div className="text-center mb-14">
          <p className="text-[10px] tracking-[0.35em] text-[#B77B54] mb-5">
            THE VASTRA DIFFERENCE
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl text-[#182B32]">
            Why Choose Vastra
          </h2>

          <p className="text-sm text-[#777D7B] mt-5 max-w-xl mx-auto leading-7">
            A modern approach to fashion, built around the
            things that matter to you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="group bg-white border border-[#E5E0D7] p-8 sm:p-10 min-h-[280px] flex flex-col justify-between hover:bg-[#182B32] transition-colors duration-500"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-3xl text-[#B77B54]">
                  {feature.number}
                </span>

                <FaCheck className="text-[#B77B54]" />
              </div>

              <div className="mt-12">
                <h3 className="font-serif text-2xl text-[#182B32] group-hover:text-[#FAF9F6] transition-colors">
                  {feature.title}
                </h3>

                <p className="text-sm leading-7 text-[#777D7B] group-hover:text-[#D2D9D6] mt-4 transition-colors">
                  {feature.description}
                </p>
              </div>

              <div className="w-10 h-[2px] bg-[#B77B54] mt-8 group-hover:w-16 transition-all duration-500" />
            </div>
          ))}
        </div>
      </section>

      {/* Closing Banner */}
      <section className="bg-[#182B32] px-5 sm:px-8 lg:px-14 py-16 md:py-20">
        <div className="max-w-[1100px] mx-auto text-center">
          <p className="text-[10px] tracking-[0.35em] text-[#B77B54] mb-5">
            YOUR STYLE, YOUR STORY
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#FAF9F6] leading-tight">
            Find pieces that feel like you.
          </h2>

          <button
            onClick={() => navigate("/collection")}
            className="mt-9 inline-flex items-center gap-4 bg-[#B77B54] text-white px-9 py-4 text-[10px] tracking-[0.2em] hover:bg-[#FAF9F6] hover:text-[#182B32] transition-colors"
          >
            DISCOVER VASTRA
            <FaArrowRight />
          </button>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#FAF9F6] py-12">
        <NewLetterBox />
      </section>

    </main>
  );
}

export default About;
