"use client";

import { useState } from "react";

export default function BirthdayPage() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const SECRET_PASSWORD = "0115"; // change this

const [password, setPassword] = useState("");
const [isUnlocked, setIsUnlocked] = useState(false);
const [error, setError] = useState(false);

const PASSWORD = "0115"; // change if you want

const handleUnlock = () => {
  if (password.trim().toLowerCase() === PASSWORD) {
    setIsUnlocked(true);
    setError(false);
  } else {
    setError(true);
  }
};


  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-purple-100 p-6">

      {/* Header */}
      <section className="text-center my-10">
        <h1 className="text-4xl md:text-5xl font-bold text-pink-600 mb-4">
          Happy Birthday, moduuuu 🎂💖
        </h1>
        <p className="text-gray-700">
          This page exists because you exist.
        </p>
      </section>

      {/* Photos Section */}
<section className="my-16">
  <h2 className="text-2xl font-semibold text-pink-700 mb-8 text-center">
    Some of my favourite moments 📸
  </h2>

  <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
    {[1, 2, 3, 4, 5, 6].map((i) => (
      <div
        key={i}
        onClick={() => setSelectedPhoto(i)}
        className="cursor-pointer overflow-hidden rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-white"
      >
        <img
          src={`/photos/photo${i}.jpg`}
          alt={`Memory ${i}`}
          className="w-full h-64 object-cover"
          loading="lazy"
        />
      </div>
    ))}
  </div>
</section>

{/* Games Invitation Section */}
<section className="my-20 text-center">
  <h2 className="text-2xl font-semibold text-pink-500 mb-6">
    Life has played with you for 22 years…
  </h2>

  <p className="text-gray-600 mb-8">
    it’s time you play a little 😌🎮
  </p>

  <button
    onClick={() => (window.location.href = "/games")}
    className="px-6 py-3 rounded-full bg-pink-500 text-white font-semibold text-lg hover:bg-pink-600 transition-all duration-300 hover:scale-105 shadow-lg"
  >
    Chaliye shuru karte haiii👀
  </button>
</section>

      {/* Messages Section */}
      <section className="my-16 text-center">
        <h2 className="text-2xl font-semibold text-pink-500 mb-6">
          Things I never say out loud 💌
        </h2>

        {/* Secret Letter Gate */}
<section className="my-24 max-w-xl mx-auto text-center px-6">
  {!isUnlocked ? (
    <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl p-8 max-w-md mx-auto">
  <h3 className="text-2xl font-semibold text-pink-700 mb-2">
    One last thing 💌
  </h3>

  <p className="text-sm text-pink-700 mb-6">
    This part is only for you. Enter the password to continue.
  </p>

  <input
    type="password"
    placeholder="Enter password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 mb-4 text-blue-800"
  />

  {error && (
    <p className="text-red-500 text-sm mb-3">
      Wrong password 💔
    </p>
  )}

  <button
    onClick={handleUnlock}
    className="w-full bg-pink-500 hover:bg-pink-700 text-white py-3 rounded-xl font-semibold transition-all"
  >
    Unlock now
  </button>
</div>

  ) : (
    <div className="animate-fade-in">
      <p
    className="text-[18px] md:text-[20px] leading-relaxed text-blue-900"
    style={{ fontFamily: "'Dancing Script', cursive" }}
  >
       22?!
I still remember you sitting next to me and Shruti Gondalia.
Okay, I said that for poetic effect, I don’t exactly remember you as a 12-year-old girl anymore.( i mean i remeber u but thats not the age of us i usually think of when i think about us )
But I do remember us.
And I still can’t believe it’s been this long.

That 12-year-old Jasmeeta never knew that ten years later, life would change so much...
and yet, one thing would stay the same:
a familiar face she once knew as “Prateeti”,
and now proudly calls “Modu”.

If I think about you shanti se,
the first image that comes to my mind is...
two choti wali, long hair, chashma,
knee pe woh cap laga ke,
walking towards me and laughing about something
that literally no one else would find funny.

We’ve changed....
the way we look,
the way we dress,
the way life looks at us.
But somewhere, we’re still the same Jasmeeta and Prateeti
who can spend hours talking about the most bizarre shit
and still never get bored.

They say the stronger the bond,
the tougher the tests.
And thank God we survived ours....
warna bro, main toh ANATH hi ho jaati brooo.

I know I take you for granted sometimes,
and I’m genuinely sorry for that.
But time and again, you’ve proved
that you are the BEST best friend ever.

We’ve made the most amazing memories together....
from playing jalebi outside Manyaseh’s class
to going to Poptate’s JUST BECAUSE.

I truly believe you’ve had a huge role
in shaping the person I am today.

Thank you for choosing me
even when I couldn’t choose myself.
For standing by me through every phase, every version, every mess.

I’ll be Rohit to your Kohli,
Rohan to your Dolly,
Michael to your Dwight,
Marshall to your Ted....
but most importantly,
I promise to always, always, always
be JAS to  MODUUU.

I love you 3000
(and more, obviously). </p>
    </div>
  )}
</section>

        </section>




      {/* Final Note */}
      <section className="my-20 text-center">
        <p className="text-lg text-gray-700">
          You’re stuck with me. Forever.
        </p>
      </section>

      {/* Modal */}
{selectedPhoto && (
  <div
    className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
    onClick={() => setSelectedPhoto(null)}
  >
    <div
      className="relative bg-white rounded-2xl shadow-2xl p-4 max-w-3xl w-[90%]"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Close button */}
      <button
        onClick={() => setSelectedPhoto(null)}
        className="absolute top-3 right-3 text-gray-500 hover:text-blue-600 text-xl font-bold"
      >
        ✕
      </button>

      <img
        src={`/photos/photo${selectedPhoto}.jpg`}
        alt="Selected memory"
        className="w-full max-h-[70vh] object-contain rounded-xl"
      />
    </div>
  </div>
)}


    </main>
  );
}
