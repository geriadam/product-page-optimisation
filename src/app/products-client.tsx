"use client";

import { useState, useMemo } from "react";
import { Product, Category } from "../lib/types";
import FilterSort from "../components/FilterSort";
import ProductCard from "../components/ProductCard";

type Props = {
  initialProducts: Product[];
  categories: Category[];
};

export default function ProductsClient({ initialProducts, categories }: Props) {
  const [category, setCategory] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // Derived products list (filter + sort)
  const filteredProducts = useMemo(() => {
    let items = [...initialProducts];

    if (category !== "all") {
      items = items.filter((p) => p.category === category);
    }

    items.sort((a, b) =>
      sortOrder === "asc" ? a.price - b.price : b.price - a.price
    );

    return items;
  }, [initialProducts, category, sortOrder]);

  return (
    <>
      <FilterSort
        categories={categories}
        category={category}
        setCategory={setCategory}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      {filteredProducts.length === 0 ? (
        <p className="text-gray-500">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </>
  );
}
