import React from "react";

const Title = ({ title, desc }) => {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <h2 className="text-5xl sm:text-4xl font-bold text-black">
        {title}
      </h2>
      <p className="mt-7 text-lg sm:text-base text-gray-900">
        {desc}
      </p>
    </div>
  );
};

export default Title;
