import { fetchProducts, fetchCategories } from "../lib/api";
import ProductsClient from "./products-client";
import { Category } from "../lib/types";

export default async function ProductsPage() {
  // Fetch products + categories on server (fast with caching)
  const [{ products }, categories] = await Promise.all([
    fetchProducts(60),
    fetchCategories(),
  ]);

  const normalizedCategories: Category[] = categories.map((c: string) => ({
    name: c.charAt(0).toUpperCase() + c.slice(1),
    slug: c,
  }));

  return (
    <main className="p-6">
      <h2 className="text-2xl font-bold mb-6">Products</h2>

      {/* Hydrate client component with initial data */}
      <ProductsClient initialProducts={products} categories={normalizedCategories} />
    </main>
  );
}
