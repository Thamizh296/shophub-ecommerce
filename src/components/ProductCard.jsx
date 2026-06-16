import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="border rounded-xl p-4 shadow hover:shadow-xl transition duration-300 hover:-translate-y-2">

      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-48 w-full object-cover rounded-lg"
      />

      <h2 className="font-bold mt-4 text-lg">
        {product.title}
      </h2>

      <p className="text-yellow-500">
        ⭐ {product.rating}
      </p>

      <p className="font-semibold mt-2">
        ₹ {product.price}
      </p>

      <Link
        to={`/product/${product.id}`}
        className="block mt-4 bg-black text-white text-center py-2 rounded-lg"
      >
        View Product
      </Link>

    </div>
  );
}

export default ProductCard;