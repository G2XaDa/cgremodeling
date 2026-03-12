"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faArrowDown,
  faLocationDot,
  faStar,
  faHammer,
} from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import GlassCard from "./ui/GlassCard";
import BlurText from "./ui/BlurText";
import ShimmerButton from "./ui/ShimmerButton";

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen min-h-[650px] max-h-[950px] overflow-hidden">
      {/* Background image with zoom animation */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.25, 0.1, 0.25, 1] }}
        className="absolute inset-0"
      >
        <Image
          src="/bathroom-after.jpg"
          alt="CG Remodeling bathroom project"
          fill
          className="object-cover"
          priority
        />
      </motion.div>

      {/* Layered overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-black/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      {/* Subtle vignette */}
      <div className="absolute inset-0" style={{ boxShadow: "inset 0 0 150px rgba(0,0,0,0.3)" }} />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-between pt-24 pb-8 px-5 max-w-6xl mx-auto">
        {/* Main hero content */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="max-w-2xl">
            {/* Small label */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center gap-2 mb-6"
            >
              <div className="h-px w-8 bg-orange-500" />
              <span className="text-orange-400 text-xs font-semibold uppercase tracking-widest">
                Streator, IL
              </span>
            </motion.div>

            {/* Main text with blur reveal */}
            <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-[1.05] mb-5">
              <BlurText text="Your home," delay={0.4} />
              <br />
              <span className="text-orange-400">
                <BlurText text="done right." delay={0.7} />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="text-white/60 text-base md:text-lg max-w-md mb-8 leading-relaxed"
            >
              Kitchen, bath & full home remodeling.
              <br />
              Free estimates. Fair prices. Quality work.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.15 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <a href="tel:8158227586">
                <ShimmerButton>
                  <FontAwesomeIcon icon={faPhone} className="w-3.5 h-3.5" />
                  Call 815-822-7586
                </ShimmerButton>
              </a>
              <motion.button
                onClick={() =>
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                }
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="backdrop-blur-md bg-white/10 hover:bg-white/15 text-white font-semibold px-7 py-3.5 rounded-xl text-sm border border-white/20 transition-all"
              >
                Get Free Estimate
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Bottom glass cards */}
        <div className="flex flex-col sm:flex-row gap-3 mt-8">
          <GlassCard delay={1.3} className="px-5 py-4 flex items-center gap-3 flex-1">
            <div className="w-9 h-9 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
              <FontAwesomeIcon icon={faPhone} className="w-4 h-4 text-orange-400" />
            </div>
            <div>
              <p className="text-white/50 text-[10px] uppercase tracking-widest">Call or Text</p>
              <p className="text-white font-semibold text-sm">815-822-7586</p>
            </div>
          </GlassCard>

          <GlassCard delay={1.45} className="px-5 py-4 flex items-center gap-3 flex-1">
            <div className="w-9 h-9 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
              <FontAwesomeIcon icon={faLocationDot} className="w-4 h-4 text-orange-400" />
            </div>
            <div>
              <p className="text-white/50 text-[10px] uppercase tracking-widest">Serving</p>
              <p className="text-white font-semibold text-sm">Streator, IL & Area</p>
            </div>
          </GlassCard>

          <GlassCard delay={1.6} className="px-5 py-4 flex items-center gap-3 flex-1">
            <div className="w-9 h-9 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
              <FontAwesomeIcon icon={faStar} className="w-4 h-4 text-orange-400" />
            </div>
            <div>
              <p className="text-white/50 text-[10px] uppercase tracking-widest">Estimates</p>
              <p className="text-white font-semibold text-sm">Always Free</p>
            </div>
          </GlassCard>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="flex justify-center mt-6"
        >
          <motion.button
            onClick={() =>
              document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })
            }
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="text-white/30 hover:text-white/60 transition-colors"
          >
            <FontAwesomeIcon icon={faArrowDown} className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
