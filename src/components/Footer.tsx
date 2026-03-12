"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faLocationDot,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";
import ShimmerButton from "./ui/ShimmerButton";

export default function Footer() {
  return (
    <footer className="bg-stone-900 overflow-hidden">
      {/* CTA Banner */}
      <div className="relative bg-orange-600 py-12 px-5">
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="cta-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cta-grid)" />
          </svg>
        </div>

        <div className="relative max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-white mb-1">
              Ready to start your project?
            </h3>
            <p className="text-white/70 text-sm">
              Free estimates, no obligation. Let&apos;s talk about what you need.
            </p>
          </div>
          <div className="flex gap-3">
            <a href="tel:8158227586">
              <ShimmerButton className="!bg-white !text-orange-700 hover:!shadow-white/25">
                <FontAwesomeIcon icon={faPhone} className="w-3.5 h-3.5" />
                Call Now
              </ShimmerButton>
            </a>
            <motion.button
              onClick={() =>
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
              }
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="text-white font-semibold text-sm px-6 py-3.5 rounded-xl border border-white/30 hover:bg-white/10 transition-all flex items-center gap-2"
            >
              Get Estimate
              <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-5 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-orange-600 rounded-md flex items-center justify-center">
                <span className="font-heading text-white text-sm font-bold">CG</span>
              </div>
              <span className="font-heading text-white text-sm font-bold tracking-wide">
                CG REMODELING
              </span>
            </div>
            <p className="text-stone-500 text-sm leading-relaxed max-w-xs">
              Quality remodeling for Streator, IL and surrounding areas. Fair prices,
              honest work, free estimates on every project.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-white font-semibold text-sm mb-4 tracking-wide">
              Services
            </h4>
            <ul className="space-y-2.5">
              {[
                "Kitchen Remodeling",
                "Bathroom Remodeling",
                "Drywall & Painting",
                "Flooring & Tile",
                "Carpentry & Trim",
                "Full Home Remodels",
              ].map((s) => (
                <li key={s} className="text-stone-500 text-sm hover:text-stone-300 transition-colors cursor-default">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-white font-semibold text-sm mb-4 tracking-wide">
              Contact
            </h4>
            <div className="space-y-4">
              <a href="tel:8158227586" className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-stone-800 group-hover:bg-orange-600 flex items-center justify-center transition-colors">
                  <FontAwesomeIcon icon={faPhone} className="w-3 h-3 text-stone-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-stone-500 text-xs">Call or Text</p>
                  <p className="text-white text-sm font-medium group-hover:text-orange-400 transition-colors">
                    815-822-7586
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-stone-800 flex items-center justify-center">
                  <FontAwesomeIcon icon={faLocationDot} className="w-3 h-3 text-stone-500" />
                </div>
                <div>
                  <p className="text-stone-500 text-xs">Location</p>
                  <p className="text-white text-sm font-medium">Streator, IL</p>
                </div>
              </div>

              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-stone-800 group-hover:bg-blue-600 flex items-center justify-center transition-colors">
                  <FontAwesomeIcon icon={faFacebook} className="w-3.5 h-3.5 text-stone-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-stone-500 text-xs">Social</p>
                  <p className="text-white text-sm font-medium group-hover:text-blue-400 transition-colors">
                    Facebook
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-stone-600 text-xs">
            © {new Date().getFullYear()} CG Remodeling. All rights reserved.
          </p>
          <p className="text-stone-700 text-xs">
            Serving Streator, IL & surrounding communities
          </p>
        </div>
      </div>
    </footer>
  );
}
