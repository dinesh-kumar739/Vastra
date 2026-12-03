
import React, { useState, useContext, useEffect } from 'react'
import Nav from '../component/Nav'
import Sidebar from '../component/Sidebar'
import { authDataContext } from '../context/AuthContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { SiEbox } from "react-icons/si"
import { FaMapMarkerAlt, FaPhoneAlt, FaBoxOpen } from "react-icons/fa"

function Orderes() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState(null)

  const { serverUrl } = useContext(authDataContext)

  const fetchAllOrders = async () => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/order/list`,
        {},
        { withCredentials: true }
      )

      setOrders(result.data.reverse())
    } catch (error) {
      console.log(error)
      toast.error("Failed to load orders")
    } finally {
      setLoading(false)
    }
  }

  const statusHandler = async (e, orderId) => {
    try {
      setUpdatingId(orderId)

      const result = await axios.post(
        `${serverUrl}/api/order/status`,
        {
          orderId,
          status: e.target.value
        },
        { withCredentials: true }
      )

      if (result.data) {
        await fetchAllOrders()
        toast.success("Status Change Successfully")
      }
    } catch (error) {
      console.log(error)
      toast.error("Failed to update order status")
    } finally {
      setUpdatingId(null)
    }
  }

  useEffect(() => {
    fetchAllOrders()
  }, [])

  const getStatusStyle = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-50 text-green-700 border-green-200"
      case "Out for delivery":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "Shiping":
        return "bg-orange-50 text-orange-700 border-orange-200"
      default:
        return "bg-[#E9E2D6] text-[#182B32] border-[#182B32]/10"
    }
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF9F6] text-[#182B32]">
      <Nav />
      <Sidebar />

      <main className="min-h-screen pl-[68px] pt-[68px] md:pl-[230px]">
        <div className="mx-auto max-w-[1500px] px-4 py-8 sm:px-7 sm:py-10 lg:px-10">

          {/* Heading */}
          <div className="mb-8">
            <p className="mb-3 text-[9px] font-semibold tracking-[0.25em] text-[#B77B54]">
              VASTRA / ORDER MANAGEMENT
            </p>

            <h1 className="font-serif text-[32px] text-[#182B32] sm:text-[40px]">
              All Orders
            </h1>

            <p className="mt-2 text-[12px] leading-6 text-[#182B32]/50">
              Track customer orders, payment information and delivery status.
            </p>
          </div>

          <div className="mb-8 h-px w-full bg-[#182B32]/10" />

          {/* Overview */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#182B32]/70">
                ORDER OVERVIEW
              </p>

              <p className="mt-1 text-[11px] text-[#182B32]/45">
                Manage customer orders
              </p>
            </div>

            <div className="flex items-center gap-3 border border-[#182B32]/10 bg-white px-4 py-3">
              <FaBoxOpen className="text-[#B77B54]" />
              <span className="text-[10px] font-semibold tracking-wider">
                {orders.length} ORDERS
              </span>
            </div>
          </div>

          {/* Orders */}
          {loading ? (
            <div className="flex min-h-[250px] items-center justify-center">
              <p className="text-[11px] tracking-[0.2em] text-[#182B32]/45">
                LOADING ORDERS...
              </p>
            </div>
          ) : orders.length > 0 ? (

            <div className="flex flex-col gap-5">
              {orders.map((order) => (

                <div
                  key={order._id}
                  className="overflow-hidden border border-[#182B32]/10 bg-white shadow-[0_4px_20px_rgba(24,43,50,0.035)] transition-all duration-300 hover:shadow-[0_8px_25px_rgba(24,43,50,0.07)]"
                >

                  {/* Order Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#182B32]/10 bg-[#FAF9F6] px-5 py-4 sm:px-6">

                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center bg-[#E9E2D6] text-[#182B32]">
                        <SiEbox className="text-[20px]" />
                      </div>

                      <div>
                        <p className="text-[10px] font-semibold tracking-[0.14em]">
                          CUSTOMER ORDER
                        </p>

                        <p className="mt-1 text-[10px] text-[#182B32]/45">
                          {new Date(order.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <span className={`border px-3 py-2 text-[9px] font-semibold tracking-wider ${getStatusStyle(order.status)}`}>
                      {order.status?.toUpperCase()}
                    </span>
                  </div>

                  {/* Order Body */}
                  <div className="grid grid-cols-1 gap-7 p-5 sm:p-6 lg:grid-cols-[1.2fr_1fr_0.8fr]">

                    {/* Ordered Items */}
                    <div>
                      <p className="mb-4 text-[9px] font-semibold tracking-[0.18em] text-[#B77B54]">
                        ORDERED ITEMS
                      </p>

                      <div className="flex flex-col gap-3">
                        {order.items.map((item, index) => (
                          <div
                            key={index}
                            className="border-b border-[#182B32]/[0.07] pb-3 last:border-0"
                          >
                            <p className="text-[12px] font-semibold leading-5 text-[#182B32]">
                              {item.name.toUpperCase()}
                            </p>

                            <div className="mt-1 flex flex-wrap gap-3 text-[10px] text-[#182B32]/50">
                              <span>Quantity: {item.quantity}</span>
                              <span>Size: {item.size}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center gap-2 text-[10px] text-[#182B32]/55">
                        <FaBoxOpen className="text-[#B77B54]" />
                        {order.items.length} different items
                      </div>
                    </div>

                    {/* Customer Details */}
                    <div>
                      <p className="mb-4 text-[9px] font-semibold tracking-[0.18em] text-[#B77B54]">
                        CUSTOMER DETAILS
                      </p>

                      <div className="flex flex-col gap-2 text-[11px] leading-5 text-[#182B32]/70">
                        <p className="font-semibold text-[#182B32]">
                          {order.address.firstName} {order.address.lastName}
                        </p>

                        <div className="flex items-start gap-2">
                          <FaMapMarkerAlt className="mt-1 shrink-0 text-[#B77B54]" />
                          <p>
                            {order.address.street},{" "}
                            {order.address.city},{" "}
                            {order.address.state},{" "}
                            {order.address.country},{" "}
                            {order.address.pinCode}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <FaPhoneAlt className="text-[10px] text-[#B77B54]" />
                          <p>{order.address.phone}</p>
                        </div>
                      </div>
                    </div>

                    {/* Payment Details */}
                    <div>
                      <p className="mb-4 text-[9px] font-semibold tracking-[0.18em] text-[#B77B54]">
                        PAYMENT DETAILS
                      </p>

                      <div className="flex flex-col gap-3 text-[11px]">
                        <div className="flex justify-between gap-2">
                          <span className="text-[#182B32]/50">Items</span>
                          <span className="font-medium">{order.items.length}</span>
                        </div>

                        <div className="flex justify-between gap-2">
                          <span className="text-[#182B32]/50">Method</span>
                          <span className="font-medium">{order.paymentMethod}</span>
                        </div>

                        <div className="flex justify-between gap-2">
                          <span className="text-[#182B32]/50">Payment</span>
                          <span className={`font-semibold ${order.payment ? "text-green-700" : "text-[#B77B54]"}`}>
                            {order.payment ? "Done" : "Pending"}
                          </span>
                        </div>

                        <div className="mt-2 border-t border-[#182B32]/10 pt-3">
                          <p className="text-[9px] tracking-[0.15em] text-[#182B32]/45">
                            TOTAL AMOUNT
                          </p>

                          <p className="mt-1 font-serif text-[25px] text-[#182B32]">
                            ₹{order.amount}
                          </p>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Order Status */}
                  <div className="flex flex-col gap-3 border-t border-[#182B32]/10 bg-[#FAF9F6] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">

                    <div>
                      <p className="text-[9px] font-semibold tracking-[0.16em] text-[#182B32]/70">
                        UPDATE ORDER STATUS
                      </p>

                      <p className="mt-1 text-[10px] text-[#182B32]/40">
                        Change the current delivery stage
                      </p>
                    </div>

                    <select
                      value={order.status}
                      disabled={updatingId === order._id}
                      className="w-full cursor-pointer border border-[#182B32]/15 bg-white px-4 py-3 text-[11px] text-[#182B32] outline-none transition-colors focus:border-[#B77B54] disabled:opacity-50 sm:w-[210px]"
                      onChange={(e) => statusHandler(e, order._id)}
                    >
                      <option value="Packing">Packing</option>
                      <option value="Shiping">Shipping</option>
                      <option value="Out for delivery">Out for delivery</option>
                      <option value="Delivered">Delivered</option>
                    </select>

                  </div>

                </div>

              ))}
            </div>

          ) : (

            <div className="flex min-h-[300px] flex-col items-center justify-center border border-dashed border-[#182B32]/20 bg-white px-5 text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#E9E2D6] text-[#182B32]">
                <SiEbox className="text-[25px]" />
              </div>

              <h2 className="font-serif text-[23px] text-[#182B32]">
                No Orders Yet
              </h2>

              <p className="mt-2 max-w-[300px] text-[11px] leading-5 text-[#182B32]/45">
                Customer orders will appear here when they are placed.
              </p>
            </div>

          )}

          {/* Footer */}
          <div className="mt-12 border-t border-[#182B32]/10 pt-5">
            <p className="text-[9px] tracking-[0.16em] text-[#182B32]/35">
              VASTRA — PREMIUM FASHION MANAGEMENT
            </p>
          </div>

        </div>
      </main>
    </div>
  )
}

export default Orderes
