
import React, { useContext, useMemo, useState } from "react";
import { FaSlidersH, FaTimes, FaChevronDown } from "react-icons/fa";
import { shopDataContext } from "../context/ShopContext";
import Title from "../component/Title";
import Card from "../component/Card";

function Collections() {
  const {
    products = [],
    search,
    showSearch
  } = useContext(shopDataContext);

  const [showFilter, setShowFilter] = useState(false);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relavent");

  const categories = ["Men", "Women", "Kids"];

  const subCategories = [
    { value: "TopWear", label: "Top Wear" },
    { value: "BottomWear", label: "Bottom Wear" },
    { value: "WinterWear", label: "Winter Wear" }
  ];

  const toggleCategory = (value) => {
    setCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const toggleSubCategory = (value) => {
    setSubCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const clearFilters = () => {
    setCategory([]);
    setSubCategory([]);
    setSortType("relavent");
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (showSearch && search?.trim()) {
      const searchTerm = search.trim().toLowerCase();

      result = result.filter((item) =>
        item.name?.toLowerCase().includes(searchTerm)
      );
    }

    if (category.length > 0) {
      result = result.filter((item) =>
        category.includes(item.category)
      );
    }

    if (subCategory.length > 0) {
      result = result.filter((item) =>
        subCategory.includes(item.subCategory)
      );
    }

    if (sortType === "low-high") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortType === "high-low") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    }

    return result;
  }, [products, search, showSearch, category, subCategory, sortType]);

  const FilterContent = () => (
    <div className="space-y-8">

      {/* Category */}
      <div>
        <h3 className="text-xs tracking-[0.2em] text-[#182B32] font-semibold mb-5">
          CATEGORY
        </h3>

        <div className="space-y-4">
          {categories.map((item) => (
            <label
              key={item}
              className="flex items-center gap-3 text-sm text-[#626B68] cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={category.includes(item)}
                onChange={() => toggleCategory(item)}
                className="w-4 h-4 accent-[#182B32] cursor-pointer"
              />

              <span className="group-hover:text-[#B77B54] transition-colors">
                {item}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="h-px bg-[#E5E0D7]" />

      {/* Subcategory */}
      <div>
        <h3 className="text-xs tracking-[0.2em] text-[#182B32] font-semibold mb-5">
          PRODUCT TYPE
        </h3>

        <div className="space-y-4">
          {subCategories.map((item) => (
            <label
              key={item.value}
              className="flex items-center gap-3 text-sm text-[#626B68] cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={subCategory.includes(item.value)}
                onChange={() => toggleSubCategory(item.value)}
                className="w-4 h-4 accent-[#182B32] cursor-pointer"
              />

              <span className="group-hover:text-[#B77B54] transition-colors">
                {item.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="h-px bg-[#E5E0D7]" />

      <button
        onClick={clearFilters}
        className="text-[10px] tracking-[0.2em] text-[#B77B54] border-b border-[#B77B54] pb-1 hover:text-[#182B32] hover:border-[#182B32] transition-colors"
      >
        CLEAR ALL FILTERS
      </button>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#FAF9F6] pt-[68px] pb-24 md:pb-16">

      {/* Page heading */}
      <section className="bg-[#E9E2D6] px-5 sm:px-10 py-14 md:py-20 text-center">
        <p className="text-[10px] tracking-[0.35em] text-[#B77B54] mb-5">
          FIND YOUR STYLE
        </p>

        <Title text1="THE" text2="COLLECTION" />

        <p className="max-w-[520px] mx-auto text-sm text-[#626B68] leading-7 mt-5">
          Explore our collection and discover pieces that bring together
          comfort, confidence and timeless style.
        </p>
      </section>

      {/* Main content */}
      <section className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 py-12 md:py-16">

        {/* Mobile filter button */}
        <div className="flex md:hidden items-center justify-between mb-7">
          <button
            onClick={() => setShowFilter((prev) => !prev)}
            className="flex items-center gap-3 border border-[#D8D2C8] px-5 py-3 text-xs tracking-widest text-[#182B32]"
          >
            {showFilter ? <FaTimes /> : <FaSlidersH />}
            {showFilter ? "CLOSE FILTERS" : "FILTER"}
          </button>

          <span className="text-xs text-[#777D7B]">
            {filteredProducts.length} Products
          </span>
        </div>

        <div className="flex flex-col md:flex-row gap-10 lg:gap-14">

          {/* Sidebar */}
          <aside className="hidden md:block w-full md:w-[220px] lg:w-[250px] shrink-0">
            <div className="sticky top-[100px] border border-[#E5E0D7] bg-white p-6 lg:p-7">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-sm font-semibold tracking-[0.2em] text-[#182B32]">
                  FILTERS
                </h2>

                <FaSlidersH className="text-[#B77B54]" />
              </div>

              <FilterContent />
            </div>
          </aside>

          {/* Mobile filter panel */}
          {showFilter && (
            <div className="md:hidden border border-[#E5E0D7] bg-white p-6">
              <FilterContent />
            </div>
          )}

          {/* Products */}
          <div className="flex-1 min-w-0">

            {/* Toolbar */}
            <div className="hidden md:flex items-center justify-between border-b border-[#E5E0D7] pb-6 mb-8">
              <div>
                <p className="text-sm text-[#182B32] font-medium">
                  Showing {filteredProducts.length} Products
                </p>

                <p className="text-xs text-[#8A918E] mt-1">
                  Discover your next favourite look
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[10px] tracking-widest text-[#777D7B]">
                  SORT BY
                </span>

                <select
                  value={sortType}
                  onChange={(e) => setSortType(e.target.value)}
                  className="bg-transparent border border-[#D8D2C8] px-4 py-3 text-xs text-[#182B32] outline-none cursor-pointer focus:border-[#B77B54]"
                >
                  <option value="relavent">Relevance</option>
                  <option value="low-high">Price: Low to High</option>
                  <option value="high-low">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Mobile sorting */}
            <div className="md:hidden flex justify-end mb-6">
              <select
                value={sortType}
                onChange={(e) => setSortType(e.target.value)}
                className="bg-transparent border border-[#D8D2C8] px-3 py-2 text-xs text-[#182B32] outline-none"
              >
                <option value="relavent">Relevance</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
              </select>
            </div>

            {/* Product grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-9">
                {filteredProducts.map((item) => (
                  <Card
                    key={item._id}
                    id={item._id}
                    name={item.name}
                    price={item.price}
                    image={item.image1}
                  />
                ))}
              </div>
            ) : (
              <div className="min-h-[350px] flex flex-col items-center justify-center text-center px-5">
                <p className="font-serif text-3xl text-[#182B32]">
                  Nothing found.
                </p>

                <p className="text-sm text-[#777D7B] mt-4 max-w-[350px] leading-6">
                  We couldn't find products matching your selection.
                  Try changing your search or filters.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-7 bg-[#182B32] text-white px-7 py-3 text-[10px] tracking-[0.2em] hover:bg-[#B77B54] transition-colors"
                >
                  CLEAR FILTERS
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Collections;
