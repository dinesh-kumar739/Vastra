
import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/Vastra.png";
import {
  FaInstagram,
  FaFacebookF,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const exploreLinks = [
    { label: "Home", path: "/" },
    { label: "Collections", path: "/collection" },
    { label: "About Vastra", path: "/about" },
    { label: "Contact", path: "/contact" }
  ];

  const accountLinks = [
    { label: "Sign In", path: "/signup" },
    { label: "Create Account", path: "/registration" },
    { label: "My Orders", path: "/order" },
    { label: "Shopping Cart", path: "/cart" }
  ];

  const renderLinks = (links) => (
    <ul className="flex flex-col gap-4">
      {links.map((link) => (
        <li key={link.path}>
          <button
            onClick={() => navigate(link.path)}
            className="group flex items-center gap-2 text-sm text-[#C5CECB] hover:text-[#D5A17C] transition-colors duration-300"
          >
            <span className="w-0 h-px bg-[#D5A17C] group-hover:w-4 transition-all duration-300" />
            {link.label}
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <footer className="relative overflow-hidden bg-[#182B32] text-[#FAF9F6] px-6 sm:px-10 lg:px-16 pt-16 sm:pt-20 pb-24 md:pb-8">

      {/* Decorative Background */}
      <div className="absolute -right-40 -top-40 w-[450px] h-[450px] rounded-full border border-white/[0.035] pointer-events-none" />

      <div className="relative z-10 max-w-[1500px] mx-auto">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 pb-14 md:pb-16 border-b border-[#FAF9F6]/15">

          {/* Brand */}
          <div className="lg:col-span-2">

            <button
              type="button"
              onClick={() => navigate("/")}
              aria-label="Go to Vastra homepage"
              className="flex items-center gap-3 group"
            >
              <img
                src={logo}
                alt="Vastra logo"
                className="w-11 h-11 object-contain transition-transform duration-500 group-hover:rotate-[-5deg] group-hover:scale-105"
              />

              <span className="font-serif text-2xl sm:text-3xl tracking-[0.18em]">
                ASTRA
              </span>
            </button>

            <p className="mt-7 max-w-[390px] text-sm leading-8 text-[#C5CECB]">
              Discover a world of effortless style with Vastra.
              Explore our clothing collections and find pieces
              that express your individuality.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-8">

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#D5A17C] hover:bg-[#D5A17C] hover:text-[#182B32] hover:border-[#D5A17C] hover:-translate-y-1 transition-all duration-300"
              >
                <FaInstagram size={17} />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#D5A17C] hover:bg-[#D5A17C] hover:text-[#182B32] hover:border-[#D5A17C] hover:-translate-y-1 transition-all duration-300"
              >
                <FaFacebookF size={15} />
              </a>

            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-[#D5A17C] text-[10px] tracking-[0.25em] mb-7">
              EXPLORE
            </h3>

            {renderLinks(exploreLinks)}
          </div>

          {/* Account */}
          <div>
            <h3 className="text-[#D5A17C] text-[10px] tracking-[0.25em] mb-7">
              YOUR ACCOUNT
            </h3>

            {renderLinks(accountLinks)}
          </div>

        </div>

        {/* Brand Statement */}
        <div className="py-8 border-b border-[#FAF9F6]/10 flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="font-serif italic text-lg sm:text-xl text-[#D5A17C]/90">
            Style is a way to say who you are.
          </p>

          <span className="text-[9px] tracking-[0.3em] text-white/35">
            THE VASTRA EDIT
          </span>

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-7">

          <p className="text-[9px] sm:text-[10px] tracking-[0.12em] text-[#AEBBB7] text-center">
            © {new Date().getFullYear()} VASTRA. ALL RIGHTS RESERVED.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">

            <a
              href="https://vastra-admin-tau.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[9px] tracking-[0.2em] text-[#D5A17C]/70 transition-colors duration-300 hover:text-[#D5A17C]"
            >
              ADMIN PORTAL ↗
            </a>

            <button
              onClick={scrollToTop}
              className="group flex items-center gap-3 text-[9px] tracking-[0.2em] text-[#D5A17C] hover:text-white transition-colors duration-300"
            >
              BACK TO TOP

              <span className="w-8 h-8 rounded-full border border-[#D5A17C]/40 flex items-center justify-center group-hover:bg-[#D5A17C] group-hover:text-[#182B32] transition-all duration-300">
                <FaArrowUp size={11} />
              </span>
            </button>

          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
