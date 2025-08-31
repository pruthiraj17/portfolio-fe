import React from "react";

const Section = ({ id, title, children, bgColor }) => (
  <section
    id={id}
    className={`w-full py-20 px-4 sm:px-8 transition-colors duration-500`} style={{ background: bgColor }}
  >
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-[#FEC544]">{title}</h2>
      {children}
    </div>
  </section>
);

export default Section;
