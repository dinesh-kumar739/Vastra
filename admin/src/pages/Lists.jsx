
import React, { useState, useContext, useEffect } from 'react'
import Nav from '../component/Nav'
import Sidebar from '../component/Sidebar'
import axios from 'axios'
import { authDataContext } from '../context/AuthContext'
import { toast } from 'react-toastify'
import { FaTrashAlt, FaBoxOpen } from 'react-icons/fa'

function Lists() {
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState(null)

  const { serverUrl } = useContext(authDataContext)

  const fetchList = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/product/list`)
      setList(result.data)
      console.log(result.data)
    } catch (error) {
      console.log(error)
      toast.error("Failed to load products")
    } finally {
      setLoading(false)
    }
  }

  const removeList = async (id) => {
    try {
      setDeletingId(id)

      const result = await axios.post(
        `${serverUrl}/api/product/remove/${id}`,
        {},
        { withCredentials: true }
      )

      if (result.data) {
        await fetchList()
        toast.success("Remove Product Successfully")
      } else {
        console.log("Fail To Remove Product")
        toast.error("Remove Product Error")
      }
    } catch (error) {
      console.log(error)
      toast.error("Failed to remove product")
    } finally {
      setDeletingId(null)
    }
  }

  useEffect(() => {
    fetchList()
  }, [])

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF9F6] text-[#182B32]">
      <Nav />
      <Sidebar />

      <main className="min-h-screen pl-[68px] pt-[68px] md:pl-[230px]">
        <div className="mx-auto max-w-[1450px] px-4 py-8 sm:px-7 sm:py-10 lg:px-10">

          {/* Heading */}
          <div className="mb-8">
            <p className="mb-3 text-[9px] font-semibold tracking-[0.25em] text-[#B77B54]">
              VASTRA / INVENTORY MANAGEMENT
            </p>

            <h1 className="font-serif text-[32px] text-[#182B32] sm:text-[40px]">
              All Products
            </h1>

            <p className="mt-2 text-[12px] leading-6 text-[#182B32]/50">
              View and manage all products available in your store.
            </p>
          </div>

          <div className="mb-8 h-px w-full bg-[#182B32]/10" />

          {/* Product Count */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#182B32]/70">
                PRODUCT INVENTORY
              </p>

              <p className="mt-1 text-[11px] text-[#182B32]/45">
                Manage your store collection
              </p>
            </div>

            <div className="flex items-center gap-3 border border-[#182B32]/10 bg-white px-4 py-3">
              <FaBoxOpen className="text-[#B77B54]" />
              <span className="text-[10px] font-semibold tracking-wider text-[#182B32]">
                {list.length} PRODUCTS
              </span>
            </div>
          </div>

          {/* Product List */}
          {loading ? (
            <div className="flex min-h-[250px] items-center justify-center">
              <p className="text-[11px] tracking-[0.2em] text-[#182B32]/45">
                LOADING PRODUCTS...
              </p>
            </div>
          ) : list.length > 0 ? (

            <div className="flex flex-col gap-3">
              {list.map((item) => (
                <div
                  key={item._id}
                  className="group flex flex-col gap-4 border border-[#182B32]/10 bg-white p-3 shadow-[0_3px_15px_rgba(24,43,50,0.025)] transition-all duration-300 hover:border-[#B77B54]/40 hover:shadow-[0_8px_25px_rgba(24,43,50,0.06)] sm:flex-row sm:items-center sm:gap-6 sm:p-4"
                >

                  {/* Product Image */}
                  <div className="h-[130px] w-full shrink-0 overflow-hidden bg-[#E9E2D6] sm:h-[105px] sm:w-[100px]">
                    <img
                      src={item.image1}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Product Information */}
                  <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
                    <h2 className="truncate font-serif text-[19px] text-[#182B32] sm:text-[20px]">
                      {item.name}
                    </h2>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="border border-[#182B32]/10 bg-[#FAF9F6] px-3 py-1 text-[9px] font-medium tracking-wider text-[#182B32]/70">
                        {item.category}
                      </span>

                      {item.subCategory && (
                        <span className="border border-[#182B32]/10 bg-[#FAF9F6] px-3 py-1 text-[9px] font-medium tracking-wider text-[#182B32]/70">
                          {item.subCategory}
                        </span>
                      )}

                      {item.bestseller && (
                        <span className="border border-[#B77B54]/30 bg-[#B77B54]/10 px-3 py-1 text-[9px] font-medium tracking-wider text-[#B77B54]">
                          BESTSELLER
                        </span>
                      )}
                    </div>

                    <p className="text-[15px] font-semibold text-[#182B32]">
                      ₹{item.price}
                    </p>
                  </div>

                  {/* Delete Button */}
                  <div className="flex items-center justify-end border-t border-[#182B32]/10 pt-3 sm:border-0 sm:pt-0">
                    <button
                      type="button"
                      disabled={deletingId === item._id}
                      onClick={() => removeList(item._id)}
                      className="flex items-center gap-2 border border-[#B77B54]/30 px-4 py-2.5 text-[9px] font-semibold tracking-[0.15em] text-[#B77B54] transition-all duration-300 hover:bg-[#B77B54] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <FaTrashAlt className="text-[11px]" />
                      {deletingId === item._id ? "REMOVING..." : "REMOVE"}
                    </button>
                  </div>

                </div>
              ))}
            </div>

          ) : (

            /* Empty State */
            <div className="flex min-h-[300px] flex-col items-center justify-center border border-dashed border-[#182B32]/20 bg-white px-5 text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#E9E2D6] text-[#182B32]">
                <FaBoxOpen className="text-[25px]" />
              </div>

              <h2 className="font-serif text-[23px] text-[#182B32]">
                No Products Found
              </h2>

              <p className="mt-2 max-w-[300px] text-[11px] leading-5 text-[#182B32]/45">
                Your product collection is currently empty.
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

export default Lists
