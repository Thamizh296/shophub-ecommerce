import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav className="bg-black text-white px-6 py-4 flex justify-between items-center">
      
      <Link
        to="/"
        className="text-2xl font-bold"
      >
        ShopHub
      </Link>

      <div className="flex gap-6 items-center">
        <Link
          to="/"
          className="hover:text-gray-300"
        >
          Home
        </Link>

        <Link
          to="/cart"
          className="hover:text-gray-300"
        >
          Cart ({cart.length})
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;