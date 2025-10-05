import React, { useRef, useState } from "react";

type Card3DProps = {
  image?: string;
  title?: string;
  subtitle?: string;
  width?: string; // tailwind width class fallback, e.g. 'w-80'
};

export default function ParallaxCard({
  image = "/assets/man-illustration.png",
  title = "Заголовок карточки",
  subtitle = "Короткое описание",
  width = "w-80",
}: Card3DProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState({ rotateX: 0, rotateY: 0 });

  function handleMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within element
    const y = e.clientY - rect.top; // y position within element

    const px = (x / rect.width) * 2 - 1; // -1 .. 1
    const py = (y / rect.height) * 2 - 1; // -1 .. 1

    const rotateY = px * 12; // degrees
    const rotateX = -py * 12; // degrees (invert so moving up tilts towards user)

    setTransform({ rotateX, rotateY });
  }

  function handleLeave() {
    setTransform({ rotateX: 0, rotateY: 0 });
  }

  const innerStyle: React.CSSProperties = {
    transform: `rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg)`,
  };

  return (
    <div className={`flex justify-center items-center p-6`}>
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={`${width} perspective-1000`}
        // perspective-1000 is a custom utility — see note below if you don't have it
      >
        <div
          style={innerStyle}
          className={`relative transition-transform duration-300 ease-out transform-gpu rounded-2xl shadow-2xl bg-white overflow-hidden`} 
        >
          {/* Background glow */}
          <div className="absolute inset-0 -z-10 pointer-events-none">
            <div
              className="w-full h-full blur-3xl opacity-40"
              style={{
                background:
                  "linear-gradient(120deg, rgba(99,102,241,0.18), rgba(14,165,233,0.12) 40%, rgba(59,130,246,0.08))",
                transform: `translateZ(-60px) scale(1.08)`,
              }}
            />
          </div>

          {/* Image with pop-out */}
          <div className="p-6 flex flex-col items-start gap-4">
            <div
              className="relative rounded-xl overflow-hidden shadow-lg"
              style={{ transform: `translateZ(40px)` }}
            >
              <img src={image} alt={title} className="w-full h-40 object-cover" />
            </div>

            <div className="transform-none" style={{ transform: `translateZ(30px)` }}>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
            </div>

            <div className="mt-4 flex items-center gap-3" style={{ transform: `translateZ(20px)` }}>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm shadow">Action</button>
              <button className="px-3 py-2 border border-gray-200 rounded-lg text-sm">Details</button>
            </div>
          </div>

          {/* subtle border highlight */}
          <div className="absolute inset-0 pointer-events-none rounded-2xl ring-1 ring-black/5" />
        </div>
      </div>
    </div>
  );
}