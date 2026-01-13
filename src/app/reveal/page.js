"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

export default function RevealPage() {
  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 },
      });
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-pink-100 to-purple-200 overflow-hidden">
      <div className="z-10 bg-white/70 backdrop-blur-md p-10 rounded-2xl shadow-xl text-center">
        <h1 className="text-4xl font-bold text-pink-600 mb-4">
          👀 so you clicked
        </h1>

        <p className="text-gray-700 mb-6">
          I knew you would.<br />
          Zero self-control.
        </p>

        <button
          onClick={() => (window.location.href = "/birthday")}
          className="px-6 py-3 rounded-full bg-pink-500 text-white font-semibold hover:bg-pink-600 transition-all duration-300 hover:scale-105 shadow-md"
        >
          okay, lets begin... 😌🎂
        </button>
      </div>
    </main>
  );
}
