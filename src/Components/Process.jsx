import React from "react";
import { motion } from "framer-motion";

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.96, y: 16 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const floatVariants = {
  rest: { y: 0 },
  hover: { y: -6, transition: { duration: 0.35, ease: "easeOut" } },
};

const listItemVariants = {
  hidden: { opacity: 0, y: 8 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08 + 0.2, duration: 0.45, ease: "easeOut" },
  }),
};

const steps = [
  {
    key: "design",
    title: "Design",
    bg: "bg-blue-50",
    image: "/Design.jpg",
    points: [
      "Project is allocated to a designer with clear instructions from the business development manager who initially deals with the client.",
      "Study the requirements in detail: In discussion with the client, with the help of floor plan, the designer understands the space and requirements carefully.",
      "Detailed drawing is prepared and sent to the client.",
      "Finalization of drawings in mutual agreement. Drawings sent to the factory for production.",
    ],
    cta: "Meet Our Interior Designer",
  },
  {
    key: "production",
    title: "Production",
    bg: "bg-white",
    image: "/production.jpg",
    points: [
      "Clarifications and confirmations made between factory manager and designer.",
      "A revisit to the house/flat is made to repeat the actual measurements to confirm it with the drawings received in the factory.",
      "Production is scheduled on a date in agreement with client, as per confirmation of site status by project manager.",
    ],
    cta: "Get Customized Home Interiors",
  },
  {
    key: "execution",
    title: "Execution",
    bg: "bg-blue-50",
    image: "/execution.jpg",
    points: [
      "Project implementation is planned well in advance by the team head. Installation starts immediately upon delivery of products at site.",
      "We have our own logistics team to provide easy and safe transportation for furnishings to site.",
      "Number of days expected for installation as per the volume of work is informed to the client.",
    ],
    cta: "Plan an Interior Project",
  },
  {
    key: "handover",
    title: "Project Handover",
    bg: "bg-white",
    image: "/handover.jpg",
    fallbackImage: "/production.jpg",
    points: [
      "We are totally committed to on-time & accurate completion of every project.",
      "Our team ensures no debris, noise or disturbance is caused and also guarantees the safety and welfare of the surrounding neighbors.",
      "Our team will leave your site only after getting the satisfaction report.",
    ],
    cta: "Deal Directly with the Company",
  },
];

const ProcessRow = ({ step, index }) => {
  const isEven = index % 2 === 1;
  const imageSrc = step.image || step.fallbackImage;

  return (
    <div className={`${step.bg} relative overflow-hidden`}>
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch"
        >
          <motion.div
            variants={imageVariants}
            className={`${isEven ? "md:order-2" : ""} flex`}
          >
            <motion.div
              initial="rest"
              whileHover="hover"
              variants={floatVariants}
              className="relative group flex-1 rounded-[1.5rem] p-[2px] bg-gradient-to-br from-neutral-200 via-neutral-100 to-neutral-300 shadow-xl"
            >
              <div className="absolute -inset-1 rounded-[1.6rem] bg-gradient-to-br from-cyan-200/40 via-transparent to-transparent blur-xl opacity-50" />
              <figure className="relative h-full w-full rounded-[1.3rem] overflow-hidden ring-1 ring-black/5 bg-white flex">
                <img
                  src={imageSrc}
                  alt={step.title}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  onError={(e) => {
                    if (step.fallbackImage && e.currentTarget.src.indexOf(step.fallbackImage) === -1) {
                      e.currentTarget.src = step.fallbackImage;
                    }
                  }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </figure>
            </motion.div>
          </motion.div>

          <motion.div variants={sectionVariants} className={`${isEven ? "md:order-1" : ""} flex items-center`}>
            <div className="max-w-xl lg:max-w-none">
              <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-cyan-600/20 bg-cyan-50 text-cyan-700">
                Step {index + 1}
              </div>
              <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight bg-gradient-to-r from-neutral-900 via-neutral-700 to-neutral-500 bg-clip-text text-transparent">
                {step.title}
              </h2>
              <ul className="mt-5 space-y-3 list-disc list-outside pl-5 text-[15px] leading-relaxed text-neutral-700">
                {step.points.map((p, i) => (
                  <motion.li key={i} custom={i} variants={listItemVariants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.8 }}>
                    {p}
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-800 text-white px-5 py-3 text-sm font-medium shadow-md hover:bg-cyan-900 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                >
                  {step.cta}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

const Process = () => {
  return (
    <section aria-labelledby="process-heading" className="relative">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-24 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-cyan-100 blur-3xl opacity-40" />
      </div>

      <h1 id="process-heading" className="sr-only">Our Process</h1>
      {steps.map((step, i) => (
        <ProcessRow step={step} index={i} key={step.key} />
      ))}
    </section>
  );
};

export default Process;
