import { LogOut, ShoppingCart, Menu, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const [user, setUser] = useState(null);
  const isLoggedIn = localStorage.getItem("isAuthenticated") === "true";
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (isLoggedIn) {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      setUser(storedUser);
    }
  }, [isLoggedIn]);

  function handleLogout() {
    localStorage.removeItem("user");
    localStorage.removeItem("isAuthenticated");
    navigate("/login");
  }

  return (
    <nav className="bg-white shadow-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo + Brand */}
        <Link to="/" className="flex items-center space-x-2">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2966/2966489.png"
            className="h-9 w-9 rounded-full border-2 border-green-600 p-1"
            alt="PharmaNest Logo"
          />
          <span className="text-2xl font-extrabold text-green-600 tracking-wide">
            PharmaNest
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:block">
          <ul className="flex items-center space-x-4 text-gray-700 font-medium">
            {!isLoggedIn && (
              <>
                <li>
                  <Link
                    to="/login"
                    className="hover:text-green-600 transition-colors duration-200 px-3 py-1 rounded-lg"
                  >
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    to="/register"
                    className="hover:text-green-600 transition-colors duration-200 px-3 py-1 rounded-lg"
                  >
                    Register
                  </Link>
                </li>
              </>
            )}

            {isLoggedIn && user && (
              <>
                <li className="font-bold">
                  <span className="capitalize text-gray-950 font-semibold">
                    Welcome, {user.role === "admin" ? "Admin " : ""}
                    {user.name}
                  </span>
                </li>

                <li>
                  <Link
                    to="/products"
                    className="flex items-center px-3 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-all duration-200 shadow-sm"
                  >
                    Products
                  </Link>
                </li>

                {/* Only admin can see Add Products */}
                {user.role === "admin" && (
                  <>
                    <li>
                      <Link
                        to="/product/add"
                        className="flex items-center px-3 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-all duration-200 shadow-sm"
                      >
                        Add Products
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/admin"
                        className="bg-yellow-400 text-black px-3 py-1 rounded-lg hover:bg-yellow-500 transition-colors duration-200 shadow-md"
                      >
                        Admin Dashboard
                      </Link>
                    </li>
                  </>
                )}

                <li>
                  <Link
                    to="/cart"
                    className="relative hover:text-green-600 transition-colors duration-200 px-2 py-1 rounded-lg"
                  >
                    <ShoppingCart className="h-5 w-5" />
                  </Link>
                </li>

                <li>
                  <button
                    onClick={handleLogout}
                    className="flex items-center px-3 py-2 rounded-lg bg-red-600 text-white hover:bg-red-500 transition-all duration-200 shadow-sm"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-md text-gray-700 hover:bg-gray-100 transition"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-md animate-slideDown">
          <ul className="flex flex-col space-y-2 p-4 text-gray-700 font-medium">
            {!isLoggedIn && (
              <>
                <li>
                  <Link
                    to="/login"
                    className="block px-3 py-2 rounded-lg hover:bg-green-50 hover:text-green-600 transition"
                    onClick={() => setMenuOpen(false)}
                  >
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    to="/register"
                    className="block px-3 py-2 rounded-lg hover:bg-green-50 hover:text-green-600 transition"
                    onClick={() => setMenuOpen(false)}
                  >
                    Register
                  </Link>
                </li>
              </>
            )}

            {isLoggedIn && user && (
              <>
                <li className="px-3 py-2 font-bold text-gray-900">
                  Welcome, {user.role === "admin" ? "Admin " : ""}
                  {user.name}
                </li>

                <li>
                  <Link
                    to="/products"
                    className="block px-3 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
                    onClick={() => setMenuOpen(false)}
                  >
                    Products
                  </Link>
                </li>

                {user.role === "admin" && (
                  <>
                    <li>
                      <Link
                        to="/product/add"
                        className="block px-3 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
                        onClick={() => setMenuOpen(false)}
                      >
                        Add Products
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/admin"
                        className="block px-3 py-2 rounded-lg bg-yellow-400 text-black hover:bg-yellow-500 transition"
                        onClick={() => setMenuOpen(false)}
                      >
                        Admin Dashboard
                      </Link>
                    </li>
                  </>
                )}

                <li>
                  <Link
                    to="/cart"
                    className="flex items-center px-3 py-2 rounded-lg hover:bg-green-50 hover:text-green-600 transition"
                    onClick={() => setMenuOpen(false)}
                  >
                    <ShoppingCart className="h-5 w-5 mr-2" /> Cart
                  </Link>
                </li>

                <li>
                  <button
                    onClick={() => {
                      handleLogout();
                      setMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg bg-red-600 text-white hover:bg-red-500 transition flex items-center"
                  >
                    <LogOut className="h-4 w-4 mr-2" /> Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
