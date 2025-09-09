import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  Pill,
  Truck,
  Shield,
  Stethoscope,
  Lock,
  Package,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

export default function Landing() {
  // Tiny rotating tip for engagement (no extra libs)
  const tips = [
    "Drink water 30 minutes before meals for better digestion.",
    "Store medicines in a cool, dry place—away from direct sunlight.",
    "Set a daily alarm to never miss a dose.",
    "Ask a pharmacist before mixing supplements with prescriptions.",
  ];
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setTipIndex((i) => (i + 1) % tips.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* HERO: human + healthcare gradient */}
      <section className="relative bg-gradient-to-r from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          {/* Left copy */}
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
              Trusted Online Pharmacy
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Your Health, Our Commitment
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Genuine medicines, expert care, and wellness essentials—delivered
              with speed and safety. Simple, reliable, and right at your
              doorstep.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 transition"
              >
                <ShoppingCart className="h-5 w-5" />
                Order Medicines
              </Link>

              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-green-600 text-green-700 font-medium hover:bg-green-50 transition"
              >
                How it works
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Rotating tip */}
            <div className="mt-6 flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <p className="text-sm text-gray-600 transition-all">
                <span className="font-medium text-gray-700">Health tip:</span>{" "}
                {tips[tipIndex]}
              </p>
            </div>
          </div>

          {/* Right image (human/healthcare) */}
          <div className="relative">
            <img
              src="https://pharmacyconnection.ca/wp-content/uploads/2023/02/banner-improving-transitions-of-care-checklist-810x480.jpg"
              alt="Pharmacist assisting a customer"
              className="rounded-2xl shadow-xl w-full object-cover"
            />
            <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg px-4 py-3 flex items-center gap-3">
              <Stethoscope className="h-5 w-5 text-green-600" />
              <span className="text-sm text-gray-700">
                Pharmacist-backed guidance
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y bg-white">
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="flex items-center justify-center gap-3">
            <Pill className="h-6 w-6 text-green-600" />
            <p className="text-gray-700">
              <span className="font-semibold">100% Genuine</span> medicines
            </p>
          </div>
          <div className="flex items-center justify-center gap-3">
            <Truck className="h-6 w-6 text-green-600" />
            <p className="text-gray-700">
              <span className="font-semibold">Fast, safe</span> doorstep delivery
            </p>
          </div>
          <div className="flex items-center justify-center gap-3">
            <Lock className="h-6 w-6 text-green-600" />
            <p className="text-gray-700">
              <span className="font-semibold">Private & secure</span> checkout
            </p>
          </div>
        </div>
      </section>

      {/* CATEGORIES — feels like pharmacy, not generic e-comm */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 text-center">
            Shop by Category
          </h2>
          <p className="mt-2 text-center text-gray-600">
            Find what you need—quickly and confidently.
          </p>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {[
              { label: "Prescription", emoji: "💊" },
              { label: "Wellness", emoji: "🌿" },
              { label: "Personal Care", emoji: "🧴" },
              { label: "Baby & Mother", emoji: "👶" },
            ].map((c) => (
              <Link
                key={c.label}
                to="/products"
                className="group p-6 bg-green-50 rounded-2xl border border-green-100 hover:shadow-md transition flex flex-col items-center"
              >
                <span className="text-4xl group-hover:scale-110 transition">
                  {c.emoji}
                </span>
                <span className="mt-3 font-semibold text-gray-800">
                  {c.label}
                </span>
                <span className="text-sm text-green-700 mt-1 opacity-0 group-hover:opacity-100 transition">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-16 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 text-center">
            How PharmaNest Works
          </h2>
          <p className="mt-2 text-center text-gray-600">
            Simple steps to get the care you need.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-2xl shadow-sm border">
              <div className="h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center">
                <SearchIcon />
              </div>
              <h3 className="mt-4 font-semibold text-gray-900">
                1. Find your medicine
              </h3>
              <p className="mt-1 text-gray-600">
                Browse trusted brands and essential healthcare products.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl shadow-sm border">
              <div className="h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center">
                <Package className="h-6 w-6 text-green-700" />
              </div>
              <h3 className="mt-4 font-semibold text-gray-900">
                2. Add to cart
              </h3>
              <p className="mt-1 text-gray-600">
                Secure checkout with clear pricing and easy reorders.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl shadow-sm border">
              <div className="h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center">
                <Truck className="h-6 w-6 text-green-700" />
              </div>
              <h3 className="mt-4 font-semibold text-gray-900">
                3. Fast delivery
              </h3>
              <p className="mt-1 text-gray-600">
                Carefully packed and delivered right to your doorstep.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="py-12 bg-green-600">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white text-2xl font-bold">
              Ready to place your order?
            </h3>
            <p className="text-green-50">
              Explore medicines, wellness, and personal care in one place.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-green-700 font-semibold hover:bg-green-50 transition"
          >
            Go to Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

/** Minimal search icon (so we don't depend on another import) */
function SearchIcon() {
  return (
    <svg
      className="h-6 w-6 text-green-700"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.4 5.4a7.5 7.5 0 0011.25 11.25z"
      />
    </svg>
  );
}