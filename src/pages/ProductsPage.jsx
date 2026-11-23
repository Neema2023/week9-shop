
import { useProducts } from "../hooks/useProducts";

function ProductsPage() {
  const { status, data, error } = useProducts({
    limit: 12,
    skip: 0,
  });

  if (status === "loading") {
    return <h2>Loading products...</h2>;
  }

  if (status === "error") {
    return <h2>Error: {error.message}</h2>;
  }

  return (
    <div className="p-6">
      <h1 className="mb-6 text-3xl font-bold">
        Mini Shop Products
      </h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {data.products.map((product) => (
          <div
            key={product.id}
            className="rounded-lg bg-white p-4 shadow"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="mb-3 h-40 w-full object-contain"
            />

            <h2 className="font-semibold text-gray-900">
              {product.title}
            </h2>

            <p className="mt-2 text-gray-700">
              ${product.price}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsPage;
