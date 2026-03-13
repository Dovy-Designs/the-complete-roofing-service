import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { siteConfig } from "../config";



export default function BeforeAfter() {
  const [sliderPos, setSliderPos] = useState(50);
  const [activeProject, setActiveProject] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;

    setSliderPos(Math.min(Math.max(position, 0), 100));
  };

  return (
    <section id="projects" className="py-24 bg-white overflow-hidden">
      <div className="section-padding mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-4">
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">
              The <span className="text-brand-orange">Transformation</span> Speaks for Itself.
            </h2>
            <p className="text-xl text-gray-600 mb-12">
              Slide to see how we turn aging, damaged roofs into architectural masterpieces that enhance property value.
            </p>

            <div className="space-y-4">
              {siteConfig.projects.map((project, index) => (
                <button
                  key={project.title}
                  onClick={() => setActiveProject(index)}
                  className={`w-full text-left p-6 rounded-2xl border-2 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 ${activeProject === index
                    ? "border-brand-orange bg-brand-orange/5"
                    : "border-gray-100 hover:border-gray-200"
                    }`}
                >
                  <span className="block text-xs font-bold uppercase text-gray-500 mb-1">{project.location}</span>
                  <span className="text-xl font-bold">{project.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div
              ref={containerRef}
              className="relative aspect-[16/10] rounded-[40px] overflow-hidden cursor-ew-resize select-none shadow-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
              tabIndex={0}
              aria-label="Image comparison slider"
              onMouseMove={handleMove}
              onTouchMove={handleMove}
            >
              <img
                src={siteConfig.projects[activeProject].after}
                alt="After"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Before Image (Clipped) */}
              <div
                className="absolute inset-0 w-full h-full overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src={siteConfig.projects[activeProject].before}
                  alt="Before"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute top-8 left-8 bg-brand-dark/80 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-bold">
                  BEFORE
                </div>
              </div>

              <div className="absolute top-8 right-8 bg-brand-orange/80 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-bold">
                AFTER
              </div>

              {/* Slider Handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white z-20"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center">
                  <div className="flex gap-1">
                    <div className="w-1 h-4 bg-brand-orange rounded-full"></div>
                    <div className="w-1 h-4 bg-brand-orange rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
