import { Link, useParams, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { addToCart } from "../features/cart/cartSlice";
import { addToWishlist } from "../features/wishlist/wishlistSlice";
import toast from "react-hot-toast";

function ProductDetails() {
  const { id } = useParams();
  const location = useLocation();
  const dispatch = useDispatch();

  // Get product from navigation state
  const product = location.state?.product;

  // Get wishlist items from Redux
  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );

  // Add product to cart
  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success("Product added to cart!");
  };

  // Add product to wishlist
  const handleAddToWishlist = () => {
    const alreadyAdded = wishlistItems.some(
      (item) => item.id === product.id
    );

    if (alreadyAdded) {
      toast("Already in your wishlist!");
      return;
    }

    dispatch(addToWishlist(product));
    toast.success("Added to wishlist!");
  };

  // Product not found
  if (!product || product.id !== Number(id)) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-800">
          Product not found.
        </h2>

        <Link
          to="/"
          className="text-primary font-semibold mt-4"
        >
          ← Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <Link to="/" className="text-primary font-semibold">
          ← Back to Home
        </Link>

        <div className="bg-white rounded-xl shadow-sm p-6 mt-6 grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Product Image */}
          <div className="flex items-center justify-center">
            <img
              src={product.image}
              alt={product.title}
              className="h-80 max-w-full object-contain"
            />
          </div>

          {/* Product Information */}
          <div>
            <p className="text-sm text-gray-500 capitalize">
              {product.category}
            </p>

            <h1 className="text-3xl font-bold mt-3">
              {product.title}
            </h1>

            <p className="text-2xl text-primary font-bold mt-5">
              ${product.price}
            </p>

            <p className="text-gray-600 leading-7 mt-5">
              {product.description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mt-8">
              <button
                onClick={handleAddToCart}
                className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-purple-800 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                Add to Cart
              </button>

              <button
                onClick={handleAddToWishlist}
                className="border border-primary text-primary px-6 py-3 rounded-lg hover:bg-primary hover:text-white hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                Add to Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;