
import React, { useContext, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { shopDataContext } from "../context/ShopContext";
import { toast } from "react-toastify";
import { FaArrowRight, FaCheck } from "react-icons/fa";
import RelatedProduct from "../component/RelatedProduct";
import Title from "../component/Title";

function ProductDetail() {
  const { productId } = useParams();

  const { products = [], currency, addtoCart } =
    useContext(shopDataContext);

  const productData = useMemo(
    () => products.find((item) => item._id === productId),
    [products, productId]
  );

  const [selectedImage, setSelectedImage] = useState("");
  const [size, setSize] = useState("");

  const images = useMemo(() => {
    if (!productData) return [];

    return [
      productData.image1,
      productData.image2,
      productData.image3,
      productData.image4
    ].filter(Boolean);
  }, [productData]);

  useEffect(() => {
    setSelectedImage(images[0] || "");
    setSize("");
  }, [productId, images]);

  const handleAddToCart = () => {
    if (!size) {
      toast.error("Please select a size!");
      return;
    }

    addtoCart(productData._id, size);
    toast.success("Added to Cart!");
  };

  if (!products.length) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center bg-[#FAF9F6]">
        <p className="text-sm tracking-widest text-[#182B32]">
          LOADING COLLECTION...
        </p>
      </div>
    );
  }

  if (!productData) {
    return (
      <div className="min-h-screen pt-32 px-5 flex flex-col items-center justify-center bg-[#FAF9F6] text-center">
        <h2 className="font-serif text-3xl text-[#182B32]">
          Product not found
        </h2>

        <p className="text-sm text-[#777D7B] mt-4">
          This product may no longer be available.
        </p>
      </div>
    );
  }

  const sizes = productData.sizes || [];

  return (
    <main className="bg-[#FAF9F6] pt-[68px] pb-20">

      {/* Breadcrumb */}
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-14 py-6">
        <p className="text-[10px] tracking-[0.15em] text-[#858D89]">
          HOME / COLLECTIONS /{" "}
          <span className="text-[#182B32]">
            {productData.name?.toUpperCase()}
          </span>
        </p>
      </div>

      {/* Product Section */}
      <section className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">

          {/* Image Gallery */}
          <div className="flex flex-col-reverse sm:flex-row gap-4">

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(image)}
                    className={`w-[68px] h-[85px] sm:w-[85px] sm:h-[105px] shrink-0 overflow-hidden border transition-all ${
                      selectedImage === image
                        ? "border-[#182B32]"
                        : "border-[#E5E0D7] hover:border-[#B77B54]"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${productData.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Main Image */}
            <div className="flex-1 aspect-[4/5] bg-[#E9E2D6] overflow-hidden">
              {selectedImage && (
                <img
                  src={selectedImage}
                  alt={productData.name}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
              )}
            </div>
          </div>

          {/* Product Information */}
          <div className="flex flex-col pt-2 lg:pt-8">

            <p className="text-[10px] tracking-[0.3em] text-[#B77B54] mb-5">
              VASTRA COLLECTION
            </p>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight text-[#182B32]">
              {productData.name}
            </h1>

            <div className="mt-6 flex items-center gap-3">
              <span className="text-2xl font-medium text-[#182B32]">
                {currency}{productData.price}
              </span>

              <span className="text-[10px] tracking-widest text-[#858D89]">
                INCLUSIVE OF DISPLAYED PRICE
              </span>
            </div>

            <div className="w-full h-px bg-[#E5E0D7] my-8" />

            {/* Description */}
            <div>
              <h3 className="text-xs tracking-[0.2em] font-semibold text-[#182B32] mb-4">
                PRODUCT DESCRIPTION
              </h3>

              <p className="text-sm leading-7 text-[#626B68]">
                {productData.description ||
                  "Explore this piece from the Vastra collection."}
              </p>
            </div>

            {/* Product Category */}
            <div className="flex flex-wrap gap-x-8 gap-y-3 mt-7 text-xs text-[#777D7B]">
              {productData.category && (
                <p>
                  CATEGORY:{" "}
                  <span className="text-[#182B32]">
                    {productData.category}
                  </span>
                </p>
              )}

              {productData.subCategory && (
                <p>
                  TYPE:{" "}
                  <span className="text-[#182B32]">
                    {productData.subCategory}
                  </span>
                </p>
              )}
            </div>

            <div className="w-full h-px bg-[#E5E0D7] my-8" />

            {/* Size Selection */}
            <div>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xs tracking-[0.2em] font-semibold text-[#182B32]">
                  SELECT YOUR SIZE
                </h3>

                <span className="text-[10px] text-[#B77B54] tracking-wider">
                  {size ? `SELECTED: ${size}` : "CHOOSE A SIZE"}
                </span>
              </div>

              {sizes.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {sizes.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => setSize(item)}
                      className={`min-w-[52px] h-[48px] px-4 border text-xs tracking-wider transition-all ${
                        size === item
                          ? "bg-[#182B32] text-[#FAF9F6] border-[#182B32]"
                          : "bg-transparent text-[#182B32] border-[#D8D2C8] hover:border-[#B77B54]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#777D7B]">
                  Size information is currently unavailable.
                </p>
              )}
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={sizes.length === 0}
              className="w-full mt-9 py-5 px-6 bg-[#182B32] text-[#FAF9F6] flex items-center justify-center gap-4 text-xs tracking-[0.2em] font-semibold hover:bg-[#B77B54] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ADD TO BAG
              <FaArrowRight />
            </button>

            {/* Highlights */}
            <div className="mt-9 space-y-4">
              <div className="flex items-center gap-3 text-xs text-[#626B68]">
                <FaCheck className="text-[#B77B54]" />
                Carefully selected Vastra collection
              </div>

              <div className="flex items-center gap-3 text-xs text-[#626B68]">
                <FaCheck className="text-[#B77B54]" />
                Secure shopping experience
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-14 mt-24 md:mt-32">
        <div className="border-t border-[#E5E0D7] pt-12">
          <Title text1="PRODUCT" text2="DETAILS" align="left" />

          <div className="mt-8 max-w-[850px]">
            <p className="text-sm text-[#626B68] leading-8">
              {productData.description ||
                "Discover this piece from the Vastra collection."}
            </p>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <div className="mt-16">
        <RelatedProduct
          category={productData.category}
          subCategory={productData.subCategory}
          currentProductId={productData._id}
        />
      </div>
    </main>
  );
}

export default ProductDetail;
