
import React, { useContext, useState } from "react";
import CartTotal from "../component/CartTotal";
import razorpay from "../assets/Razorpay.jpg";
import { shopDataContext } from "../context/ShopContext";
import { authDataContext } from "../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaLock,
  FaArrowRight,
  FaMoneyBillWave
} from "react-icons/fa";

function PlaceOrder() {
  const [method, setMethod] = useState("cod");
  const navigate = useNavigate();

  const {
    cartItem,
    setCartItem,
    getCartAmount,
    delivery_fee,
    products
  } = useContext(shopDataContext);

  const { serverUrl } = useContext(authDataContext);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    pinCode: "",
    country: "",
    phone: ""
  });

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormData((data) => ({
      ...data,
      [name]: value
    }));
  };

  // Razorpay Payment
  const initpay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: "Vastra",
      order_id: order.id,
      receipt: order.receipt,

      handler: async (response) => {
        try {
          const result = await axios.post(
            serverUrl + "/api/order/verifyrazorpay",
            response,
            { withCredentials: true }
          );

          if (result.data) {
            setCartItem({});
            navigate("/order");
          }
        } catch (error) {
          console.log(error);
        }
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  // Place Order
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      let orderItems = [];

      for (const items in cartItem) {
        for (const item in cartItem[items]) {
          if (cartItem[items][item] > 0) {
            const itemInfo = structuredClone(
              products.find((product) => product._id === items)
            );

            if (itemInfo) {
              itemInfo.size = item;
              itemInfo.quantity = cartItem[items][item];
              orderItems.push(itemInfo);
            }
          }
        }
      }

      let orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee
      };

      switch (method) {
        case "cod": {
          const result = await axios.post(
            serverUrl + "/api/order/placeorder",
            orderData,
            { withCredentials: true }
          );

          if (result.data) {
            setCartItem({});
            navigate("/order");
          } else {
            console.log(result.data.message);
          }

          break;
        }

        case "razorpay": {
          const resultRazorpay = await axios.post(
            serverUrl + "/api/order/razorpay",
            orderData,
            { withCredentials: true }
          );

          if (resultRazorpay.data) {
            initpay(resultRazorpay.data);
          }

          break;
        }

        default:
          break;
      }
    } catch (error) {
      console.log(error);
    }
  };

  const copyToClipboard = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch (error) {
      console.log("Copy failed:", error);
    }
  };

  const inputClass =
    "w-full bg-transparent border-b border-[#D8D2C8] py-4 text-sm text-[#182B32] placeholder:text-[#969C98] outline-none transition-colors focus:border-[#B77B54]";

  const sectionLabel =
    "text-[10px] tracking-[0.2em] text-[#B77B54] mb-2";

  return (
    <main className="min-h-screen bg-[#FAF9F6] pt-[68px] pb-20">

      {/* Page Heading */}
      <section className="max-w-[1450px] mx-auto px-5 sm:px-8 lg:px-14 pt-12 pb-10">
        <p className="text-[10px] tracking-[0.3em] text-[#B77B54] mb-4">
          THE FINAL STEP
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl text-[#182B32]">
          Complete Your Order
        </h1>

        <p className="text-sm text-[#777D7B] mt-4">
          A few details and your selected pieces will be on their way.
        </p>

        <div className="w-full h-px bg-[#E5E0D7] mt-8" />
      </section>

      <form
        onSubmit={onSubmitHandler}
        className="max-w-[1450px] mx-auto px-5 sm:px-8 lg:px-14"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_430px] xl:grid-cols-[1fr_480px] gap-12 lg:gap-20">

          {/* Delivery Information */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 flex items-center justify-center bg-[#182B32] text-[#FAF9F6] font-serif">
                01
              </div>

              <div>
                <p className={sectionLabel}>
                  WHERE SHOULD WE DELIVER?
                </p>

                <h2 className="font-serif text-2xl text-[#182B32]">
                  Delivery Information
                </h2>
              </div>
            </div>

            <div className="bg-white border border-[#E5E0D7] p-6 sm:p-9">

              {/* Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] tracking-widest text-[#777D7B]">
                    FIRST NAME
                  </label>

                  <input
                    type="text"
                    name="firstName"
                    placeholder="Enter first name"
                    value={formData.firstName}
                    onChange={onChangeHandler}
                    className={inputClass}
                    autoComplete="given-name"
                    required
                  />
                </div>

                <div>
                  <label className="text-[10px] tracking-widest text-[#777D7B]">
                    LAST NAME
                  </label>

                  <input
                    type="text"
                    name="lastName"
                    placeholder="Enter last name"
                    value={formData.lastName}
                    onChange={onChangeHandler}
                    className={inputClass}
                    autoComplete="family-name"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div className="mt-7">
                <label className="text-[10px] tracking-widest text-[#777D7B]">
                  EMAIL ADDRESS
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={onChangeHandler}
                  className={inputClass}
                  autoComplete="email"
                  required
                />
              </div>

              {/* Street */}
              <div className="mt-7">
                <label className="text-[10px] tracking-widest text-[#777D7B]">
                  STREET ADDRESS
                </label>

                <input
                  type="text"
                  name="street"
                  placeholder="House number, street name"
                  value={formData.street}
                  onChange={onChangeHandler}
                  className={inputClass}
                  autoComplete="street-address"
                  required
                />
              </div>

              {/* City and State */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-7">
                <div>
                  <label className="text-[10px] tracking-widest text-[#777D7B]">
                    CITY
                  </label>

                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={onChangeHandler}
                    className={inputClass}
                    autoComplete="address-level2"
                    required
                  />
                </div>

                <div>
                  <label className="text-[10px] tracking-widest text-[#777D7B]">
                    STATE
                  </label>

                  <input
                    type="text"
                    name="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={onChangeHandler}
                    className={inputClass}
                    autoComplete="address-level1"
                    required
                  />
                </div>
              </div>

              {/* Pin and Country */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-7">
                <div>
                  <label className="text-[10px] tracking-widest text-[#777D7B]">
                    PIN CODE
                  </label>

                  <input
                    type="number"
                    name="pinCode"
                    placeholder="Postal code"
                    value={formData.pinCode}
                    onChange={onChangeHandler}
                    className={inputClass}
                    autoComplete="postal-code"
                    required
                  />
                </div>

                <div>
                  <label className="text-[10px] tracking-widest text-[#777D7B]">
                    COUNTRY
                  </label>

                  <input
                    type="text"
                    name="country"
                    placeholder="Country"
                    value={formData.country}
                    onChange={onChangeHandler}
                    className={inputClass}
                    autoComplete="country-name"
                    required
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="mt-7">
                <label className="text-[10px] tracking-widest text-[#777D7B]">
                  PHONE NUMBER
                </label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={onChangeHandler}
                  className={inputClass}
                  autoComplete="tel"
                  required
                />
              </div>
            </div>
          </section>

          {/* Order Summary and Payment */}
          <aside className="lg:sticky lg:top-28 h-fit">

            {/* Order Summary */}
            <div className="bg-[#F1EDE6] p-6 sm:p-8">
              <div className="flex items-center gap-4 mb-7">
                <div className="w-10 h-10 flex items-center justify-center bg-[#182B32] text-[#FAF9F6] font-serif">
                  02
                </div>

                <div>
                  <p className={sectionLabel}>
                    YOUR PURCHASE
                  </p>

                  <h2 className="font-serif text-2xl text-[#182B32]">
                    Order Summary
                  </h2>
                </div>
              </div>

              <CartTotal />

              <div className="border-t border-[#D8D2C8] mt-7 pt-6">
                <div className="flex items-center gap-3 text-[#777D7B]">
                  <FaLock className="text-[#B77B54]" size={13} />

                  <p className="text-[10px] tracking-widest">
                    SECURE CHECKOUT
                  </p>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="mt-9">
              <div className="flex items-center gap-4 mb-7">
                <div className="w-10 h-10 flex items-center justify-center bg-[#182B32] text-[#FAF9F6] font-serif">
                  03
                </div>

                <div>
                  <p className={sectionLabel}>
                    HOW WOULD YOU LIKE TO PAY?
                  </p>

                  <h2 className="font-serif text-2xl text-[#182B32]">
                    Payment Method
                  </h2>
                </div>
              </div>

              <div className="space-y-4">

                {/* Razorpay */}
                <button
                  type="button"
                  onClick={() => setMethod("razorpay")}
                  className={`w-full p-4 border flex items-center justify-between gap-4 transition-all ${
                    method === "razorpay"
                      ? "border-[#182B32] bg-[#F1EDE6]"
                      : "border-[#E5E0D7] bg-white hover:border-[#B77B54]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-5 h-5 rounded-full border border-[#182B32] flex items-center justify-center">
                      {method === "razorpay" && (
                        <span className="w-2.5 h-2.5 rounded-full bg-[#182B32]" />
                      )}
                    </div>

                    <div className="text-left">
                      <p className="text-xs font-semibold tracking-wider text-[#182B32]">
                        ONLINE PAYMENT
                      </p>

                      <p className="text-[10px] text-[#858D89] mt-1">
                        Pay using Razorpay
                      </p>
                    </div>
                  </div>

                  <img
                    src={razorpay}
                    alt="Razorpay"
                    className="w-[90px] h-[38px] object-contain"
                  />
                </button>

                {/* COD */}
                <button
                  type="button"
                  onClick={() => setMethod("cod")}
                  className={`w-full p-4 border flex items-center justify-between gap-4 transition-all ${
                    method === "cod"
                      ? "border-[#182B32] bg-[#F1EDE6]"
                      : "border-[#E5E0D7] bg-white hover:border-[#B77B54]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-5 h-5 rounded-full border border-[#182B32] flex items-center justify-center">
                      {method === "cod" && (
                        <span className="w-2.5 h-2.5 rounded-full bg-[#182B32]" />
                      )}
                    </div>

                    <div className="text-left">
                      <p className="text-xs font-semibold tracking-wider text-[#182B32]">
                        CASH ON DELIVERY
                      </p>

                      <p className="text-[10px] text-[#858D89] mt-1">
                        Pay when your order arrives
                      </p>
                    </div>
                  </div>

                  <FaMoneyBillWave
                    className="text-[#B77B54]"
                    size={23}
                  />
                </button>
              </div>

              {/* Razorpay Test Card Details */}
              {method === "razorpay" && (
                <div className="mt-5 border border-[#D8D2C8] bg-[#FAF9F6] p-5 sm:p-6">

                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-serif text-lg text-[#182B32]">
                      Test Payment Details
                    </h3>

                    <span className="bg-[#E9E2D6] px-3 py-1 text-[9px] tracking-widest text-[#182B32]">
                      TEST MODE
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-5 text-[#777D7B]">
                    Use these sample details to try a Razorpay test card payment.
                  </p>

                  <div className="mt-5 space-y-4 text-sm">

                    {/* Card Number */}
                    <div>
                      <p className="text-[10px] tracking-widest text-[#858D89]">
                        CARD NUMBER
                      </p>

                      <div className="mt-1 flex items-center justify-between gap-2">
                        <span className="font-medium tracking-wider text-[#182B32]">
                          4111 1111 1111 1111
                        </span>

                        <button
                          type="button"
                          onClick={() => copyToClipboard("4111111111111111")}
                          className="text-xs text-[#B77B54] hover:underline"
                        >
                          Copy
                        </button>
                      </div>
                    </div>

                    {/* Expiry and CVV */}
                    <div className="grid grid-cols-2 gap-5">
                      <div>
                        <p className="text-[10px] tracking-widest text-[#858D89]">
                          EXPIRY
                        </p>

                        <p className="mt-1 font-medium text-[#182B32]">
                          12/30
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] tracking-widest text-[#858D89]">
                          CVV
                        </p>

                        <div className="mt-1 flex items-center gap-2">
                          <span className="font-medium text-[#182B32]">
                            123
                          </span>

                          <button
                            type="button"
                            onClick={() => copyToClipboard("123")}
                            className="text-xs text-[#B77B54] hover:underline"
                          >
                            Copy
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Cardholder */}
                    <div>
                      <p className="text-[10px] tracking-widest text-[#858D89]">
                        CARDHOLDER NAME
                      </p>

                      <p className="mt-1 font-medium text-[#182B32]">
                        Test User
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 border-t border-[#E5E0D7] pt-4 text-[10px] leading-5 text-[#858D89]">
                    For testing only. These sample details work only when
                    your Razorpay integration is configured with matching
                    Test Mode credentials. Use the OTP specified by Razorpay
                    for your test flow if requested.
                  </p>
                </div>
              )}
            </div>

            {/* Place Order */}
            <button
              type="submit"
              className="w-full mt-8 py-5 px-6 bg-[#182B32] text-[#FAF9F6] flex items-center justify-center gap-4 text-xs tracking-[0.2em] font-semibold hover:bg-[#B77B54] transition-colors"
            >
              PLACE ORDER
              <FaArrowRight />
            </button>

            <p className="text-[10px] text-center text-[#858D89] mt-5 leading-6">
              Please review your delivery information before
              placing your order.
            </p>
          </aside>
        </div>
      </form>
    </main>
  );
}

export default PlaceOrder;
