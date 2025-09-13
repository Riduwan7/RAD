import React from "react";
import { motion } from "framer-motion";

const Kitchen = () => {
  const designs = [
    { id: 1, title: "Modular Kitchen A", img: "./public/modular kitchen.png" },
    { id: 2, title: "Modular Kitchen B", img: "./public/modular kitchen2.png" },
    { id: 3, title: "Modular Kitchen C", img: "./public/modular kitchen3.png" },
    { id: 4, title: "Modular Kitchen D", img: "./public/modular kitchen4.png" },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 22 } },
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-50 via-white to-zinc-50 px-4 sm:px-8 lg:px-16 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-800 to-neutral-500">Kitchen Designs</span>
          </h1>
          <div className="hidden md:flex items-center gap-2 text-sm text-neutral-500">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
            <span>4 curated concepts</span>
          </div>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {designs.map((d) => (
            <motion.article
              key={d.id}
              variants={item}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="relative">
                <motion.img
                  src={d.img}
                  alt={d.title}
                  loading="lazy"
                  className="w-full aspect-video object-cover"
                  whileHover={{ scale: 1.04 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-60" />

                <div className="absolute left-3 top-3">
                  <span className="rounded-full bg-white/80 backdrop-blur px-3 py-1 text-xs font-medium text-neutral-700 shadow">
                    Premium
                  </span>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-neutral-800 group-hover:text-neutral-900">
                    {d.title}
                  </h3>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="rounded-xl px-3 py-1.5 text-sm font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-300"
                    aria-label={`View ${d.title}`}
                  >
                    View
                  </motion.button>
                </div>

                <p className="mt-1 text-sm text-neutral-500">
                  Soft matte finishes, hidden storage, and efficient work triangles.
                </p>
              </div>

              <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute -inset-x-10 -top-20 h-40 rotate-12 bg-white/20 blur-2xl" />
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </main>
  );
};

export default Kitchen;
