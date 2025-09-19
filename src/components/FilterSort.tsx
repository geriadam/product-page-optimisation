"use client";

import { Category } from "../lib/types";

type Props = {
  categories: Category[];
  category: string;
  setCategory: (c: string) => void;
  sortOrder: "asc" | "desc";
  setSortOrder: (s: "asc" | "desc") => void;
};

export default function FilterSort({
  categories,
  category,
  setCategory,
  sortOrder,
  setSortOrder,
}: Props) {
  return (
    <div className="flex flex-wrap gap-4 mb-6">
      {/* Category Filter */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border px-3 py-2 rounded-md"
      >
        <option value="all">All Categories</option>
        {categories.map((cat) => (
          <option key={cat.name} value={cat.slug}>
            {cat.name}
          </option>
        ))}
      </select>

      {/* Sort Order */}
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
        className="border px-3 py-2 rounded-md"
      >
        <option value="asc">Price: Low → High</option>
        <option value="desc">Price: High → Low</option>
      </select>
    </div>
  );
}
