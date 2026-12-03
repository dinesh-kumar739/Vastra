
import React, { useContext, useEffect, useState } from "react";
import { shopDataContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaArrowRight, FaMinus, FaPlus } from "react-icons/fa";
import CartTotal from "../component/CartTotal";

function Cart() {
  const {
    products = [],
    currency,
    cartItem,
    updateQuantity
  } = useContext(shopDataContext);

  const [cartData, setCartData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const tempData = [];

    for (const items in cartItem) {
      for (const item in cartItem[items]) {
        if (cartItem[items][item] > 0) {
          tempData.push({
            _id: items,
            size: item,
            quantity: cartItem[items][item]
          });
        }
      }
    }

    setCartData(tempData);
  }, [cartItem]);

  const handleQuantityChange = (id, size, quantity) => {
    if (quantity < 1 || !Number.isFinite(quantity)) return;

    updateQuantity(id, size, quantity);
  };

  const handleRemove = (id, size) => {
    updateQuantity(id, size, 0);
  };

  const validCartItems = cartData
    .map((item) => ({
      ...item,
      productData: products.find(
        (product) => product._id === item._id
      )
    }))
    .filter((item) => item.productData);

  const totalItems = validCartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-[#FAF9F6] pt-[68px] pb-24">

      {/* Page Heading */}
      <section className="max-w-[1450px] mx-auto px-5 sm:px-8 lg:px-14 pt-12 pb-10">
        <p className="text-[10px] tracking-[0.3em] text-[#B77B54] mb-4">
          YOUR SELECTION
        </p>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <h1 className="font-serif text-4xl sm:text-5xl text-[#182B32]">
            Shopping Bag
          </h1>

          <p className="text-xs tracking-widest text-[#777D7B]">
            {totalItems} {totalItems === 1 ? "ITEM" : "ITEMS"}
          </p>
        </div>

        <div className="w-full h-px bg-[#E5E0D7] mt-8" />
      </section>

      {validCartItems.length === 0 ? (
        /* Empty Cart */
        <section className="max-w-[1450px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="min-h-[380px] flex flex-col items-center justify-center text-center">
            <p className="font-serif text-3xl sm:text-4xl text-[#182B32]">
              Your bag is waiting
            </p>

            <p className="text-sm text-[#777D7B] mt-4 max-w-sm leading-7">
              Discover pieces that reflect your style and add something
              special to your collection.
            </p>

            <button
              onClick={() => navigate("/collection")}
              className="mt-9 px-10 py-4 bg-[#182B32] text-[#FAF9F6] text-xs tracking-[0.2em] hover:bg-[#B77B54] transition-colors"
            >
              EXPLORE COLLECTION
            </button>
          </div>
        </section>
      ) : (
        /* Cart Content */
        <section className="max-w-[1450px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px] gap-12 lg:gap-16">

            {/* Cart Items */}
            <div>
              <div className="hidden sm:grid grid-cols-[1fr_110px_120px_40px] gap-5 pb-5 border-b border-[#E5E0D7]">
                <p className="text-[10px] tracking-[0.2em] text-[#858D89]">
                  PRODUCT
                </p>

                <p className="text-[10px] tracking-[0.2em] text-[#858D89]">
                  PRICE
                </p>

                <p className="text-[10px] tracking-[0.2em] text-[#858D89]">
                  QUANTITY
                </p>

                <span />
              </div>

              <div>
                {validCartItems.map((item, index) => {
                  const productData = item.productData;

                  return (
                    <div
                      key={`${item._id}-${item.size}`}
                      className={`grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_110px_120px_40px] gap-4 sm:gap-5 py-7 ${
                        index !== validCartItems.length - 1
                          ? "border-b border-[#E5E0D7]"
                          : ""
                      }`}
                    >
                      {/* Product */}
                      <div className="flex gap-4 min-w-0">
                        <button
                          onClick={() =>
                            navigate(`/productdetail/${productData._id}`)
                          }
                          className="w-[95px] h-[120px] sm:w-[115px] sm:h-[145px] shrink-0 bg-[#E9E2D6] overflow-hidden"
                        >
                          <img
                            src={productData.image1}
                            alt={productData.name}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          />
                        </button>

                        <div className="flex flex-col justify-center min-w-0">
                          <button
                            onClick={() =>
                              navigate(`/productdetail/${productData._id}`)
                            }
                            className="font-serif text-base sm:text-lg text-[#182B32] text-left hover:text-[#B77B54] transition-colors line-clamp-2"
                          >
                            {productData.name}
                          </button>

                          <p className="text-[10px] tracking-widest text-[#858D89] mt-3">
                            SIZE:{" "}
                            <span className="text-[#182B32]">
                              {item.size}
                            </span>
                          </p>

                          <p className="sm:hidden text-sm text-[#182B32] mt-3">
                            {currency}{productData.price}
                          </p>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="hidden sm:flex items-center">
                        <p className="text-sm text-[#182B32]">
                          {currency}{productData.price}
                        </p>
                      </div>

                      {/* Quantity */}
                      <div className="flex items-center justify-end sm:justify-start">
                        <div className="flex items-center border border-[#D8D2C8] h-10">
                          <button
                            onClick={() =>
                              handleQuantityChange(
                                item._id,
                                item.size,
                                item.quantity - 1
                              )
                            }
                            disabled={item.quantity <= 1}
                            className="w-8 h-full flex items-center justify-center text-[#182B32] hover:text-[#B77B54] disabled:opacity-30"
                            aria-label="Decrease quantity"
                          >
                            <FaMinus size={9} />
                          </button>

                          <span className="w-8 text-center text-xs text-[#182B32]">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              handleQuantityChange(
                                item._id,
                                item.size,
                                item.quantity + 1
                              )
                            }
                            className="w-8 h-full flex items-center justify-center text-[#182B32] hover:text-[#B77B54]"
                            aria-label="Increase quantity"
                          >
                            <FaPlus size={9} />
                          </button>
                        </div>
                      </div>

                      {/* Remove */}
                      <div className="flex items-center justify-end sm:justify-center">
                        <button
                          onClick={() =>
                            handleRemove(item._id, item.size)
                          }
                          className="text-[#858D89] hover:text-red-600 transition-colors"
                          aria-label="Remove product"
                        >
                          <RiDeleteBin6Line size={19} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Order Summary */}
            <aside className="lg:sticky lg:top-28 h-fit">
              <div className="bg-[#F1EDE6] p-6 sm:p-8">
                <p className="text-[10px] tracking-[0.25em] text-[#B77B54] mb-3">
                  YOUR ORDER
                </p>

                <h2 className="font-serif text-2xl text-[#182B32]">
                  Order Summary
                </h2>

                <div className="w-full h-px bg-[#DCD5CA] my-7" />

                <CartTotal />

                <button
                  onClick={() => navigate("/placeorder")}
                  className="w-full mt-8 py-5 px-5 bg-[#182B32] text-[#FAF9F6] flex items-center justify-center gap-4 text-xs tracking-[0.18em] font-semibold hover:bg-[#B77B54] transition-colors"
                >
                  PROCEED TO CHECKOUT
                  <FaArrowRight />
                </button>

                <p className="text-[10px] text-center text-[#858D89] mt-5 leading-5">
                  Your selected pieces are waiting for you.
                </p>
              </div>

              <button
                onClick={() => navigate("/collection")}
                className="w-full mt-5 py-4 border border-[#D8D2C8] text-[#182B32] text-[10px] tracking-[0.2em] hover:border-[#182B32] transition-colors"
              >
                CONTINUE SHOPPING
              </button>
            </aside>
          </div>
        </section>
      )}
    </main>
  );
}

export default Cart;
