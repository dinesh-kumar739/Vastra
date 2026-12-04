
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { shopDataContext } from "../context/ShopContext";

function ProductMarquee() {
  const { products, currency } = useContext(shopDataContext);
  const navigate = useNavigate();

  if (!Array.isArray(products) || products.length === 0) {
    return null;
  }

  // Show only first 10 products
  const featuredProducts = products.slice(0, 10);

  const ProductItems = ({ duplicate = false }) => (
    <div
      className="flex shrink-0 items-center gap-7 sm:gap-10 md:gap-14 pr-7 sm:pr-10 md:pr-14"
      aria-hidden={duplicate}
    >
      {featuredProducts.map((item, index) => (
        <button
          key={`${duplicate ? "duplicate" : "original"}-${item._id || index}`}
          type="button"
          onClick={() => navigate(`/productdetail/${item._id}`)}
          tabIndex={duplicate ? -1 : 0}
          aria-label={duplicate ? undefined : `View ${item.name}`}
          className="group flex w-[125px] shrink-0 flex-col items-center text-center outline-none sm:w-[150px] focus-visible:ring-2 focus-visible:ring-[#B77B54] focus-visible:ring-offset-4 rounded-sm"
        >
          {/* Product Image */}
          <div className="relative h-[115px] w-[115px] overflow-hidden rounded-full border border-[#D8D2C8] bg-[#E9E2D6] sm:h-[140px] sm:w-[140px] md:h-[155px] md:w-[155px]">
            {item.image1 ? (
              <img
                src={item.image1}
                alt={duplicate ? "" : item.name || "Vastra product"}
                loading="lazy"
                draggable="false"
                className="h-full w-full rounded-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-serif text-3xl text-[#B77B54]">
                  V
                </span>
              </div>
            )}

            <div className="absolute inset-0 rounded-full border-[5px] border-transparent transition-all duration-300 group-hover:border-white/40" />
          </div>

          {/* Product Details */}
          <h3 className="mt-4 max-w-full truncate text-[10px] font-medium uppercase tracking-[0.12em] text-[#182B32] transition-colors duration-300 group-hover:text-[#B77B54] sm:text-xs">
            {item.name}
          </h3>

          <p className="mt-1 text-xs text-[#B77B54]">
            {currency}{item.price}
          </p>
        </button>
      ))}
    </div>
  );

  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] py-14 sm:py-16 md:py-20">

      {/* Section Heading */}
      <div className="mb-10 px-5 text-center sm:mb-12">
        <div className="mb-3 flex items-center justify-center gap-3">
          <span className="h-px w-7 bg-[#B77B54]" />

          <p className="text-[9px] font-medium tracking-[0.35em] text-[#B77B54] sm:text-[10px]">
            DISCOVER YOUR STYLE
          </p>

          <span className="h-px w-7 bg-[#B77B54]" />
        </div>

        <h2 className="font-serif text-2xl tracking-wide text-[#182B32] sm:text-3xl md:text-4xl">
          THE VASTRA{" "}
          <span className="italic text-[#B77B54]">EDIT</span>
        </h2>

        <p className="mt-3 text-xs leading-6 tracking-wide text-[#777777] sm:text-sm">
          Explore pieces made for your everyday elegance.
        </p>
      </div>

      {/* Marquee */}
      <div
        className="vastra-marquee relative flex w-full overflow-hidden"
        aria-label="Featured Vastra products"
      >
        <div className="vastra-marquee-track flex w-max">
          <ProductItems />
          <ProductItems duplicate />
        </div>
      </div>

      {/* Bottom Decoration */}
      <div className="mt-10 flex items-center justify-center gap-3">
        <span className="h-px w-8 bg-[#D8D2C8]" />

        <span className="font-serif text-xs italic text-[#B77B54]">
          V
        </span>

        <span className="h-px w-8 bg-[#D8D2C8]" />
      </div>

      <style>{`
        .vastra-marquee-track {
          animation: vastraMarquee 70s linear infinite;
          will-change: transform;
        }

        .vastra-marquee:hover .vastra-marquee-track,
        .vastra-marquee:focus-within .vastra-marquee-track {
          animation-play-state: paused;
        }

        @keyframes vastraMarquee {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .vastra-marquee-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}

export default ProductMarquee;
