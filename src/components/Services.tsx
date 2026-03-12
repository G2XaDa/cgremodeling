"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faKitchenSet,
  faBath,
  faFillDrip,
  faHammer,
  faWrench,
  faHouse,
} from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

const services: { icon: IconDefinition; name: string }[] = [
  { icon: faKitchenSet, name: "Kitchen Remodeling" },
  { icon: faBath, name: "Bathroom Remodeling" },
  { icon: faFillDrip, name: "Drywall & Painting" },
  { icon: faHammer, name: "Flooring & Tile" },
  { icon: faWrench, name: "Carpentry & Trim" },
  { icon: faHouse, name: "Full Home Remodels" },
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-orange-600 font-semibold text-sm mb-2">What We Do</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-stone-900 mb-12">
            Our Services
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <AnimatedSection key={s.name} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group p-6 rounded-xl border border-stone-200 hover:border-orange-200 hover:bg-orange-50/40 transition-colors cursor-default"
              >
                <FontAwesomeIcon
                  icon={s.icon}
                  className="w-6 h-6 text-stone-400 group-hover:text-orange-600 transition-colors mb-4"
                />
                <p className="font-heading font-semibold text-stone-800 text-sm">
                  {s.name}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
