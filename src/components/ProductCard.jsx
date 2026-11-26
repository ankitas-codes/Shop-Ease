import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { addToCart } from "../features/cart/cartSlice";
import { addToWishlist } from "../features/wishlist/wishlistSlice";
import toast from "react-hot-toast";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const wishlistItems = useSelector((state) => state.wishlist.items);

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

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition p-4">
      <Link
        to={`/product/${product.id}`}
        state={{ product }}
      >
        <div className="h-48 flex items-center justify-center mb-4">
          <img
            src={product.image}
            alt={product.title}
            className="h-full max-w-full object-contain"
          />
        </div>

        <h2 className="font-semibold text-gray-800 line-clamp-2 min-h-12 hover:text-primary">
          {product.title}
        </h2>
      </Link>

      <p className="text-primary text-xl font-bold mt-3">
        ${product.price}
      </p>

      <div className="flex flex-col gap-2 mt-4">
        <button
          onClick={handleAddToCart}
          className="bg-primary text-white py-2 rounded-lg hover:opacity-90"
        >
          Add to Cart
        </button>

        <button
          onClick={handleAddToWishlist}
          className="border border-primary text-primary py-2 rounded-lg hover:bg-secondary"
        >
          Add to Wishlist
        </button>
      </div>
    </div>
  );
}

export default ProductCard;