
import React from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/vastra-Logo.png";
import heroImage from "../assets/intro hero.png";
import aboutImage from "../assets/about (2).png";

function Intro() {
  const navigate = useNavigate();

  const features = [
    {
      number: "01",
      title: "Discover Your Style",
      description:
        "Explore clothing collections designed to help you express your personal style.",
    },
    {
      number: "02",
      title: "Effortless Shopping",
      description:
        "Discover products, explore details and add your favourites to your cart with ease.",
    },
    {
      number: "03",
      title: "A Seamless Experience",
      description:
        "From browsing to placing your order, enjoy a smooth and convenient shopping journey.",
    },
  ];

  const shoppingSteps = [
    ["01", "Explore", "Browse clothing and discover styles you love."],
    ["02", "Choose", "Find product details and select your favourites."],
    ["03", "Add to Cart", "Keep your selected products together."],
    ["04", "Order", "Proceed to checkout and place your order."],
  ];

  return (
    <main className="w-full overflow-hidden bg-[#FAF9F6] text-[#252525]">

      {/* NAVBAR */}
      <nav className="absolute left-0 top-0 z-30 flex w-full items-center justify-between px-5 py-5 sm:px-10 lg:px-16">
        <img
          src={Logo}
          alt="Vastra"
          className="w-28 sm:w-32 brightness-0 invert"
        />

        <button
          onClick={() => navigate("/signup")}
          className="border border-white/70 px-6 py-3 text-[10px] font-medium tracking-[0.2em] text-white transition duration-300 hover:bg-[#FAF9F6] hover:text-[#182B32]"
        >
          SIGN IN
        </button>
      </nav>

      {/* HERO */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-[#182B32] px-6 py-32 text-[#FAF9F6] sm:min-h-screen">

        <img
          src={heroImage}
          alt="Vastra luxury fashion collection"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101E23]/90 via-[#182B32]/65 to-[#182B32]/15" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#101E23]/55 via-transparent to-[#101E23]/25" />

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-2 sm:px-8 lg:px-14">
          <div className="max-w-2xl">

            <div className="mb-10 inline-flex items-center border border-white/25 bg-white/10 p-3 backdrop-blur-sm">
              <img
                src={Logo}
                alt="Vastra luxury fashion brand"
                className="w-36 brightness-0 invert sm:w-44"
              />
            </div>

            <p className="mb-6 text-[10px] tracking-[0.4em] text-[#D5B49A] sm:text-xs">
              THE ART OF DRESSING
            </p>

            <h1 className="font-serif text-5xl leading-[1.12] sm:text-6xl lg:text-8xl">
              Elegance in
              <span className="mt-2 block italic text-[#D5B49A]">
                Every Thread.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-sm leading-8 text-white/80 sm:text-base">
              Discover a world of fashion where personal style
              meets timeless elegance. Find pieces that make
              every moment feel special.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <button
                onClick={() => navigate("/collection")}
                className="group inline-flex items-center gap-6 border border-[#B77B54] bg-[#B77B54] px-8 py-4 text-[10px] font-semibold tracking-[0.22em] text-[#182B32] transition duration-500 hover:bg-transparent hover:text-white"
              >
                EXPLORE COLLECTION
                <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </button>

              <button
                onClick={() => navigate("/signup")}
                className="border-b border-white/60 pb-2 text-[10px] tracking-[0.2em] text-white transition hover:border-[#D5B49A] hover:text-[#D5B49A]"
              >
                CREATE AN ACCOUNT
              </button>
            </div>

            <p className="mt-12 text-[9px] tracking-[0.3em] text-white/50">
              YOUR STYLE. YOUR STATEMENT.
            </p>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 z-10 hidden items-center gap-4 text-[9px] tracking-[0.3em] text-white/60 sm:flex">
          <span className="h-px w-12 bg-white/50" />
          DISCOVER VASTRA
        </div>
      </section>

      {/* ABOUT VASTRA */}
      <section className="px-6 py-24 sm:px-12 lg:px-24 lg:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">

          <div>
            <p className="mb-5 text-[10px] tracking-[0.3em] text-[#B77B54]">
              ABOUT VASTRA
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#182B32] sm:text-5xl">
              More Than Fashion.
              <span className="block italic text-[#B77B54]">
                A Way to Express.
              </span>
            </h2>

            <div className="my-7 h-px w-16 bg-[#B77B54]" />

            <p className="text-sm leading-8 text-[#666666]">
              Vastra is a clothing destination created for people
              who believe that what you wear is an expression of
              who you are.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#666666]">
              We bring fashion discovery and online shopping
              together in one place, helping you explore styles,
              discover your favourites and make them a part of
              your wardrobe.
            </p>

            <p className="mt-6 font-serif text-lg italic text-[#182B32]">
              Wear your confidence. Define your elegance.
            </p>

            <button
              onClick={() => navigate("/collection")}
              className="group mt-8 inline-flex items-center gap-4 border-b border-[#B77B54] pb-2 text-[10px] font-semibold tracking-[0.2em] text-[#182B32] transition hover:text-[#B77B54]"
            >
              EXPLORE OUR COLLECTION
              <span className="transition-transform group-hover:translate-x-2">
                →
              </span>
            </button>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border border-[#B77B54]/40" />

            <img
              src={aboutImage}
              alt="Vastra fashion atelier"
              className="relative h-[380px] w-full object-cover sm:h-[480px]"
              loading="lazy"
            />

            <div className="absolute bottom-0 left-0 bg-[#182B32] px-6 py-4 text-[#FAF9F6]">
              <p className="text-[9px] tracking-[0.3em] text-[#D5B49A]">
                THE VASTRA EDIT
              </p>
              <p className="mt-1 font-serif text-xl">
                Made for your expression.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* DISCOVER SECTION */}
      <section className="bg-[#E9E2D6] px-6 py-24 sm:px-12 lg:px-24 lg:py-28">
        <div className="mx-auto max-w-6xl text-center">

          <p className="mb-4 text-[10px] tracking-[0.3em] text-[#B77B54]">
            THE VASTRA EXPERIENCE
          </p>

          <h2 className="font-serif text-4xl text-[#182B32] sm:text-5xl">
            Discover. Choose. Express.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#666666]">
            Everything you need for a convenient and enjoyable
            clothing shopping experience.
          </p>

          <div className="mt-16 grid gap-12 text-left md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="group border-t border-[#B77B54]/50 pt-7 transition duration-500 hover:-translate-y-2"
              >
                <span className="font-serif text-3xl text-[#B77B54]">
                  {feature.number}
                </span>

                <h3 className="mt-5 font-serif text-2xl text-[#182B32]">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#666666]">
                  {feature.description}
                </p>

                <div className="mt-7 h-px w-0 bg-[#B77B54] transition-all duration-500 group-hover:w-16" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHOPPING EXPERIENCE */}
      <section className="bg-[#FAF9F6] px-6 py-24 sm:px-12 lg:px-24 lg:py-28">
        <div className="mx-auto max-w-6xl">

          <div className="mb-14 text-center">
            <p className="mb-4 text-[10px] tracking-[0.3em] text-[#B77B54]">
              SIMPLE & CONVENIENT
            </p>

            <h2 className="font-serif text-4xl text-[#182B32] sm:text-5xl">
              Shopping, Made Effortless.
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {shoppingSteps.map(([number, title, description]) => (
              <div
                key={number}
                className="group border border-[#182B32]/10 bg-white p-7 transition duration-500 hover:-translate-y-2 hover:shadow-xl"
              >
                <span className="text-[10px] tracking-[0.2em] text-[#B77B54]">
                  STEP {number}
                </span>

                <h3 className="mt-6 font-serif text-2xl text-[#182B32]">
                  {title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#777777]">
                  {description}
                </p>

                <div className="mt-8 h-px w-8 bg-[#B77B54] transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#182B32] px-6 py-28 text-center text-[#FAF9F6]">

        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#B77B54]/10 blur-[100px]" />

        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#66858A]/15 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-3xl">

          <p className="mb-5 text-[10px] tracking-[0.35em] text-[#D5B49A]">
            YOUR JOURNEY STARTS HERE
          </p>

          <h2 className="font-serif text-4xl leading-tight sm:text-6xl">
            Make Every Outfit
            <span className="block italic text-[#D5B49A]">
              Count.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/65">
            Step into the world of Vastra and discover a shopping
            experience built around your style.
          </p>

          <button
            onClick={() => navigate("/signup")}
            className="mt-10 border border-[#B77B54] bg-[#B77B54] px-10 py-4 text-[10px] font-semibold tracking-[0.25em] text-[#182B32] transition duration-300 hover:bg-transparent hover:text-white"
          >
            GET STARTED →
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#101E23] px-6 py-9 text-center text-[#E9E2D6]/50">

        <img
          src={Logo}
          alt="Vastra"
          className="mx-auto w-28 brightness-0 invert"
        />

        <p className="mt-4 text-[9px] tracking-[0.3em]">
          ELEGANCE IN EVERY THREAD.
        </p>

        <div className="mx-auto my-6 h-px max-w-xs bg-white/10" />

        <p className="text-xs">
          © {new Date().getFullYear()} Vastra. All rights reserved.
        </p>

        <a
          href="https://vastra-admin-tau.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block text-[9px] font-medium tracking-[0.22em] text-[#D5B49A]/70 transition-colors duration-300 hover:text-[#D5B49A]"
        >
          ADMIN PORTAL ↗
        </a>

      </footer>

    </main>
  );
}

export default Intro;
