import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addProduct } from "../api/product";
import { FaPills, FaRupeeSign, FaBoxes, FaImage, FaTag } from "react-icons/fa";

export default function AddProduct() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const categories = [
    "Prescription",
    "Wellness",
    "Personal Care",
    "Baby & Mother",
  ];

  async function handleSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const description = form.description.value;
    const price = parseFloat(form.price.value);
    const image = form.image.value;
    const category = form.category.value;
    const stock = parseInt(form.stock.value) || 200;

    try {
      setLoading(true);
      await addProduct({ name, description, price, image, stock, category });
      navigate("/products");
    } catch (error) {
      console.error("Failed to create product:", error);
      alert("Failed to create product");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
        {/* Header */}
        <h1 className="text-3xl font-bold text-center text-green-700 mb-6">
          🏥 Add New Product
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Fill in the details below to add a product to your pharmacy
          collection.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/*  Name */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-1">
              <FaPills className="mr-2 text-indigo-500" /> Product Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter product name"
              required
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/*  Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              placeholder="Write a short description..."
              required
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/*  Price */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-1">
              <FaRupeeSign className="mr-2 text-green-500" /> Price (in ₹)
            </label>
            <input
              type="number"
              name="price"
              id="price"
              placeholder="199.00"
              required
              step="0.01"
              min="0"
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/*  Stock */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-1">
              <FaBoxes className="mr-2 text-purple-500" /> Stock
            </label>
            <input
              type="number"
              name="stock"
              id="stock"
              placeholder="200"
              min="1"
              defaultValue="200"
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-1">
              <FaImage className="mr-2 text-pink-500" /> Image URL
            </label>
            <input
              type="url"
              id="image"
              name="image"
              placeholder="https://example.com/image.jpg"
              required
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* Category */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-1">
              <FaTag className="mr-2 text-yellow-500" /> Category
            </label>
            <select
              id="category"
              name="category"
              required
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="">-- Select Category --</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-green-500 to-emerald-600 hover:opacity-90 rounded-lg shadow-md disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
