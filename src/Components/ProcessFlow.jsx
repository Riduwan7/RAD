import React from "react";

const Icons = {
  meeting: (cls) => (
    <svg viewBox="0 0 24 24" className={cls} fill="none" strokeWidth="1.6">
      <path d="M7 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M2.5 19a4.5 4.5 0 0 1 9 0v1.5H2.5V19Z" />
      <path d="M12.5 19a4.5 4.5 0 0 1 9 0v1.5h-9V19Z" />
    </svg>
  ),
  drawing: (cls) => (
    <svg viewBox="0 0 24 24" className={cls} fill="none" strokeWidth="1.6">
      <rect x="3" y="4" width="12" height="16" rx="1.5" />
      <path d="M6 8h6M6 12h6M6 16h4" />
      <path d="M16 15l3.2-6.4a1.5 1.5 0 1 1 2.7 1.3L18.8 16a2 2 0 0 1-1.8 1.1H15l1-2.1Z" />
    </svg>
  ),
  factory: (cls) => (
    <svg viewBox="0 0 24 24" className={cls} fill="none" strokeWidth="1.6">
      <path d="M3 20V9l6 3V9l6 3V8l6 4v8H3Z" />
      <path d="M7 20v-3M11 20v-3M15 20v-3M19 20v-3" />
      <path d="M6 4h4v3H6z" />
    </svg>
  ),
  truck: (cls) => (
    <svg viewBox="0 0 24 24" className={cls} fill="none" strokeWidth="1.6">
      <path d="M2 7h11v7H2z" />
      <path d="M13 10h4l3 3v1h-7" />
      <circle cx="6" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </svg>
  ),
  handover: (cls) => (
    <svg viewBox="0 0 24 24" className={cls} fill="none" strokeWidth="1.6">
      <path d="M4 15h7l2-2 2 2h5" />
      <path d="M16 6l2-2 2 2-2 2-2-2Z" />
      <path d="M18 4v5" />
      <path d="M3 12v6a2 2 0 0 0 2 2h8" />
    </svg>
  ),
};

const Arrow = ({ active }) => (
  <div className="flex-1 mx-2 hidden md:flex items-center">
    <div
      className={`h-px w-full ${
        active ? "bg-brand-plum" : "bg-gray-300"
      }`}
    />
    <svg
      viewBox="0 0 24 24"
      className={`w-5 h-5 -ml-2 ${active ? "text-brand-plum" : "text-gray-400"}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M8 4l8 8-8 8" />
    </svg>
  </div>
);
export default function ProcessFlow({
  steps = [],
}) {
  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-4">
        {steps.map((s, i) => {
          const isActive = s.state !== "upcoming";
          const circle =
            "relative flex items-center justify-center w-28 h-28 rounded-full shrink-0";
          const iconStroke = isActive ? "stroke-white" : "stroke-gray-600";
          const ringCls = isActive
            ? "bg-brand-plum text-white"
            : "bg-white ring-2 ring-gray-300 text-gray-700";

          return (
            <React.Fragment key={s.title + i}>
              <div className="flex flex-col items-center text-center max-w-[180px]">
                <div className={`${circle} ${ringCls}`}>
                  {Icons[s.icon]?.("w-12 h-12 " + iconStroke)}
                </div>

                <div className="mt-3 text-sm leading-tight text-gray-800">
                  <div className="font-medium">{s.title}</div>
                  {s.subtitle && (
                    <div className="text-gray-600">{s.subtitle}</div>
                  )}
                </div>
              </div>

              {i < steps.length - 1 && <Arrow active={i < 2} />}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
