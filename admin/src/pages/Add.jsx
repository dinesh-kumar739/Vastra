
import React, { useState, useContext, useEffect } from 'react'
import axios from 'axios'
import Nav from '../component/Nav'
import Sidebar from '../component/Sidebar'
import img from "../assets/upload.jpeg"
import { authDataContext } from '../context/AuthContext'
import { toast } from 'react-toastify'
import Loading from '../component/Loading'

function ImageUpload({ image, setImage, id, required = false }) {
  const [preview, setPreview] = useState("")

  useEffect(() => {
    if (!image) {
      setPreview("")
      return
    }

    const objectUrl = URL.createObjectURL(image)
    setPreview(objectUrl)

    return () => URL.revokeObjectURL(objectUrl)
  }, [image])

  return (
    <label
      htmlFor={id}
      className="group flex h-[105px] w-[105px] cursor-pointer items-center justify-center overflow-hidden border border-[#182B32]/15 bg-[#FAF9F6] p-2 transition-all duration-300 hover:border-[#B77B54] sm:h-[120px] sm:w-[120px]"
    >
      <img
        src={preview || img}
        alt={`Product upload ${id}`}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <input
        type="file"
        id={id}
        accept="image/*"
        hidden
        required={required}
        onChange={(e) => setImage(e.target.files?.[0] || false)}
      />
    </label>
  )
}

