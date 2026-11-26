import { Link } from "react-router-dom";
import { useSelector } from "react-redux";


function Navbar() {
  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">

        <Link to="/" className="text-2xl font-bold text-primary">
          ShopEase
        </Link>

        <div className="flex items-center gap-6 text-gray-700 font-medium">
          <Link to="/" className="hover:text-primary">Home</Link>

          <Link to="/cart" className="hover:text-primary">
            Cart ({cartCount})
          </Link>

          <Link to="/wishlist" className="hover:text-primary">
            Wishlist ({wishlistItems.length})
          </Link>
          <Link to="/login"
          className="hover:text-primary">
            Login
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;