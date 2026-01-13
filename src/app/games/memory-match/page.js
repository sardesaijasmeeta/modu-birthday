"use client";
import { useEffect, useState } from "react";

const IMAGES = [
  "/memory/VIRAT.jpg",
  "/memory/VIRAT.jpg",
  "/memory/varun.jpg",
  "/memory/varun.jpg",
  "/memory/football.jpg",
  "/memory/football.jpg",
  "/memory/pizza.jpg",
  "/memory/pizza.jpg",
  "/memory/boots.jpg",
  "/memory/boots.jpg",
  "/memory/dress.jpg",
  "/memory/dress.jpg",
];

export default function MemoryMatchPage() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  useEffect(() => {
    const shuffled = [...IMAGES]
      .map((img) => ({ img, id: Math.random() }))
      .sort(() => Math.random() - 0.5);
    setCards(shuffled);
  }, []);

  const handleClick = (index) => {
    if (
      flipped.length === 2 ||
      flipped.includes(index) ||
      matched.includes(index)
    )
      return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;

      if (cards[first].img === cards[second].img) {
        setMatched((prev) => [...prev, first, second]);
      }

      setTimeout(() => {
        setFlipped([]);
      }, 900);
    }
  };

  const isFlipped = (index) =>
    flipped.includes(index) || matched.includes(index);

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-300 to-sky-100 flex flex-col items-center justify-center p-6">

      {/* Header */}
      <h1 className="text-3xl font-bold text-pink-800 mb-2">
        Memory Match🧠
      </h1>
      <p className="text-gray-700 mb-8">
        Memory toh teri crazy hai, khel le chal😌
      </p>

      {/* Grid (3×4) */}
      <div className="grid grid-cols-4 gap-4">
        {cards.map((card, index) => (
          <div
            key={card.id}
            onClick={() => handleClick(index)}
            className={`w-24 h-24 rounded-xl cursor-pointer shadow-lg overflow-hidden flex items-center justify-center transition-all duration-300
              ${
                isFlipped(index)
                  ? "bg-white"
                  : "bg-blue-500 hover:bg-blue-400"
              }
            `}
          >
            {isFlipped(index) ? (
              <img
                src={card.img}
                alt="memory"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-3xl">☁️</span>
            )}
          </div>
        ))}
      </div>

      {/* Win Message */}
      {matched.length === cards.length && (
        <p className="mt-8 text-lg font-semibold text-blue-800">
          ALL MATCHED 💙 obviously genius toh tu hai hi
        </p>
      )}
    </main>
  );
}
