import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import Navbar from "../components/Navbar";
import { CartContext } from "../context/CartContext";
import toast from "react-hot-toast";
import Footer from "../components/Footer";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  useEffect(() => {
    if (product) {
      document.title = product.title;
    }
  }, [product]);

  if (!product) {
    return (
      <div className="text-center mt-20 text-3xl">
        Loading...
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto p-8">

        <div className="grid md:grid-cols-2 gap-10">

          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full rounded-xl"
          />

          <div>

            <h1 className="text-4xl font-bold">
              {product.title}
            </h1>

            <p className="text-yellow-500 mt-3">
              ⭐ {product.rating}
            </p>

            <p className="mt-4 text-gray-600">
              {product.description}
            </p>

            <h2 className="text-3xl font-bold mt-6">
              ₹ {product.price}
            </h2>

            <button
              onClick={() => {
                addToCart(product);
                toast.success("Added To Cart");
              }}
              className="bg-black text-white px-6 py-3 rounded mt-6"
            >
              Add To Cart
            </button>

          </div>

        </div>

      </div>
      <Footer />
    </>
  );
}

export default ProductDetails;