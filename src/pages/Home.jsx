import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import ProductSkeleton from "../components/ProductSkeleton";
import axios from "axios";

import {
  setSearch,
  setCategory,
  setSort,
  setMaxPrice,
} from "../features/filters/filterSlice";

function Home() {
  const dispatch = useDispatch();

  const { search, category, maxPrice, sort } = useSelector(
    (state) => state.filters,
  );

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  // Debounced Search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch Products and Categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const [productResponse, categoryResponse] = await Promise.all([
          axios.get("https://fakestoreapi.com/products"),
          axios.get("https://fakestoreapi.com/products/categories"),
        ]);

        setProducts(productResponse.data);
        setCategories(categoryResponse.data);
      } catch (err) {
        console.error("API Error:", err);

        setError(
          err.message || "Products could not be loaded. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Search, Category, Price and Sorting
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase());

      const matchesCategory =
        category === "all" || product.category === category;

      const matchesPrice = product.price <= maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    });

    if (sort === "low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high-low") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, debouncedSearch, category, maxPrice, sort]);

  return (
    <div id="home" className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-primary text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to ShopEase
          </h1>

          <p className="text-lg text-purple-100 mb-6">
            Discover amazing products at great prices.
          </p>

          <a
            href="#products"
            className="inline-block bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-purple-100 transition"
          >
            Shop Now
          </a>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Our Products</h2>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-5 mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <input
            type="text"
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
            placeholder="Search products..."
            className="border rounded-lg px-4 py-3 outline-primary"
          />

          {/* Category */}
          <select
            value={category}
            onChange={(e) => dispatch(setCategory(e.target.value))}
            className="border rounded-lg px-4 py-3"
          >
            <option value="all">All Categories</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          {/* Sorting */}
          <select
            value={sort}
            onChange={(e) => dispatch(setSort(e.target.value))}
            className="border rounded-lg px-4 py-3"
          >
            <option value="recommended">Recommended</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>

          {/* Price Range Slider */}
          <div className="flex flex-col justify-center">
            <div className="flex justify-between mb-2">
              <label className="font-semibold text-gray-700">Max Price</label>

              <span className="text-primary font-bold">${maxPrice}</span>
            </div>

            <input
              type="range"
              min="0"
              max="1000"
              step="10"
              value={maxPrice}
              onChange={(e) => dispatch(setMaxPrice(Number(e.target.value)))}
              className="w-full accent-purple-700 cursor-pointer"
            />
          </div>
        </div>

        {/* Product List */}

        {loading ? (
          // Loading Skeleton
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </div>
        ) : error ? (
          // API Error Message
          <div className="text-center py-10">
            <p className="text-red-600 font-semibold mb-4">{error}</p>

            <button
              onClick={() => window.location.reload()}
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-purple-800 transition"
            >
              Try Again
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          // No Products Found
          <p className="text-center text-gray-600 py-10">No products found.</p>
        ) : (
          // Actual Products
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-6">
        <p>© 2026 ShopEase. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
