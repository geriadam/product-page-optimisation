export default async function ProductPage(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  const url = `https://dummyjson.com/products/${id}`;
  console.log("Fetching:", url);

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to fetch product: ${res.status} ${res.statusText}`);
  }

  const product = await res.json();

  return <pre>{JSON.stringify(product, null, 2)}</pre>;
}
