import React from "react";
import Process from "./Process";

const WhatWeDo = () => {
  const steps = [
    {
      title: "Talk to our Interior Designer",
      subtitle: "& Get an Estimate",
      icon: "meeting",
    },
    {
      title: "Detailed Drawing",
      subtitle: "and Approval",
      icon: "drawing",
    },
    {
      title: "Production at Own",
      subtitle: "Factories",
      icon: "factory",
    },
    {
      title: "Material Delivery",
      subtitle: "& Execution",
      icon: "truck",
    },
    {
      title: "On Time Project",
      subtitle: "Hand Over",
      icon: "handover",
    },
  ];

  const activeIndex = 2;

  const Icon = ({ name, color }) => {
    const common = {
      fill: "none",
      stroke: color,
      strokeWidth: 1.6,
      strokeLinecap: "round",
      strokeLinejoin: "round",
    };
    switch (name) {
      case "meeting":
        return (
          <svg viewBox="0 0 24 24" className="w-10 h-10">
            <path {...common} d="M7 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
            <path {...common} d="M17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
            <path {...common} d="M2.5 19a4.5 4.5 0 0 1 9 0v1.5H2.5V19Z" />
            <path {...common} d="M12.5 19a4.5 4.5 0 0 1 9 0v1.5h-9V19Z" />
          </svg>
        );
      case "drawing":
        return (
          <svg viewBox="0 0 24 24" className="w-10 h-10">
            <rect {...common} x="3" y="4" width="12" height="16" rx="1.5" />
            <path {...common} d="M6 8h6M6 12h6M6 16h4" />
            <path {...common} d="M16 15l3.2-6.4a1.5 1.5 0 1 1 2.7 1.3L18.8 16a2 2 0 0 1-1.8 1.1H15l1-2.1Z" />
          </svg>
        );
      case "factory":
        return (
          <svg viewBox="0 0 24 24" className="w-10 h-10">
            <path {...common} d="M3 20V9l6 3V9l6 3V8l6 4v8H3Z" />
            <path {...common} d="M7 20v-3M11 20v-3M15 20v-3M19 20v-3" />
            <path {...common} d="M6 4h4v3H6z" />
          </svg>
        );
      case "truck":
        return (
          <svg viewBox="0 0 24 24" className="w-10 h-10">
            <path {...common} d="M2 7h11v7H2z" />
            <path {...common} d="M13 10h4l3 3v1h-7" />
            <circle cx="6" cy="18" r="2" stroke={color} fill="none" strokeWidth="1.6" />
            <circle cx="17" cy="18" r="2" stroke={color} fill="none" strokeWidth="1.6" />
          </svg>
        );
      case "handover":
        return (
          <svg viewBox="0 0 24 24" className="w-10 h-10">
            <path {...common} d="M4 15h7l2-2 2 2h5" />
            <path {...common} d="M16 6l2-2 2 2-2 2-2-2Z" />
            <path {...common} d="M18 4v5" />
            <path {...common} d="M3 12v6a2 2 0 0 0 2 2h8" />
          </svg>
        );
      default:
        return null;
    }
  };

  const Connector = ({ active }) => (
    <div className="flex-1 hidden md:flex items-center mx-4">
      <div className={`h-px w-full ${active ? "bg-[#6F2C7E]" : "bg-gray-300"}`} />
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 -ml-2"
        fill="none"
        stroke={active ? "#6F2C7E" : "#CBD5E1"}
        strokeWidth="2"
      >
        <path d="M8 4l8 8-8 8" />
      </svg>
    </div>
  );

  return (
    <>
    <div id="what_we_do" className="h-auto">
      <div className="flex flex-col items-center justify-center px-6">
        <h1 className="text-4xl font-semibold mt-20">Design ‘N’ Build</h1>
        <p className="mt-10 ml-15 leading-relaxed ">
          Complete customization by qualified and experienced interior designers
          assigned to the client is the system of RAD. We provide complete
          solutions<br/> to your interiors including sharp and focused spatial
          planning, interior design, furnishings, and decoration. First we make
          the design in discussion with<br/> the client, get approval and then build
          it exactly as per plan. Each branch has expert designers, working
          closely with clients in cooperation with business development
          managers, factory and project installation team.
        </p>
        <h1 className="text-3xl font-semibold mt-20">
          100% Customized Home Interiors By Experts
        </h1>

        <div className="mt-20 w-full">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-4">
              {steps.map((s, i) => {
                const isActive = i <= activeIndex;
                const circleCls = isActive
                  ? "w-28 h-28 rounded-full flex items-center justify-center bg-[#6F2C7E]"
                  : "w-28 h-28 rounded-full flex items-center justify-center bg-white ring-2 ring-gray-300";

                return (
                  <React.Fragment key={s.title}>
                    <div className="flex flex-col items-center text-center max-w-[180px]">
                      <div className={circleCls}>
                        <Icon name={s.icon} color={isActive ? "#ffffff" : "#334155"} />
                      </div>
                      <div className="mt-3 text-sm leading-tight text-slate-800">
                        <div className="font-semibold">{s.title}</div>
                        {s.subtitle && <div className="text-slate-600">{s.subtitle}</div>}
                      </div>
                    </div>

                    {i < steps.length - 1 && <Connector active={i < activeIndex} />}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
    <Process />
    </>
  );
};

export default WhatWeDo;
