import React, { useContext } from "react";
import { shopDataContext } from "../context/ShopContext";
import Title from "./Title";

function CartTotal() {
  const { currency, delivery_fee, getCartAmount } =
    useContext(shopDataContext);

  const subtotal = getCartAmount();
  const total = subtotal === 0 ? 0 : subtotal + delivery_fee;

  return (
    <section className="w-full">
      <div className="mb-6">
        <Title text1="ORDER" text2="SUMMARY" align="left" />
      </div>

      <div className="border border-[#D8D2C8] bg-[#FAF9F6] p-5 sm:p-7">
        <div className="flex justify-between gap-4 py-4 text-sm text-[#555D5D]">
          <span>Subtotal</span>
          <span className="font-medium text-[#252525]">
            {currency}{subtotal}.00
          </span>
        </div>

        <div className="flex justify-between gap-4 py-4 border-t border-[#E5E0D7] text-sm text-[#555D5D]">
          <span>Delivery Fee</span>
          <span className="font-medium text-[#252525]">
            {currency}{delivery_fee}
          </span>
        </div>

        <div className="flex justify-between gap-4 py-5 mt-2 border-t border-[#182B32]">
          <span className="text-base font-semibold text-[#182B32]">
            Total
          </span>
          <span className="text-lg font-semibold text-[#B77B54]">
            {currency}{total}
          </span>
        </div>
      </div>
    </section>
  );
}

export default CartTotal;