"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";

const projects = [
  {
    before: "/kitchen-before.jpg",
    after: "/kitchen-after.jpg",
    label: "Kitchen Ceiling – Wood Plank Install",
  },
  {
    before: "/demo-before.jpg",
    after: "/bathroom-after.jpg",
    label: "Full Bathroom Remodel",
  },
];

const gallery = [
  { src: "/bathroom-vanity.jpg", label: "Bathroom Vanity" },
  { src: "/trim-work.jpg", label: "Trim & Door Work" },
  { src: "/kitchen-after.jpg", label: "Kitchen Ceiling" },
  { src: "/bathroom-after.jpg", label: "Bathroom Remodel" },
];

export default function Work() {
  const [active, setActive] = useState(0);
  const [showAfter, setShowAfter] = useState(true);

  const project = projects[active];

  return (
    <section id="work" className="py-20 px-5 bg-stone-50">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-orange-600 font-semibold text-sm mb-2">Our Work</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-stone-900 mb-10">
            Before & After
          </h2>
        </AnimatedSection>

        {/* Before / After viewer */}
        <AnimatedSection delay={0.1}>
          <div className="relative rounded-2xl overflow-hidden bg-stone-200 aspect-[16/10] md:aspect-[16/8] mb-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${active}-${showAfter}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <Image
                  src={showAfter ? project.after : project.before}
                  alt={project.label}
                  fill
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>

            {/* Label */}
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-md">
              {showAfter ? "AFTER" : "BEFORE"}
            </div>

            {/* Toggle */}
            <button
              onClick={() => setShowAfter(!showAfter)}
              className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm hover:bg-white text-stone-800 text-xs font-semibold px-4 py-2 rounded-lg transition-colors shadow-md"
            >
              Show {showAfter ? "Before" : "After"}
            </button>
          </div>

          {/* Project tabs */}
          <div className="flex gap-2 mb-2">
            {projects.map((p, i) => (
              <button
                key={p.label}
                onClick={() => {
                  setActive(i);
                  setShowAfter(true);
                }}
                className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors ${
                  active === i
                    ? "bg-orange-600 text-white"
                    : "bg-stone-200 text-stone-600 hover:bg-stone-300"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Photo grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-10">
          {gallery.map((img, i) => (
            <AnimatedSection key={img.src} delay={i * 0.08}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.2 }}
                className="relative aspect-square rounded-xl overflow-hidden group"
              >
                <Image
                  src={img.src}
                  alt={img.label}
                  fill
                  className="object-cover group-hover:brightness-75 transition-all duration-300"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-xs font-medium">{img.label}</p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
