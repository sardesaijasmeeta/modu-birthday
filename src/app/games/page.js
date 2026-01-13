"use client";
export default function GamesPage() {
  return (
   <main className="min-h-screen p-6">


      {/* Header */}
      <section className="text-center my-10">
        <h1 className="text-4xl font-bold text-pink-700 mb-2">
          Choose your game 🎮
        </h1>
        <p className="text-gray-600 italic">
           ABHI MAJA AAYEGA NA BIDUUUU.
        </p>
      </section>

      {/* Games Grid */}
      <section className="max-w-xl mx-auto flex flex-col gap-8 mt-12">

        {/* Photo Puzzle */}
        <div
          onClick={() => (window.location.href = "/games/puzzle")}
          className="cursor-pointer bg-white rounded-2xl shadow-lg p-8 text-center ..."
        >
          <div className="text-5xl mb-4">🧩</div>
          <h2 className="text-xl font-semibold text-pink-700 mb-2">
            Photo Puzzle
          </h2>
          <p className="text-gray-600 text-sm">
            Put the memories back together.
          </p>
        </div>

        {/* memory-match*/}
        <div
          onClick={() => (window.location.href = "/games/memory-match")}
          className="cursor-pointer bg-white rounded-2xl shadow-lg p-8 text-center ..."
        >
          <div className="text-5xl mb-4">👀</div>
          <h2 className="text-xl font-semibold text-pink-700 mb-2">
            MEMORY MATCH
          </h2>
          <p className="text-gray-600 text-sm">
            memory toh teri crazyy hai hi ; ye bhi khel le 
          </p>
        </div>

        {/* Word Search */}
        <div
          onClick={() => (window.location.href = "/games/word-search")}
          className="cursor-pointer bg-white rounded-2xl shadow-lg p-8 text-center ..."
        >
          <div className="text-5xl mb-4">🔤</div>
          <h2 className="text-xl font-semibold text-pink-700 mb-2">
            Word Search
          </h2>
          <p className="text-gray-600 text-sm">
            Find all the things you love.
          </p>
        </div>

      </section>

    </main>
  );
}
