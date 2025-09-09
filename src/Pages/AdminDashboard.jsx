import React, { useEffect, useState } from "react";
import {
  Users,
  Package,
  LogOut,
  Trash2,
  Edit,
  Save,
  X,
  Menu,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("products");
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://pharmanest.onrender.com/products");
        const data = await res.json();
        let allProducts = data.products || data || [];
        setProducts(allProducts);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();
  }, []);

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("https://pharmanest.onrender.com/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };
    fetchUsers();
  }, []);

  // Delete product
  const handleDeleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await fetch(`https://pharmanest.onrender.com/products/${id}`, {
          method: "DELETE",
        });
        setProducts(products.filter((p) => p._id !== id));
      } catch (err) {
        console.error("Error deleting product:", err);
      }
    }
  };

  // Delete user
  const handleDeleteUser = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`https://pharmanest.onrender.com/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.ok) {
          alert("User deleted successfully");
          setUsers(users.filter((u) => u._id !== id));
        } else {
          const errorData = await res.json();
          alert(errorData.message || "Failed to delete user");
        }
      } catch (err) {
        console.error("Error deleting user:", err);
        alert("Something went wrong while deleting the user");
      }
    }
  };

  // Save user edits
  const handleSaveUser = async (user) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`https://pharmanest.onrender.com/role`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ userId: user._id, newRole: user.role }),
      });

      if (res.ok) {
        setUsers(
          users.map((u) =>
            u._id === user._id ? { ...u, role: user.role, name: user.name } : u
          )
        );
        setEditingUser(null);
      } else {
        const errorData = await res.json();
        alert(errorData.message || "Failed to update user");
      }
    } catch (err) {
      console.error("Error updating user:", err);
      alert("Something went wrong while updating user");
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("isAuthenticated");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50">
      {/* Mobile Topbar */}
      <header className="md:hidden flex items-center justify-between bg-green-700 text-white p-4 shadow">
        <h2 className="text-xl font-bold">PharmaNest Admin</h2>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          <Menu size={24} />
        </button>
      </header>

      {/* Sidebar */}
      <aside
  className={`fixed md:static z-20 top-0 left-0 h-screen w-64 bg-green-700 text-white p-6 flex flex-col justify-between transform transition-transform duration-300 md:translate-x-0 ${
    sidebarOpen ? "translate-x-0" : "-translate-x-full"
  }`}
>
  <div>
    <h2 className="text-2xl font-bold mb-6">PharmaNest Admin</h2>
    <nav className="space-y-4">
      <button
        className={`flex items-center gap-2 p-2 rounded-lg w-full text-left ${
          activeTab === "users" ? "bg-green-900" : "hover:bg-green-800"
        }`}
        onClick={() => {
          setActiveTab("users");
          setSidebarOpen(false);
        }}
      >
        <Users size={20} /> Manage Users
      </button>
      <button
        className={`flex items-center gap-2 p-2 rounded-lg w-full text-left ${
          activeTab === "products" ? "bg-green-900" : "hover:bg-green-800"
        }`}
        onClick={() => {
          setActiveTab("products");
          setSidebarOpen(false);
        }}
      >
        <Package size={20} /> Manage Products
      </button>
    </nav>
  </div>

  {/* Logout at bottom */}
  <button
    onClick={handleLogout}
    className="mt-6 flex items-center gap-2 p-2 bg-red-600 rounded-lg hover:bg-red-700 transition"
  >
    <LogOut size={20} /> Logout
  </button>
</aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-x-auto">
        <h1 className="text-2xl md:text-3xl font-semibold mb-6 text-green-700">
          {activeTab === "users" ? "Manage Users" : "Manage Products"}
        </h1>

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="bg-white shadow rounded-xl p-4 md:p-6 overflow-x-auto">
            {users.length === 0 ? (
              <p className="text-gray-500">No users found.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm md:text-base">
                  <thead>
                    <tr className="bg-green-100 text-left">
                      <th className="p-3">Name</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Role</th>
                      <th className="p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user._id} className="border-b">
                        <td className="p-3">
                          {editingUser?._id === user._id ? (
                            <input
                              value={editingUser.name}
                              onChange={(e) =>
                                setEditingUser({
                                  ...editingUser,
                                  name: e.target.value,
                                })
                              }
                              className="border p-1 rounded"
                            />
                          ) : (
                            user.name
                          )}
                        </td>
                        <td className="p-3">{user.email}</td>
                        <td className="p-3 capitalize">
                          {editingUser?._id === user._id ? (
                            <select
                              value={editingUser.role}
                              onChange={(e) =>
                                setEditingUser({
                                  ...editingUser,
                                  role: e.target.value,
                                })
                              }
                              className="border p-1 rounded"
                            >
                              <option value="user">User</option>
                              <option value="admin">Admin</option>
                            </select>
                          ) : (
                            user.role
                          )}
                        </td>
                        <td className="p-3 flex gap-2">
                          {editingUser?._id === user._id ? (
                            <>
                              <button
                                onClick={() => handleSaveUser(editingUser)}
                                className="p-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                              >
                                <Save size={16} />
                              </button>
                              <button
                                onClick={() => setEditingUser(null)}
                                className="p-1 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition"
                              >
                                <X size={16} />
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => setEditingUser(user)}
                                className="p-1 bg-yellow-400 rounded-lg hover:bg-yellow-500 transition"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() => handleDeleteUser(user._id)}
                                className="p-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                              >
                                <Trash2 size={16} />
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Products Tab */}
        {activeTab === "products" && (
          <div className="bg-white shadow rounded-xl p-4 md:p-6 overflow-x-auto">
            <h2 className="text-xl font-semibold mb-4 text-green-700">
              Product List
            </h2>
            {products.length === 0 ? (
              <p className="text-gray-500">No products found.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm md:text-base">
                  <thead>
                    <tr className="bg-green-100 text-left">
                      <th className="p-3">Name</th>
                      <th className="p-3">Price</th>
                      <th className="p-3">Stock</th>
                      <th className="p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product._id} className="border-b">
                        <td className="p-3">{product.name}</td>
                        <td className="p-3">₹{product.price}</td>
                        <td className="p-3">{product.stock}</td>
                        <td className="p-3 flex gap-2">
                          <button
                            onClick={() =>
                              navigate(`/products/edit/${product._id}`)
                            }
                            className="p-1 bg-yellow-400 rounded-lg hover:bg-yellow-500 transition"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product._id)}
                            className="p-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
