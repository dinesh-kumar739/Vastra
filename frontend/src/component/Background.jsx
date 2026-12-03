
import React from "react";

import back1 from "../assets/back1.png";
import back2 from "../assets/back2.png";
import back3 from "../assets/back3.png";
import back4 from "../assets/back4.png";

const backgrounds = [back2, back1, back4, back3];

function Background({ heroCount }) {
  const currentBackground = backgrounds[heroCount] || back2;

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#182B32]">

      {/* Background Image */}
      <img
        key={heroCount}
        src={currentBackground}
        alt="Vastra fashion collection"
        fetchPriority={heroCount === 0 ? "high" : "auto"}
        className="
          absolute inset-0
          w-full h-full
          object-cover object-center
          animate-[vastraZoom_7s_ease-out_forwards]
          will-change-transform
        "
      />

      {/* Main Contrast Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#101F24]/90 via-[#182B32]/65 to-[#182B32]/15" />

      {/* Bottom Shadow */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#101F24]/65 via-transparent to-[#101F24]/20" />

      {/* Subtle Editorial Texture */}
      <div className="absolute inset-0 bg-[#182B32]/[0.04]" />

      {/* Side Highlight */}
      <div className="absolute top-0 right-0 h-full w-[1px] bg-white/10" />

      {/* Decorative Bottom Line */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D5A17C]/60 to-transparent" />

      {/* Background Animation */}
      <style>{`
        @keyframes vastraZoom {
          from {
            transform: scale(1.04);
          }
          to {
            transform: scale(1.12);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-\\[vastraZoom_7s_ease-out_forwards\\] {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}

export default Background;
