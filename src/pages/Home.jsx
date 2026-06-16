import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    document.title = "ShopHub";
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="text-center mt-20 text-3xl">
        Loading Products...
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <div className="p-8">
        <h1 className="text-4xl font-bold mb-6">
          Products
        </h1>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-3 rounded w-full mb-6"
        />

        <div className="flex gap-3 mb-6 flex-wrap">
          <button
            onClick={() => setCategory("all")}
            className="bg-black text-white px-4 py-2 rounded"
          >
            All
          </button>

          <button
            onClick={() => setCategory("beauty")}
            className="bg-gray-200 px-4 py-2 rounded"
          >
            Beauty
          </button>

          <button
            onClick={() => setCategory("fragrances")}
            className="bg-gray-200 px-4 py-2 rounded"
          >
            Fragrances
          </button>

          <button
            onClick={() => setCategory("furniture")}
            className="bg-gray-200 px-4 py-2 rounded"
          >
            Furniture
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <h2 className="text-center text-xl font-semibold mt-6">
            No products found
          </h2>
        )}
      </div>
      <Footer />
    </>
  );
}

export default Home;