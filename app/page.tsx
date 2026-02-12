"use client";

import { useState, useCallback, useRef } from "react";

export default function Home() {
  const [noPosition, setNoPosition] = useState<{ top: string; left: string } | null>(null);
  const [yesScale, setYesScale] = useState(1);
  const [accepted, setAccepted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const noRef = useRef<HTMLButtonElement>(null);

  const moveNoButton = useCallback(() => {
    if (!containerRef.current || !noRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const btn = noRef.current.getBoundingClientRect();

    const maxX = container.width - btn.width - 20;
    const maxY = container.height - btn.height - 20;

    const randomX = Math.max(20, Math.random() * maxX);
    const randomY = Math.max(20, Math.random() * maxY);

    setNoPosition({
      left: `${randomX}px`,
      top: `${randomY}px`,
    });

    setYesScale((prev) => prev + 0.2);
  }, []);

  if (accepted) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-pink-100/80 overflow-hidden">
        <div className="hearts-bg" />
        <h1 className="text-4xl md:text-6xl font-bold text-center z-10 animate-bounce kitsch-title">
          Je savais que tu dirais oui mon Keur !!
        </h1>
        <p className="mt-6 text-2xl md:text-3xl text-center z-10 kitsch-title">
          Love you + que l'eau pétillante <span className="text-red-500">❤️</span>
        </p>
        <div className="mt-8 text-6xl z-10">
          {"❤️"}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 flex flex-col items-center justify-center bg-transparent overflow-hidden"
    >
      <h1 className="text-3xl md:text-5xl font-bold text-center px-4 mb-12 kitsch-title">
        Alexandra, would you be my Valentine ?
      </h1>
      <p className="text-xl md:text-2xl font-bold text-center px-4 mb-12 kitsch-title">
        (on the 15th, if we cannot meet on the 14th)
      </p>

      <div className="flex items-center gap-6 relative">
        <button
          onClick={() => setAccepted(true)}
          className="bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl cursor-pointer transition-all duration-200 px-8 py-4 text-xl"
          style={{
            transform: `scale(${yesScale})`,
          }}
        >
          Oui
        </button>

        {!noPosition && (
          <button
            ref={noRef}
            onMouseEnter={moveNoButton}
            onTouchStart={moveNoButton}
            className="bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl cursor-pointer transition-all duration-200 px-8 py-4 text-xl"
          >
            Non
          </button>
        )}
      </div>

      {noPosition && (
        <button
          ref={noRef}
          onMouseEnter={moveNoButton}
          onTouchStart={moveNoButton}
          className="absolute bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl cursor-pointer px-8 py-4 text-xl"
          style={{
            top: noPosition.top,
            left: noPosition.left,
          }}
        >
          Non
        </button>
      )}
    </div>
  );
}
