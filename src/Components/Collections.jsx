import React, { useEffect, useMemo, useRef, useState } from "react";
import { tables } from "../assets/assets"; 
import { ChevronLeft, ChevronRight, Grid2X2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const useResponsiveItemsPerPage = () => {
  const [itemsPerPage, setItemsPerPage] = useState(5);
  useEffect(() => {
    const mqSmall = window.matchMedia("(max-width: 639px)");
    const mqMedium = window.matchMedia("(min-width: 640px) and (max-width: 1023px)");
    const update = () => {
      if (mqSmall.matches) setItemsPerPage(2);
      else if (mqMedium.matches) setItemsPerPage(3);
      else setItemsPerPage(5);
    };
    update();
    mqSmall.addEventListener("change", update);
    mqMedium.addEventListener("change", update);
    return () => {
      mqSmall.removeEventListener("change", update);
      mqMedium.removeEventListener("change", update);
    };
  }, []);
  return itemsPerPage;
};

const Skeleton = () => (
  <div className="w-full h-[26rem] md:h-[24rem] lg:h-[22rem] bg-neutral-200/70 dark:bg-neutral-800/50 rounded-3xl animate-pulse" />
);

const Collections = () => {
  const itemsPerPage = useResponsiveItemsPerPage();
  const [startIndex, setStartIndex] = useState(0);
  const total = tables?.length ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / itemsPerPage));
  const currentPage = Math.min(totalPages, Math.floor(startIndex / itemsPerPage) + 1);
  const containerRef = useRef(null);

  const pageItems = useMemo(() => {
    return tables?.slice(startIndex, startIndex + itemsPerPage) ?? [];
  }, [startIndex, itemsPerPage]);

  const canPrev = startIndex > 0;
  const canNext = startIndex + itemsPerPage < total;

  const handleNext = () => {
    if (canNext) setStartIndex((s) => s + itemsPerPage);
  };
  const handlePrev = () => {
    if (canPrev) setStartIndex((s) => Math.max(0, s - itemsPerPage));
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [canNext, canPrev, itemsPerPage]);

  useEffect(() => {
    if (startIndex >= total) setStartIndex(Math.max(0, (totalPages - 1) * itemsPerPage));
  }, [itemsPerPage, total, totalPages]);

  return (
    <section id="collections" className="w-full py-16 relative">
      <div className="px-6 md:px-10 max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 grid place-items-center rounded-2xl bg-gradient-to-br from-black to-neutral-800 text-white shadow-xl shadow-black/20 dark:from-white/10 dark:to-white/5">
            <Grid2X2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight flex items-center gap-2">
              Popular Collections
              <Sparkles className="h-6 w-6 text-yellow-500 animate-pulse" />
            </h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">Curated designs, refreshed every visit.</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
          <span>Page</span>
          <span className="font-semibold text-neutral-800 dark:text-neutral-200">{currentPage}</span>
          <span>/ {totalPages}</span>
        </div>
      </div>

      <div className="relative mt-10">
        <div className="px-6 md:px-10 max-w-7xl mx-auto">
          <div className="h-2 w-full rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-white dark:to-neutral-300 transition-all"
              style={{ width: `${(currentPage / totalPages) * 100}%` }}
            />
          </div>

          <div className="relative mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${startIndex}-${itemsPerPage}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                ref={containerRef}
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
              >
                {total === 0 && [1, 2, 3, 4, 5].slice(0, itemsPerPage).map((k) => <Skeleton key={k} />)}
                {pageItems.map((src, idx) => (
                  <div
                    key={idx}
                    className="group/card relative rounded-3xl p-[2px] bg-gradient-to-br from-neutral-200 via-neutral-100 to-neutral-300 dark:from-white/10 dark:via-white/5 dark:to-white/10 shadow-2xl"
                  >
                    <motion.figure
                      whileHover={{ y: -8 }}
                      className="relative w-full h-[26rem] md:h-[24rem] lg:h-[22rem] rounded-2xl overflow-hidden bg-neutral-100/70 dark:bg-neutral-900/40 ring-1 ring-black/5 dark:ring-white/10"
                    >
                      <img
                        src={src}
                        alt={`table-${startIndex + idx + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover object-center scale-[1.03] transition-transform duration-500 group-hover/card:scale-105"
                      />
                      <figcaption className="absolute left-3 top-3 px-2.5 py-1 text-[11px] font-medium rounded-full backdrop-blur-sm bg-white/70 dark:bg-black/40 text-neutral-800 dark:text-neutral-200 ring-1 ring-black/5 dark:ring-white/10">
                        #{startIndex + idx + 1}
                      </figcaption>
                      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 px-3 py-2 rounded-xl backdrop-blur-md bg-white/60 dark:bg-black/40 ring-1 ring-black/5 dark:ring-white/10 opacity-0 translate-y-2 group-hover/card:opacity-100 group-hover/card:translate-y-0 transition-all">
                        <span className="text-xs font-medium text-neutral-800 dark:text-neutral-200">Collection {startIndex + idx + 1}</span>
                        <button className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-neutral-900 text-white hover:opacity-90 dark:bg-white dark:text-black">
                          View
                        </button>
                      </div>
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0 opacity-0 group-hover/card:opacity-100 transition-opacity" />
                    </motion.figure>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            {canPrev && (
              <button
                onClick={handlePrev}
                aria-label="Previous collection page"
                className="absolute -left-3 md:-left-6 top-1/2 -translate-y-1/2 rounded-full p-3 md:p-4 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl ring-1 ring-black/20 dark:ring-white/20 shadow-2xl hover:scale-110 transition focus:outline-none focus:ring-2 focus:ring-neutral-400"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            {canNext && (
              <button
                onClick={handleNext}
                aria-label="Next collection page"
                className="absolute -right-3 md:-right-6 top-1/2 -translate-y-1/2 rounded-full p-3 md:p-4 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl ring-1 ring-black/20 dark:ring-white/20 shadow-2xl hover:scale-110 transition focus:outline-none focus:ring-2 focus:ring-neutral-400"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </div>

          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => {
                const active = i + 1 === currentPage;
                return (
                  <button
                    key={i}
                    onClick={() => setStartIndex(i * itemsPerPage)}
                    aria-label={`Go to page ${i + 1}`}
                    className={`h-3 rounded-full transition-all ${
                      active
                        ? "w-8 bg-neutral-900 dark:bg-white"
                        : "w-3 bg-neutral-300 hover:bg-neutral-400 dark:bg-neutral-700 hover:dark:bg-neutral-600"
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Collections;
