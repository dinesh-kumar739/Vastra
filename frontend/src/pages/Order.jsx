
import React, { useContext, useEffect, useState } from "react";
import { shopDataContext } from "../context/ShopContext";
import { authDataContext } from "../context/AuthContext";
import axios from "axios";
import { FaBoxOpen, FaArrowRight, FaSyncAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Order() {
  const [orderData, setOrderData] = useState([]);
  const [loading, setLoading] = useState(true);

  const { currency } = useContext(shopDataContext);
  const { serverUrl } = useContext(authDataContext);

  const navigate = useNavigate();

  const loadOrderData = async () => {
    try {
      const result = await axios.post(
        serverUrl + "/api/order/userorder",
        {},
        { withCredentials: true }
      );

      if (result.data) {
        let allOrderItems = [];

        result.data.forEach((order) => {
          order.items.forEach((item) => {
            allOrderItems.push({
              ...item,
              status: order.status,
              payment: order.payment,
              paymentMethod: order.paymentMethod,
              date: order.date
            });
          });
        });

        setOrderData(allOrderItems.reverse());
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrderData();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  };

  const getStatusStyle = (status) => {
    const value = status?.toLowerCase();

    if (value === "delivered") {
      return "bg-green-50 text-green-700";
    }

    if (value === "cancelled" || value === "canceled") {
      return "bg-red-50 text-red-600";
    }

    return "bg-[#F1EDE6] text-[#9A693F]";
  };

  return (
    <main className="min-h-screen bg-[#FAF9F6] pt-[68px] pb-24">

      {/* Header */}
      <section className="max-w-[1450px] mx-auto px-5 sm:px-8 lg:px-14 pt-12 pb-10">
        <p className="text-[10px] tracking-[0.3em] text-[#B77B54] mb-4">
          YOUR VASTRA JOURNEY
        </p>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
          <div>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#182B32]">
              My Orders
            </h1>

            <p className="text-sm text-[#777D7B] mt-4">
              A look at the pieces you've chosen.
            </p>
          </div>

          <button
            onClick={loadOrderData}
            className="inline-flex items-center gap-3 text-xs tracking-widest text-[#182B32] border border-[#D8D2C8] px-5 py-3 hover:border-[#B77B54] transition-colors w-fit"
          >
            <FaSyncAlt />
            REFRESH ORDERS
          </button>
        </div>

        <div className="w-full h-px bg-[#E5E0D7] mt-8" />
      </section>

      {/* Orders */}
      <section className="max-w-[1450px] mx-auto px-5 sm:px-8 lg:px-14">

        {loading ? (
          <div className="py-28 text-center">
            <p className="text-xs tracking-[0.25em] text-[#777D7B]">
              LOADING YOUR ORDERS...
            </p>
          </div>
        ) : orderData.length === 0 ? (
          /* Empty State */
          <div className="min-h-[400px] flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 rounded-full bg-[#E9E2D6] flex items-center justify-center mb-7">
              <FaBoxOpen className="text-3xl text-[#182B32]" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl text-[#182B32]">
              No orders yet
            </h2>

            <p className="text-sm text-[#777D7B] mt-4 max-w-sm leading-7">
              Your next favourite piece might be waiting in
              our collection. Explore and find something you love.
            </p>

            <button
              onClick={() => navigate("/collection")}
              className="mt-9 px-9 py-4 bg-[#182B32] text-[#FAF9F6] text-xs tracking-[0.2em] hover:bg-[#B77B54] transition-colors inline-flex items-center gap-4"
            >
              EXPLORE COLLECTION
              <FaArrowRight />
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {orderData.map((item, index) => (
              <article
                key={`${item._id || item.productId || item.name}-${index}`}
                className="bg-white border border-[#E5E0D7] p-4 sm:p-6 lg:p-8"
              >
                <div className="flex flex-col sm:flex-row gap-5 sm:gap-7">

                  {/* Product Image */}
                  <button
                    onClick={() => item._id && navigate(`/productdetail/${item._id}`)}
                    className="w-full sm:w-[150px] lg:w-[175px] aspect-[4/5] sm:aspect-[3/4] shrink-0 bg-[#E9E2D6] overflow-hidden"
                  >
                    <img
                      src={item.image1}
                      alt={item.name || "Ordered product"}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </button>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">

                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <p className="text-[10px] tracking-[0.25em] text-[#B77B54]">
                          VASTRA ORDER
                        </p>

                        <span
                          className={`px-4 py-2 text-[10px] tracking-widest uppercase ${getStatusStyle(item.status)}`}
                        >
                          {item.status || "Processing"}
                        </span>
                      </div>

                      <h2 className="font-serif text-2xl sm:text-3xl text-[#182B32] mt-4">
                        {item.name}
                      </h2>

                      <p className="text-lg text-[#182B32] mt-3">
                        {currency}{item.price}
                      </p>

                      <div className="flex flex-wrap gap-x-7 gap-y-3 mt-5">
                        <p className="text-xs text-[#777D7B]">
                          SIZE:{" "}
                          <span className="text-[#182B32]">
                            {item.size}
                          </span>
                        </p>

                        <p className="text-xs text-[#777D7B]">
                          QUANTITY:{" "}
                          <span className="text-[#182B32]">
                            {item.quantity}
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Order Metadata */}
                    <div className="border-t border-[#E5E0D7] mt-7 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex flex-wrap gap-x-8 gap-y-3">
                        <div>
                          <p className="text-[9px] tracking-widest text-[#999F9B]">
                            ORDER DATE
                          </p>

                          <p className="text-xs text-[#182B32] mt-2">
                            {formatDate(item.date)}
                          </p>
                        </div>

                        <div>
                          <p className="text-[9px] tracking-widest text-[#999F9B]">
                            PAYMENT METHOD
                          </p>

                          <p className="text-xs text-[#182B32] mt-2 capitalize">
                            {item.paymentMethod || "Not available"}
                          </p>
                        </div>

                        <div>
                          <p className="text-[9px] tracking-widest text-[#999F9B]">
                            PAYMENT STATUS
                          </p>

                          <p className="text-xs text-[#182B32] mt-2 capitalize">
                            {String(item.payment ?? "Not available")}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={loadOrderData}
                        className="flex items-center gap-3 text-[10px] tracking-widest text-[#182B32] hover:text-[#B77B54] transition-colors w-fit"
                      >
                        REFRESH STATUS
                        <FaSyncAlt />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Order;
