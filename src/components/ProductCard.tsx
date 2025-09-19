"use client";

import Link from "next/link";
import Image from "next/image";
import type { Product } from "../lib/types";
import React from "react";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} prefetch className="block">
      <article className="border bg-white rounded-lg shadow-sm hover:shadow-md transition p-4">
        <div className="relative w-full h-48 bg-gray-100 rounded overflow-hidden">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            style={{ objectFit: "cover" }}
            priority={false}
          />
        </div>

        <h3 className="mt-3 text-lg font-semibold line-clamp-2">{product.title}</h3>
        <p className="text-sm text-slate-600 line-clamp-2 mt-1">{product.description}</p>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold">${product.price}</span>
          <span
            className={`px-2 py-1 text-xs rounded ${product.stock > 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
              }`}
          >
            {product.stock > 0 ? "In stock" : "Out of stock"}
          </span>
        </div>
      </article>
    </Link>
  );
}
