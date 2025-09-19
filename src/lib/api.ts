import { Product } from "../lib/types";

const BASE = "https://dummyjson.com";

export async function fetchProducts(limit = 60) {
  const res = await fetch(`${BASE}/products?limit=${limit}`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error("Failed to fetch products");
  const json = await res.json();
  console.log(json);
  return json as { products: Product[] };
}

export async function fetchProduct(id: string | number) {
  console.log(`${BASE}/products/${id}`);
  const res = await fetch(`${BASE}/products/${id}`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error("Failed to fetch product");
  return (await res.json()) as Product;
}

export async function fetchCategories() {
  const res = await fetch(`${BASE}/products/categories`, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error("Failed to fetch categories");
  return (await res.json()) as string[];
}
