import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";

const Success = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 px-4">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md w-full">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <CheckCircle className="h-20 w-20 text-green-500 animate-bounce" />
        </div>

        {/* Title */}
        <h1 className="text-3xl font-extrabold text-green-700 mb-3">
          Payment Successful
        </h1>

        {/* Subtext */}
        <p className="text-gray-600 mb-8 text-lg">
          Thank you for trusting <span className="font-semibold text-green-600">PharmaNest</span>.  
          Your order is being processed and will be delivered soon!
        </p>

        {/* Button */}
        <Link
          to="/"
          className="inline-block px-8 py-3 rounded-xl bg-green-600 text-white font-medium text-lg hover:bg-green-700 transition transform hover:scale-105"
        >
          Go to Home
        </Link>
      </div>
    </div>
  );
};

export default Success;
