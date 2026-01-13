"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-pink-100 to-purple-200">
      <div className="text-center p-8 rounded-2xl bg-white/70 backdrop-blur-md shadow-xl max-w-md">
        <h1 className="text-4xl font-bold mb-4 text-pink-600">
          Hi moduuuu 👀💕
        </h1>

        <p className="text-gray-700 mb-6">
         I made this instead of sleeping.<br />
That alone should tell you everything.<br />

Welcome to chaos 🫶
 <br />
           and unhealthy amounts of love.
        </p>

        <p className="text-sm text-gray-500 mb-6">
          Proceed at your own risk 😌
        </p>

        <button
  onClick={() => router.push("/reveal")}
  className="px-6 py-3 rounded-full bg-pink-500 text-white font-semibold hover:bg-pink-600 transition-all duration-300 hover:scale-105 shadow-md"
>
  ✨ DONT CLICK HERE ✨
</button>

      </div>
    </main>
  );
}
