import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeFromWishlist } from "../features/wishlist/wishlistSlice";
import { addToCart } from "../features/cart/cartSlice";

function Wishlist() {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <Link to="/" className="text-primary font-semibold">
          ← Continue Shopping
        </Link>

        <h1 className="text-3xl font-bold my-6">My Wishlist</h1>

        {wishlistItems.length === 0 ? (
          <p className="bg-white p-6 rounded-lg">
            Your wishlist is empty.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-sm p-4"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-40 w-full object-contain mb-4"
                />

                <h2 className="font-semibold">{item.title}</h2>

                <p className="text-primary font-bold my-3">
                  ${item.price}
                </p>

                <button
                  onClick={() => dispatch(addToCart(item))}
                  className="w-full bg-primary text-white py-2 rounded-lg mb-2"
                >
                  Add to Cart
                </button>

                <button
                  onClick={() => dispatch(removeFromWishlist(item.id))}
                  className="w-full border border-red-500 text-red-500 py-2 rounded-lg"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;