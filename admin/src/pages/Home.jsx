
import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { authDataContext } from '../context/AuthContext'
import Nav from '../component/Nav'
import Sidebar from '../component/Sidebar'
import { FaBoxOpen, FaShoppingBag } from 'react-icons/fa'

function Home() {
  const [totalProducts, setTotalProducts] = useState(0)
  const [totalOrders, setTotalOrders] = useState(0)
  const [loading, setLoading] = useState(true)

  const { serverUrl } = useContext(authDataContext)

  const fetchCounts = async () => {
    try {
      const products = await axios.get(
        `${serverUrl}/api/product/list`,
        { withCredentials: true }
      )

      setTotalProducts(products.data.length)

      const orders = await axios.post(
        `${serverUrl}/api/order/list`,
        {},
        { withCredentials: true }
      )

      setTotalOrders(orders.data.length)
    } catch (error) {
      console.log("Failed to fetch counts", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCounts()
  }, [])

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#182B32]">
      <Nav />
      <Sidebar />

      <main className="min-h-screen pl-[68px] pt-[68px] md:pl-[230px]">
        <div className="mx-auto max-w-[1500px] px-5 py-9 sm:px-8 md:px-10 md:py-12">

          {/* Page Heading */}
          <div className="mb-10">
            <p className="mb-3 text-[9px] font-semibold tracking-[0.28em] text-[#B77B54]">
              VASTRA / ADMINISTRATION
            </p>

            <h1 className="font-serif text-[32px] leading-tight text-[#182B32] sm:text-[40px]">
              Dashboard
            </h1>

            <p className="mt-3 max-w-[500px] text-[12px] leading-6 text-[#182B32]/55 sm:text-[13px]">
              Welcome to your Vastra workspace. Manage your store and keep track
              of your products and orders.
            </p>
          </div>

          {/* Divider */}
          <div className="mb-9 h-px w-full bg-[#182B32]/10" />

          {/* Overview */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#182B32]/65">
                STORE OVERVIEW
              </p>
              <p className="mt-1 text-[11px] text-[#182B32]/40">
                Your store at a glance
              </p>
            </div>

            <span className="text-[9px] tracking-[0.15em] text-[#B77B54]">
              LIVE DATA
            </span>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {/* Products Card */}
            <div className="group relative overflow-hidden rounded-sm border border-[#182B32]/10 bg-white p-6 shadow-[0_5px_25px_rgba(24,43,50,0.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(24,43,50,0.08)] sm:p-8">

              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.17em] text-[#182B32]/50">
                    TOTAL PRODUCTS
                  </p>

                  <h2 className="mt-5 font-serif text-[42px] leading-none text-[#182B32] sm:text-[50px]">
                    {loading ? '—' : totalProducts}
                  </h2>

                  <p className="mt-3 text-[11px] text-[#182B32]/45">
                    Products available in your store
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E9E2D6] text-[#182B32] transition-colors duration-300 group-hover:bg-[#182B32] group-hover:text-[#FAF9F6]">
                  <FaBoxOpen className="text-[19px]" />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#B77B54] transition-all duration-500 group-hover:w-full" />
            </div>

            {/* Orders Card */}
            <div className="group relative overflow-hidden rounded-sm border border-[#182B32]/10 bg-white p-6 shadow-[0_5px_25px_rgba(24,43,50,0.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(24,43,50,0.08)] sm:p-8">

              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.17em] text-[#182B32]/50">
                    TOTAL ORDERS
                  </p>

                  <h2 className="mt-5 font-serif text-[42px] leading-none text-[#182B32] sm:text-[50px]">
                    {loading ? '—' : totalOrders}
                  </h2>

                  <p className="mt-3 text-[11px] text-[#182B32]/45">
                    Orders received by your store
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E9E2D6] text-[#182B32] transition-colors duration-300 group-hover:bg-[#182B32] group-hover:text-[#FAF9F6]">
                  <FaShoppingBag className="text-[18px]" />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#B77B54] transition-all duration-500 group-hover:w-full" />
            </div>

          </div>

          {/* Footer Note */}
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

export default Home
