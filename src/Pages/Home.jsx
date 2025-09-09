import React, { useEffect } from 'react';
import { useAuth } from '../Context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const { user, setUser, setIsAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Restore user on refresh from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const isAuth = localStorage.getItem('isAuthenticated');
    if (storedUser && isAuth === 'true') {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, [setUser, setIsAuthenticated]);

  //  Redirect after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/'); // redirect path
    }, 5000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-10 max-w-lg w-full text-center border border-green-100">
        <h1 className="text-4xl font-extrabold text-green-600 mb-4">
          Welcome, {user?.name || 'User'}!
        </h1>
        <p className="text-gray-600 mb-6 text-lg">
          You are successfully logged in. Redirecting you to the dashboard...
        </p>

        {/* Subtle animated loader */}
        <div className="flex justify-center">
          <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
        </div>

        <p className="mt-6 text-sm text-gray-500">
          You’ll be redirected in <span className="font-semibold text-green-600">5 seconds</span>...
        </p>
      </div>
    </div>
  );
}
