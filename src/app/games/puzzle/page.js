"use client";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";

/* 🔧 DIFFICULTY */
const SIZE = 4; // ⬅️ 4x4 puzzle

/* 🖼️ IMAGES */
const IMAGES = [
  "/photo8.jpeg",
  "/photo9.jpeg",
  "/photo10.jpeg",
];

export default function PhotoPuzzlePage() {
  const [currentImage, setCurrentImage] = useState(IMAGES[0]);
  const [pieces, setPieces] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [solved, setSolved] = useState(false);

  /* 🔁 Initialize puzzle */
  const initPuzzle = () => {
    const temp = [];
    for (let row = 0; row < SIZE; row++) {
      for (let col = 0; col < SIZE; col++) {
        temp.push({
          id: row * SIZE + col,
          row,
          col,
        });
      }
    }

    setPieces(temp.sort(() => Math.random() - 0.5));
    setSelectedIndex(null);
    setSolved(false);
  };

  useEffect(() => {
    initPuzzle();
  }, [currentImage]);

  /* ✅ Check solved */
  useEffect(() => {
    const isSolved =
      pieces.length &&
      pieces.every((piece, index) => piece.id === index);

    if (isSolved && !solved) {
      setSolved(true);
      confetti({
        particleCount: 140,
        spread: 80,
        origin: { y: 0.6 },
      });
    }
  }, [pieces, solved]);

  /* 🔁 Swap logic */
  const handleClick = (index) => {
    if (solved) return;

    if (selectedIndex === null) {
      setSelectedIndex(index);
      return;
    }

    const newPieces = [...pieces];
    [newPieces[selectedIndex], newPieces[index]] = [
      newPieces[index],
      newPieces[selectedIndex],
    ];

    setPieces(newPieces);
    setSelectedIndex(null);
  };

  return (
    <main className="min-h-screen p-6">

      {/* HEADER */}
      <section className="text-center my-8">
        <h1 className="text-3xl font-bold text-pink-700 mb-2">
          Photo Puzzle 🧩
        </h1>
        <p className="text-gray-600">
          Choose a photo and solve the puzzle.
        </p>
      </section>

      {/* IMAGE SELECTOR */}
      <section className="flex justify-center gap-4 mb-8">
        {IMAGES.map((img) => (
          <img
            key={img}
            src={img}
            alt="thumbnail"
            onClick={() => setCurrentImage(img)}
            className={`w-20 h-20 object-cover rounded-lg cursor-pointer shadow transition
              ${
                currentImage === img
                  ? "ring-4 ring-blue-400 scale-105"
                  : "opacity-70 hover:opacity-100"
              }
            `}
          />
        ))}
      </section>

      {/* GAME AREA */}
      <section className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 items-center justify-center">

        {/* REFERENCE IMAGE */}
        <div className="bg-white/80 backdrop-blur rounded-xl shadow p-4">
          <p className="text-sm text-gray-500 mb-2 text-center">
            Reference
          </p>
          <img
            src={currentImage}
            alt="reference"
            className="w-64 h-64 object-cover rounded-lg"
          />
        </div>

        {/* PUZZLE GRID */}
        <div
          className="grid gap-2 relative"
          style={{
            gridTemplateColumns: `repeat(${SIZE}, 72px)`,
          }}
        >
          {pieces.map((piece, index) => (
            <div
              key={index}
              onClick={() => handleClick(index)}
              className={`w-[72px] h-[72px] rounded-lg shadow cursor-pointer transition
                ${
                  selectedIndex === index
                    ? "ring-4 ring-blue-400 scale-105"
                    : ""
                }
                ${solved ? "cursor-default" : ""}
              `}
              style={{
                backgroundImage: `url(${currentImage})`,
                backgroundSize: `${SIZE * 100}% ${SIZE * 100}%`,
                backgroundPosition: `${(piece.col * 100) / (SIZE - 1)}% ${(piece.row * 100) / (SIZE - 1)}%`,
              }}
            />
          ))}

          {/* SOLVED OVERLAY */}
          {solved && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur rounded-lg flex items-center justify-center">
              <p className="text-xl font-semibold text-blue-700 text-center">
               7 CRORE 
                <br />
                !!!!!
              </p>
            </div>
          )}
        </div>

      </section>
    </main>
  );
}
