
import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import logo from "../assets/vastra-Logo.png";

import { userDataContext } from "../context/UserContext";
import { authDataContext } from "../context/AuthContext";
import { shopDataContext } from "../context/ShopContext";

import {
  IoSearchOutline,
  IoCloseOutline,
  IoPersonOutline,
  IoBagHandleOutline,
  IoHomeOutline,
  IoGridOutline,
  IoCallOutline,
} from "react-icons/io5";

function Nav() {
  const { getCurrentUser, userData } = useContext(userDataContext);
  const { serverUrl } = useContext(authDataContext);

  const {
    showSearch,
    setShowSearch,
    search,
    setSearch,
    getCartCount
  } = useContext(shopDataContext);

  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post(
        serverUrl + "/api/auth/logout",
        {},
        { withCredentials: true }
      );

      await getCurrentUser();
      setShowProfile(false);
      navigate("/signup");
    } catch (error) {
      console.log(error);
    }
  };

  const goTo = (path) => {
    navigate(path);
    setShowProfile(false);
  };

  return (
    <>
      {/* Desktop & Top Navbar */}
      <header className="fixed top-0 left-0 w-full h-[68px] z-50 bg-[#FAF9F6] border-b border-[#182B32]/[0.08] shadow-[0_4px_24px_rgba(24,43,50,0.045)] transition-all duration-300">

        <div className="max-w-[1600px] h-full mx-auto px-4 sm:px-6 md:px-8 lg:px-8 flex items-center justify-between">

          {/* Logo */}
          <button
            type="button"
            onClick={() => goTo("/")}
            aria-label="VASTRA Home"
            className="flex items-center shrink-0 transition-opacity duration-300 hover:opacity-75"
          >
            <img
              src={logo}
              alt="VASTRA"
              className="w-[88px] sm:w-[96px] md:w-[100px] h-auto object-contain drop-shadow-[0_0_6px_rgba(183,123,84,0.35)]"
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-7 lg:gap-10 text-[11px] lg:text-[12px] tracking-[0.16em] font-medium text-[#182B32]">

              <li>
                <button
                  onClick={() => goTo("/")}
                  className="relative py-2 hover:text-[#B77B54] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-[#B77B54] hover:after:w-full after:transition-all after:duration-300"
                >
                  HOME
                </button>
              </li>

              <li>
                <button
                  onClick={() => goTo("/collection")}
                  className="relative py-2 hover:text-[#B77B54] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-[#B77B54] hover:after:w-full after:transition-all after:duration-300"
                >
                  COLLECTIONS
                </button>
              </li>

              <li>
                <button
                  onClick={() => goTo("/about")}
                  className="relative py-2 hover:text-[#B77B54] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-[#B77B54] hover:after:w-full after:transition-all after:duration-300"
                >
                  ABOUT
                </button>
              </li>

              <li>
                <button
                  onClick={() => goTo("/contact")}
                  className="relative py-2 hover:text-[#B77B54] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-[#B77B54] hover:after:w-full after:transition-all after:duration-300"
                >
                  CONTACT
                </button>
              </li>

            </ul>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4 sm:gap-5 md:gap-6 text-[#182B32]">

            {/* Search */}
            <button
              type="button"
              onClick={() => {
                if (showSearch) {
                  setShowSearch(false);
                  setSearch("");
                } else {
                  setShowSearch(true);
                  navigate("/collection");
                }
              }}
              aria-label="Search products"
              className="flex items-center justify-center hover:text-[#B77B54] transition-all duration-300"
            >
              {showSearch ? (
                <IoCloseOutline size={23} />
              ) : (
                <IoSearchOutline size={21} />
              )}
            </button>

            {/* Profile */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowProfile((prev) => !prev)}
                aria-label="Profile"
                aria-expanded={showProfile}
                className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 ${
                  showProfile
                    ? "bg-[#182B32] text-[#FAF9F6] border-[#182B32]"
                    : "border-[#182B32]/15 hover:border-[#B77B54] hover:text-[#B77B54]"
                }`}
              >
                <IoPersonOutline size={19} />
              </button>

              {/* Profile Dropdown */}
              {showProfile && (
                <div className="absolute top-12 right-0 w-52 overflow-hidden rounded-xl bg-[#FAF9F6]/95 backdrop-blur-xl border border-[#182B32]/10 shadow-[0_12px_35px_rgba(24,43,50,0.12)] py-2 animate-in fade-in slide-in-from-top-2 duration-200">

                  <div className="px-5 py-3 border-b border-[#182B32]/10">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#B77B54]">
                      My Account
                    </p>
                    <p className="text-sm font-medium text-[#182B32] mt-1">
                      {userData?.name || "Welcome to VASTRA"}
                    </p>
                  </div>

                  {!userData ? (
                    <button
                      onClick={() => goTo("/signup")}
                      className="w-full text-left px-5 py-3 text-sm text-[#182B32] hover:bg-[#E9E2D6]/70 transition-colors"
                    >
                      Sign In
                    </button>
                  ) : (
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-5 py-3 text-sm text-[#182B32] hover:bg-[#E9E2D6]/70 transition-colors"
                    >
                      Sign Out
                    </button>
                  )}

                  <button
                    onClick={() => goTo("/order")}
                    className="w-full text-left px-5 py-3 text-sm text-[#182B32] hover:bg-[#E9E2D6]/70 transition-colors"
                  >
                    My Orders
                  </button>

                  <button
                    onClick={() => goTo("/about")}
                    className="w-full text-left px-5 py-3 text-sm text-[#182B32] hover:bg-[#E9E2D6]/70 transition-colors"
                  >
                    About VASTRA
                  </button>

                </div>
              )}
            </div>

            {/* Cart */}
            <button
              type="button"
              onClick={() => goTo("/cart")}
              aria-label="Shopping cart"
              className="relative flex items-center justify-center hover:text-[#B77B54] transition-colors duration-300"
            >
              <IoBagHandleOutline size={22} />

              <span className="absolute -top-2 -right-2.5 min-w-[17px] h-[17px] rounded-full bg-[#B77B54] text-white text-[10px] flex items-center justify-center px-1">
                {getCartCount()}
              </span>
            </button>

          </div>
        </div>

        {/* Search Bar */}
        {showSearch && (
          <div className="absolute top-full left-0 w-full bg-[#FAF9F6]/95 backdrop-blur-xl border-t border-[#182B32]/10 shadow-[0_8px_20px_rgba(24,43,50,0.06)] px-5 py-4">

            <div className="max-w-[700px] mx-auto flex items-center border-b border-[#182B32]/40">

              <IoSearchOutline className="text-[#B77B54] shrink-0" size={20} />

              <input
                type="text"
                placeholder="Search for your style..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent outline-none px-4 py-3 text-sm text-[#182B32] placeholder:text-[#858585]"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="text-[#B77B54] text-[10px] tracking-widest hover:text-[#182B32] transition-colors"
                >
                  CLEAR
                </button>
              )}

            </div>
          </div>
        )}
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full h-[64px] z-50 bg-[#FAF9F6]/85 backdrop-blur-xl border-t border-[#182B32]/10 shadow-[0_-5px_20px_rgba(24,43,50,0.05)]">

        <div className="h-full flex items-center justify-around">

          <button
            onClick={() => goTo("/")}
            className="flex flex-col items-center gap-1 text-[#182B32] hover:text-[#B77B54] transition-colors"
          >
            <IoHomeOutline size={21} />
            <span className="text-[9px] tracking-wide">Home</span>
          </button>

          <button
            onClick={() => goTo("/collection")}
            className="flex flex-col items-center gap-1 text-[#182B32] hover:text-[#B77B54] transition-colors"
          >
            <IoGridOutline size={21} />
            <span className="text-[9px] tracking-wide">Collections</span>
          </button>

          <button
            onClick={() => goTo("/contact")}
            className="flex flex-col items-center gap-1 text-[#182B32] hover:text-[#B77B54] transition-colors"
          >
            <IoCallOutline size={21} />
            <span className="text-[9px] tracking-wide">Contact</span>
          </button>

          <button
            onClick={() => goTo("/cart")}
            className="relative flex flex-col items-center gap-1 text-[#182B32] hover:text-[#B77B54] transition-colors"
          >
            <IoBagHandleOutline size={21} />

            <span className="text-[9px] tracking-wide">Cart</span>

            <span className="absolute -top-1 -right-3 min-w-[15px] h-[15px] rounded-full bg-[#B77B54] text-white text-[9px] flex items-center justify-center px-1">
              {getCartCount()}
            </span>
          </button>

        </div>
      </nav>
    </>
  );
}

export default Nav;
