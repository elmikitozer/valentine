"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import DodgeField from "@/components/DodgeField";

const TAUNTS = ["Non", "Raté", "Trop lente", "Presque", "Nope", "Toujours pas", "Abandonne"];

const noClass =
  "bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl cursor-pointer px-8 py-4 text-xl whitespace-nowrap select-none";

export default function Home() {
  const [yesScale, setYesScale] = useState(1);
  const [accepted, setAccepted] = useState(false);
  const [finePointer, setFinePointer] = useState(true);
  // Fallback tactile : DodgeField ne réagit qu'à la souris
  const [noPosition, setNoPosition] = useState<{ top: string; left: string } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const noRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFinePointer(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const growYes = useCallback(() => setYesScale((prev) => Math.min(prev + 0.2, 4)), []);

  const teleportNo = useCallback(() => {
    if (!containerRef.current || !noRef.current) return;
    const container = containerRef.current.getBoundingClientRect();
    const btn = noRef.current.getBoundingClientRect();
    const maxX = container.width - btn.width - 20;
    const maxY = container.height - btn.height - 20;
    setNoPosition({
      left: `${Math.max(20, Math.random() * maxX)}px`,
      top: `${Math.max(20, Math.random() * maxY)}px`,
    });
    growYes();
  }, [growYes]);

  if (accepted) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-pink-100/80 overflow-hidden">
        <div className="hearts-bg" />
        <h1 className="text-4xl md:text-6xl font-bold text-center z-10 animate-bounce kitsch-title">
          Je savais que tu dirais oui mon Keur !!
        </h1>
        <p className="mt-6 text-2xl md:text-3xl text-center z-10 kitsch-title">
          Love you + que l&apos;eau pétillante <span className="text-red-500">❤️</span>
        </p>
        <div className="mt-8 text-6xl z-10">{"❤️"}</div>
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
          className="relative z-10 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl cursor-pointer transition-all duration-200 px-8 py-4 text-xl"
          style={{ transform: `scale(${yesScale})` }}
        >
          Oui
        </button>

        {finePointer ? (
          <div className="w-[340px]">
            <DodgeField
              fieldHeight={320}
              reach={130}
              radius={150}
              falloff={1.5}
              wall="bounce"
              patience={9999}
              onDodge={growYes}
              // Si elle arrive quand même à cliquer sur Non… c'est un oui.
              onCatch={() => setAccepted(true)}
            >
              {({ dodges }) => (
                <button type="button" className={noClass}>
                  {TAUNTS[Math.min(dodges, TAUNTS.length - 1)]}
                </button>
              )}
            </DodgeField>
          </div>
        ) : (
          !noPosition && (
            <button ref={noRef} onTouchStart={teleportNo} onClick={teleportNo} className={noClass}>
              Non
            </button>
          )
        )}
      </div>

      {!finePointer && noPosition && (
        <button
          ref={noRef}
          onTouchStart={teleportNo}
          onClick={teleportNo}
          className={`absolute ${noClass}`}
          style={{ top: noPosition.top, left: noPosition.left }}
        >
          Non
        </button>
      )}
    </div>
  );
}
