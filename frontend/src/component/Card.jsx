import React, { useContext } from "react";
import { shopDataContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";

function Card({ name, image, id, price }) {
  const { currency } = useContext(shopDataContext);
  const navigate = useNavigate();

  return (
    <article
      onClick={() => navigate(`/productdetail/${id}`)}
      className="group w-full max-w-[290px] cursor-pointer"
    >
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#E9E2D6]">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-[#182B32]/0 group-hover:bg-[#182B32]/10 transition-colors duration-500" />

        <div className="absolute bottom-4 left-4 right-4 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <div className="w-full py-3 text-center bg-[#182B32] text-[#FAF9F6] text-xs tracking-[0.2em] uppercase">
            View Product
          </div>
        </div>
      </div>

      <div className="pt-4 pb-2">
        <h3 className="text-[#252525] text-sm sm:text-base font-medium tracking-wide line-clamp-1">
          {name}
        </h3>

        <p className="mt-2 text-[#B77B54] text-sm font-semibold tracking-wider">
          {currency}{price}
        </p>
      </div>
    </article>
  );
}

export default Card;