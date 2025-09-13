import React, { useMemo, useState } from "react";
import { Chairs as chairImages } from "../assets/assets";

const TiltCard = ({ children }) => {
  const [style, setStyle] = useState({});

  const onMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (py - 0.5) * -6; // tilt X
    const ry = (px - 0.5) * 6;  // tilt Y

    setStyle({
      transform: `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`,
    });
  };

  const onLeave = () =>
    setStyle({ transform: "rotateX(0deg) rotateY(0deg) translateZ(0)" });

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group [perspective:1000px]"
    >
      <div
        style={style}
        className="transition-transform duration-200 ease-out"
      >
        {children}
      </div>
    </div>
  );
};

const Chairs = () => {
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerPage = 5; // show 5 images at a time
  const total = chairImages?.length ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / itemsPerPage));
  const currentPage = Math.floor(startIndex / itemsPerPage) + 1;

  const pageItems = useMemo(
    () => chairImages.slice(startIndex, startIndex + itemsPerPage),
    [startIndex]
  );

  const handleNext = () => {
    if (startIndex + itemsPerPage < chairImages.length) {
      setStartIndex(startIndex + itemsPerPage);
    }
  };

  const handlePrev = () => {
    if (startIndex - itemsPerPage >= 0) {
      setStartIndex(startIndex - itemsPerPage);
    }
  };

  return (
    <section id="chairs" className="w-full mt-20 relative">
      <div className="px-6 md:px-10 max-w-7xl mx-auto">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-center md:text-left bg-gradient-to-r from-neutral-900 via-neutral-700 to-neutral-500 bg-clip-text text-transparent">
              Seating & Surfaces Collection
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              Explore our curated selection — bold silhouettes, soft finishes.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm">
            <span className="px-3 py-1 rounded-full border border-neutral-200 text-neutral-600">
              {currentPage} / {totalPages}
            </span>
          </div>
        </div>

        <div className="relative mt-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 md:gap-6">
            {pageItems.map((src, idx) => (
              <TiltCard key={idx}>
                <div className="rounded-3xl p-[2px] bg-gradient-to-br from-neutral-200 via-neutral-100 to-neutral-300 shadow-xl">
                  <figure className="relative h-[26rem] md:h-[24rem] lg:h-[22rem] w-full rounded-[1.3rem] overflow-hidden bg-white/70 ring-1 ring-black/5">
                    <img
                      src={src}
                      alt={`chair-${startIndex + idx + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 px-3 py-2 rounded-xl backdrop-blur-md bg-white/60 ring-1 ring-black/5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                      <span className="text-xs font-medium text-neutral-700">
                        Chair #{startIndex + idx + 1}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-neutral-500">
                        View
                      </span>
                    </figcaption>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </figure>
                </div>
              </TiltCard>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between">
            <div className="flex gap-3">
              <button
                onClick={handlePrev}
                disabled={startIndex === 0}
                className="px-5 py-2 rounded-full border border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                Prev
              </button>
              <button
                onClick={handleNext}
                disabled={startIndex + itemsPerPage >= chairImages.length}
                className="px-5 py-2 rounded-full border border-neutral-900 bg-neutral-900 text-white hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                Next
              </button>
            </div>

            {totalPages > 1 && (
              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }).map((_, i) => {
                  const active = i === currentPage - 1;
                  return (
                    <button
                      key={i}
                      onClick={() => setStartIndex(i * itemsPerPage)}
                      aria-label={`Go to page ${i + 1}`}
                      className={`h-2.5 rounded-full transition-all ${
                        active
                          ? "w-6 bg-neutral-900"
                          : "w-2.5 bg-neutral-300 hover:bg-neutral-400"
                      }`}
                      style={{ blockSize: "10px" }}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Chairs;
