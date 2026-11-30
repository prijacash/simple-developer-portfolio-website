import React from "react";
import userData from "@constants/data";
import VentureCard from "./VentureCard";

export default function AiWork() {
  return (
    <section id="ai-automation" className="bg-[#F1F1F1] dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4">
        <header className="flex flex-col md:flex-row justify-between items-center pt-12 md:pt-16 mb-8 md:mb-12">
          <h1 className="text-5xl xs:text-6xl lg:text-8xl max-w-lg font-bold text-gray-800 dark:text-gray-100 my-8 md:my-0 text-center lg:text-left">
            AI & Automation Work
          </h1>
        </header>

        <div className="grid md:grid-cols-2 gap-8 pb-4 md:pb-8">
          {userData.aiWork.map((item, idx) => (
            <VentureCard
              key={item.title}
              title={item.title}
              summary={item.summary}
              label={item.label}
              links={item.links}
              number={idx + 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
