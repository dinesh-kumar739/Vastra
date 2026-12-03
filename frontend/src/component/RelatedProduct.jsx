import React, { useContext, useEffect, useState } from "react";
import { shopDataContext } from "../context/ShopContext";
import Title from "./Title";
import Card from "./Card";

function RelatedProduct({ category, subCategory, currentProductId }) {
  const { products } = useContext(shopDataContext);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    if (products?.length > 0) {
      const relatedProducts = products.filter(
        (item) =>
          item.category === category &&
          item.subCategory === subCategory &&
          item._id !== currentProductId
      );

      setRelated(relatedProducts.slice(0, 4));
    } else {
      setRelated([]);
    }
  }, [products, category, subCategory, currentProductId]);

  if (!related.length) return null;

  return (
    <section className="w-full py-16 md:py-20 px-5 md:px-10 lg:px-16">
      <div className="mb-10">
        <Title text1="YOU MAY ALSO" text2="LIKE" align="left" />
        <p className="mt-3 text-sm text-[#6B7475] tracking-wide">
          Discover more pieces selected for your style.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-7 gap-y-8">
        {related.map((item) => (
          <Card
            key={item._id}
            id={item._id}
            name={item.name}
            price={item.price}
            image={item.image1}
          />
        ))}
      </div>
    </section>
  );
}

export default RelatedProduct;