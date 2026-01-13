"use client";
import { useState } from "react";

/* 🔤 MAIN GRID */
const GRID = [
  ["M","A","D","Q","F","V","A","R","U","N","A","T"],
  ["F","O","A","T","B","L","K","H","A","P","Z","Q"],
  ["C","R","D","M","K","E","T","D","I","N","U","W"],
  ["J","V","S","U","C","K","O","Z","L","I","L","F"],
  ["V","I","R","U","N","S","Z","T","W","A","B","O"],
  ["P","R","J","P","B","A","E","A","D","M","S","O"],
  ["D","A","E","S","S","K","S","Y","R","S","T","T"],
  ["S","T","E","E","C","S","N","G","E","L","O","B"],
  ["B","L","U","I","L","Q","O","T","S","A","O","A"],
  ["K","O","R","E","I","C","R","I","S","K","B","L"],
  ["A","C","E","A","W","A","R","M","A","X","Y","L"],
  ["M","P","S","I","C","Q","M","U","S","I","C","G"],
];

/* 📝 WORD LIST */
const WORDS = [
  "MODU",
  "FOOTBALL",
  "CRICKET",
  "MUSIC",
  "VIRAT",
  "VARUN",
  "PIZZA",
  "DRESS",
  "SLEEP",
  "BOOTS",
];

/* 🔐 SOLUTION CELLS */
const SOLUTION_CELLS = [
  "0-0","1-1","2-2","3-3",                       // MODU
  "3-11","4-11","5-11","6-11","7-11","8-11","9-11","10-11", // FOOTBALL
  "10-1","9-2","8-3","7-4","6-5","5-6","4-7",     // CRICKET
  "11-6","11-7","11-8","11-9","11-10",            // MUSIC
  "3-1","4-1","5-1","6-1","7-1",                  // VIRAT
  "0-5","0-6","0-7","0-8","0-9",                  // VARUN
  "1-9","2-8","3-7","4-6","5-5",                  // PIZZA
  "5-10","6-10","7-10","8-10","9-10",             // BOOTS
  "6-2","6-3","6-4","6-5","6-6",                  // DRESS
  "11-1","10-2","9-3","8-4","7-5",                // SLEEP
];

export default function WordSearchPage() {
  const [selectedCells, setSelectedCells] = useState([]);
  const [foundWords, setFoundWords] = useState([]);
  const [lockedCells, setLockedCells] = useState([]);

  const getWordFromCells = (cells) => {
    const letters = cells.map((cell) => {
      const [r, c] = cell.split("-").map(Number);
      return GRID[r][c];
    });

    return {
      word: letters.join(""),
      reversed: letters.slice().reverse().join("")
    };
  };

  const handleCellClick = (r, c) => {
    const key = `${r}-${c}`;
    if (lockedCells.includes(key)) return;

    setSelectedCells((prev) => {
      const updated = prev.includes(key)
        ? prev.filter((x) => x !== key)
        : [...prev, key];

      const { word, reversed } = getWordFromCells(updated);

      const match =
        WORDS.includes(word) ? word :
        WORDS.includes(reversed) ? reversed :
        null;

      if (match && !foundWords.includes(match)) {
        setFoundWords((fw) => [...fw, match]);
        setLockedCells((lc) => [...lc, ...updated]);
        return [];
      }

      return updated;
    });
  };

  return (
    <main className="min-h-screen p-6">

      {/* HEADER */}
      <section className="text-center my-8">
        <h1 className="text-3xl font-bold text-pink-700">Word Search 🔤</h1>
        <p className="text-gray-600">Find all the things you love.</p>
      </section>

      {/* GAME AREA */}
      <section className="max-w-6xl mx-auto flex gap-10 justify-center">

        {/* GRID */}
        <div className="grid grid-cols-12 gap-2">
          {GRID.map((row, r) =>
            row.map((letter, c) => {
              const key = `${r}-${c}`;
              const isSelected = selectedCells.includes(key);
              const isLocked = lockedCells.includes(key);

              return (
                <div
                  key={key}
                  onClick={() => handleCellClick(r, c)}
                  className={`w-11 h-11 flex items-center justify-center rounded-lg shadow font-semibold cursor-pointer transition-all
                    ${
                      isLocked
                        ? "bg-blue-600 text-white"
                        : isSelected
                        ? "bg-blue-400 text-white scale-105"
                        : "bg-white text-blue-700 hover:bg-blue-100"
                    }
                  `}
                >
                  {letter}
                </div>
              );
            })
          )}
        </div>

        {/* WORD LIST */}
        <div className="bg-white/80 backdrop-blur rounded-xl shadow p-3 w-[180px] h-fit">

          <h2 className="text-pink-700 font-semibold mb-3">
            Find these words 
          </h2>
          <ul className="space-y-1 text-sm">
            {WORDS.map((word) => (
              <li
                key={word}
                className={
                  foundWords.includes(word)
                    ? "line-through text-blue-600 font-semibold"
                    : "text-gray-700"
                }
              >
                • {word}
              </li>
            ))}
          </ul>
        </div>

      </section>

      {/* 🔍 TINY SOLUTION GRID */}
      <section className="fixed bottom-6 right-6 opacity-70 pointer-events-none">
        <p className="text-[9px] text-gray-500 mb-1 text-center">
          full solution 👀
        </p>

        <div className="grid grid-cols-12 gap-[2px]">
          {GRID.map((row, r) =>
            row.map((letter, c) => {
              const key = `${r}-${c}`;
              const isAnswer = SOLUTION_CELLS.includes(key);

              return (
                <div
                  key={`sol-${key}`}
                  className={`w-4 h-4 text-[8px] flex items-center justify-center rounded-sm
                    ${
                      isAnswer
                        ? "bg-blue-400 text-white"
                        : "bg-white text-gray-400"
                    }
                  `}
                >
                  {letter}
                </div>
              );
            })
          )}
        </div>
      </section>

    </main>
  );
}