function Add() {
  const [image1, setImage1] = useState(false)
  const [image2, setImage2] = useState(false)
  const [image3, setImage3] = useState(false)
  const [image4, setImage4] = useState(false)

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("Men")
  const [price, setPrice] = useState("")
  const [subCategory, setSubCategory] = useState("TopWear")
  const [bestseller, setBestseller] = useState(false)
  const [sizes, setSizes] = useState([])
  const [loading, setLoading] = useState(false)

  const { serverUrl } = useContext(authDataContext)

  const inputStyle = "w-full rounded-sm border border-[#182B32]/15 bg-[#FAF9F6] px-4 py-3 text-[13px] text-[#182B32] outline-none transition-all duration-300 placeholder:text-[#182B32]/35 focus:border-[#B77B54] focus:ring-2 focus:ring-[#B77B54]/10"

  const labelStyle = "mb-2 block text-[10px] font-semibold tracking-[0.13em] text-[#182B32]/75"

  const sectionStyle = "border border-[#182B32]/10 bg-white p-5 shadow-[0_4px_20px_rgba(24,43,50,0.025)] sm:p-7"

  const handleSize = (size) => {
    setSizes((prev) =>
      prev.includes(size)
        ? prev.filter((item) => item !== size)
        : [...prev, size]
    )
  }

  const resetForm = () => {
    setName("")
    setDescription("")
    setImage1(false)
    setImage2(false)
    setImage3(false)
    setImage4(false)
    setPrice("")
    setBestseller(false)
    setCategory("Men")
    setSubCategory("TopWear")
    setSizes([])
  }

  const handleAddProduct = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const formData = new FormData()

      formData.append("name", name)
      formData.append("description", description)
      formData.append("price", price)
      formData.append("category", category)
      formData.append("subCategory", subCategory)
      formData.append("bestseller", bestseller)
      formData.append("sizes", JSON.stringify(sizes))

      if (image1) formData.append("image1", image1)
      if (image2) formData.append("image2", image2)
      if (image3) formData.append("image3", image3)
      if (image4) formData.append("image4", image4)

      const result = await axios.post(
        `${serverUrl}/api/product/addproduct`,
        formData,
        { withCredentials: true }
      )

      console.log(result.data)
      toast.success("Add Product Successfully")

      if (result.data) {
        resetForm()
      }
    } catch (error) {
      console.log(error)
      toast.error("Add Listing Failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF9F6] text-[#182B32]">
      <Nav />
      <Sidebar />

      <main className="min-h-screen pl-[68px] pt-[68px] md:pl-[230px]">
        <div className="mx-auto max-w-[1300px] px-4 py-8 sm:px-7 sm:py-10 lg:px-10">

          {/* Heading */}
          <div className="mb-8">
            <p className="mb-3 text-[9px] font-semibold tracking-[0.25em] text-[#B77B54]">
              VASTRA / PRODUCT MANAGEMENT
            </p>

            <h1 className="font-serif text-[32px] text-[#182B32] sm:text-[40px]">
              Add New Product
            </h1>

            <p className="mt-2 text-[12px] leading-6 text-[#182B32]/50">
              Add a new piece to your collection and manage its details.
            </p>
          </div>

          <div className="mb-8 h-px w-full bg-[#182B32]/10" />

          <form onSubmit={handleAddProduct} className="flex flex-col gap-6">

            {/* Image Upload */}
            <section className={sectionStyle}>
              <div className="mb-6">
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#182B32]">
                  PRODUCT PHOTOGRAPHY
                </p>
                <p className="mt-1 text-[11px] text-[#182B32]/45">
                  Upload product images for your store
                </p>
              </div>

              <div className="flex flex-wrap gap-3 sm:gap-5">
                <ImageUpload image={image1} setImage={setImage1} id="image1" />
                <ImageUpload image={image2} setImage={setImage2} id="image2" required />
                <ImageUpload image={image3} setImage={setImage3} id="image3" required />
                <ImageUpload image={image4} setImage={setImage4} id="image4" required />
              </div>

              <p className="mt-4 text-[10px] text-[#182B32]/40">
                Select images from your device. Images 2, 3 and 4 are required by the current form.
              </p>
            </section>

            {/* Basic Information */}
            <section className={sectionStyle}>
              <div className="mb-6">
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#182B32]">
                  BASIC INFORMATION
                </p>
                <p className="mt-1 text-[11px] text-[#182B32]/45">
                  Give your product a name and description
                </p>
              </div>

              <div className="mb-5">
                <label className={labelStyle}>PRODUCT NAME</label>
                <input
                  type="text"
                  placeholder="Enter product name"
                  className={inputStyle}
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>PRODUCT DESCRIPTION</label>
                <textarea
                  placeholder="Describe the product, its details and features..."
                  className={`${inputStyle} min-h-[125px] resize-y`}
                  onChange={(e) => setDescription(e.target.value)}
                  value={description}
                  required
                />
              </div>
            </section>

            {/* Category and Price */}
            <section className={sectionStyle}>
              <div className="mb-6">
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#182B32]">
                  PRODUCT DETAILS
                </p>
                <p className="mt-1 text-[11px] text-[#182B32]/45">
                  Set the category and pricing
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                <div>
                  <label className={labelStyle}>CATEGORY</label>
                  <select
                    className={inputStyle}
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                    <option value="Kids">Kids</option>
                  </select>
                </div>

                <div>
                  <label className={labelStyle}>SUB-CATEGORY</label>
                  <select
                    className={inputStyle}
                    value={subCategory}
                    onChange={(e) => setSubCategory(e.target.value)}
                  >
                    <option value="TopWear">Topwear</option>
                    <option value="BottomWear">Bottomwear</option>
                    <option value="WinterWear">Winterwear</option>
                  </select>
                </div>

                <div>
                  <label className={labelStyle}>PRICE (₹)</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Enter price"
                    className={inputStyle}
                    onChange={(e) => setPrice(e.target.value)}
                    value={price}
                    required
                  />
                </div>

              </div>
            </section>

            {/* Sizes */}
            <section className={sectionStyle}>
              <div className="mb-5">
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#182B32]">
                  AVAILABLE SIZES
                </p>
                <p className="mt-1 text-[11px] text-[#182B32]/45">
                  Select all sizes available for this product
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {["S", "M", "L", "XL", "XXL"].map((size) => (
                  <button
                    type="button"
                    key={size}
                    onClick={() => handleSize(size)}
                    className={`flex h-11 min-w-[52px] items-center justify-center border px-4 text-[11px] font-semibold tracking-wider transition-all duration-300 ${
                      sizes.includes(size)
                        ? "border-[#182B32] bg-[#182B32] text-[#FAF9F6]"
                        : "border-[#182B32]/15 bg-[#FAF9F6] text-[#182B32] hover:border-[#B77B54] hover:text-[#B77B54]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </section>

            {/* Bestseller */}
            <section className={sectionStyle}>
              <label className="flex cursor-pointer items-center gap-4">
                <input
                  type="checkbox"
                  checked={bestseller}
                  onChange={(e) => setBestseller(e.target.checked)}
                  className="h-4 w-4 cursor-pointer accent-[#182B32]"
                />

                <div>
                  <p className="text-[11px] font-semibold tracking-[0.1em] text-[#182B32]">
                    ADD TO BESTSELLER
                  </p>
                  <p className="mt-1 text-[10px] text-[#182B32]/45">
                    Mark this product as a bestseller
                  </p>
                </div>
              </label>
            </section>

            {/* Submit */}
            <div className="flex flex-col items-start gap-3 border-t border-[#182B32]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[10px] text-[#182B32]/40">
                Please review the product details before submitting.
              </p>

              <button
                type="submit"
                disabled={loading}
                className="flex min-w-[180px] items-center justify-center gap-3 bg-[#182B32] px-8 py-4 text-[10px] font-semibold tracking-[0.18em] text-[#FAF9F6] transition-all duration-300 hover:bg-[#B77B54] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? <Loading /> : "ADD PRODUCT"}
              </button>
            </div>

          </form>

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

export default Add
