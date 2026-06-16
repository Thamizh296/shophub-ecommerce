import { useContext } from "react";
import Navbar from "../components/Navbar";
import { CartContext } from "../context/CartContext";
import Footer from "../components/Footer";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <>
      <Navbar />

      <div className="p-8">
        <h1 className="text-4xl font-bold mb-6">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <h2>Your cart is empty</h2>
        ) : (
          <>
            {cart.map((item, index) => (
              <div
                key={index}
                className="border p-4 mb-4 flex justify-between items-center"
              >
                <div>
                  <h2 className="font-bold">
                    {item.title}
                  </h2>

                  <p>
                    ₹ {item.price}
                  </p>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="bg-gray-100 p-6 rounded-lg mt-6">
              <h2 className="text-2xl font-bold">
                Total: ₹ {total.toFixed(2)}
              </h2>
            </div>
          </>
        )}
      </div>
      <Footer />
    </>
  );
}

export default Cart;