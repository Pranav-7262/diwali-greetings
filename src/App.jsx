import React, { useState } from "react";

const App = () => {
  const [celebrating, setCelebrating] = useState(false);

  const handleCelebrate = () => {
    setCelebrating(true);
    setTimeout(() => setCelebrating(false), 9000);
  };

  // Array of rocket colors
  const rocketColors = [
    "from-red-500 via-orange-400 to-yellow-300",
    "from-green-400 via-lime-300 to-yellow-200",
    "from-blue-500 via-cyan-400 to-teal-300",
    "from-purple-500 via-pink-400 to-orange-300",
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white flex items-center justify-center font-sans">
      {/* ✨ Background shimmer layer */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)]"></div>

      {/* 🌟 Glowing orbs */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(18)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-3 h-3 rounded-full bg-gradient-to-r from-yellow-300 to-pink-400 animate-glow delay-${
              (i % 5) * 200
            }`}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              filter: "blur(6px)",
            }}
          ></div>
        ))}

        {/* 🚀 Rockets */}
        {celebrating &&
          [...Array(8)].map((_, i) => (
            <div
              key={`rocket-${i}`}
              className={`absolute w-1 h-8 rounded-full bg-gradient-to-t ${
                rocketColors[i % rocketColors.length]
              } animate-shoot delay-${(i % 5) * 200}`}
              style={{
                left: `${Math.random() * 100}%`,
                bottom: "0%",
                opacity: 0.9,
              }}
            ></div>
          ))}

        {/* 💥 Sparks */}
        {celebrating &&
          [...Array(10)].map((_, i) => (
            <div
              key={`spark-${i}`}
              className={`absolute w-2 h-2 bg-yellow-200 rounded-full animate-spark delay-${
                (i % 5) * 200
              }`}
              style={{
                top: `${Math.random() * 35}%`,
                left: `${Math.random() * 100}%`,
                filter: "blur(2px)",
              }}
            ></div>
          ))}
      </div>

      {/* 🎇 Foreground content */}
      <div className="z-10 text-center space-y-6">
        <h1 className="text-5xl font-extrabold text-yellow-300 drop-shadow-lg animate-fadeInPop">
          Happy Diwali 🎆
        </h1>
        <p className="text-gray-300 text-lg animate-fadeInPop">
          Let the light of joy and prosperity shine bright!
        </p>

        <button
          onClick={handleCelebrate}
          className="relative mt-4 px-8 py-3 bg-yellow-400 text-black font-semibold rounded-full transition duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,0,0.6)]"
        >
          ✨ Click to Celebrate ✨
        </button>

        {celebrating && (
          <div className="mt-6 text-xl font-bold text-yellow-200 animate-fadeInPop">
            🎉 Warm Wishes from{" "}
            <span className="text-orange-400">Pranav Varpe</span> 🎉
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
