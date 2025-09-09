import React, { useEffect, useState } from "react";
import { getAllProducts, deleteProduct } from "../api/product";
import { useNavigate } from "react-router-dom";
import { addToCart, getCart } from "../api/cart";
import { FaPlus, FaShoppingCart, FaEdit, FaTrash } from "react-icons/fa";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const categories = [
    "All",
    "Prescription",
    "Wellness",
    "Personal Care",
    "Baby & Mother",
  ];

  // Fetch logged-in user from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);
  }, []);

  // Fetch products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await getAllProducts();
      let allProducts = response.products || response || [];

      // Filter by category
      if (category !== "All") {
        allProducts = allProducts.filter((p) => p.category === category);
      }

      // Filter by search
      if (search) {
        allProducts = allProducts.filter((p) =>
          p.name.toLowerCase().includes(search.toLowerCase())
        );
      }

      setProducts(allProducts);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [category, search]);

  const handleAddToCart = async (productId) => {
    try {
      await addToCart(productId, 1); // Quantity 1
      const updatedCart = await getCart();
      navigate("/cart");
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteProduct(id);
        setProducts(products.filter((p) => p._id !== id));
      } catch (err) {
        console.error("Failed to delete product:", err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-white py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <h1 className="text-3xl font-extrabold text-teal-700 drop-shadow-sm">
            Our Products
          </h1>

          {/* Search input + Add Product button */}
          <div className="flex items-center w-full md:w-auto gap-3">
            <input
              type="text"
              placeholder="🔍 Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 md:flex-none px-4 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
            
            {/* Add Product button only visible to admin */}
            {user?.role === "admin" && (
              <button
                onClick={() => navigate("/product/add")}
                className="p-3 rounded-lg bg-gradient-to-r from-teal-500 to-green-500 text-white shadow hover:scale-105 transition transform"
                title="Add Product"
              >
                <FaPlus />
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium shadow-sm transition ${
                category === cat
                  ? "bg-teal-600 text-white shadow-md scale-105"
                  : "bg-white text-gray-700 border hover:bg-teal-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {loading ? (
          <p className="text-center text-gray-500">Loading products...</p>
        ) : products.length === 0 ? (
          <p className="text-center text-gray-500">No products found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition transform hover:scale-[1.02] overflow-hidden"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover border-b"
                />
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-800 truncate">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-2">
                    {product.description}
                  </p>
                  <p className="mt-2 text-teal-600 font-bold text-lg">
                    ₹{product.price}
                  </p>

                  {/* Action Buttons */}
                  <div className="mt-4 flex justify-between items-center">
                    <button
                      onClick={() => handleAddToCart(product._id)}
                      className="flex items-center gap-1 px-3 py-2 bg-teal-600 text-white rounded-lg shadow hover:bg-teal-700 transition"
                    >
                      <FaShoppingCart className="h-4 w-4" /> Add
                    </button>

                    {/* Admin Edit/Delete buttons */}
                    {user?.role === "admin" && (
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            navigate(`/products/edit/${product._id}`)
                          }
                          className="p-2 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 transition"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(product._id)}
                          className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
