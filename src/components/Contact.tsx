"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faLocationDot,
  faCheck,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form:", form);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", phone: "", service: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left: contact info */}
          <div className="lg:col-span-2">
            <AnimatedSection>
              <p className="text-orange-600 font-semibold text-sm mb-2">
                Get In Touch
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-stone-900 mb-6">
                Free Estimate
              </h2>
              <p className="text-stone-500 text-sm leading-relaxed mb-8">
                Call, text, or fill out the form. We&apos;ll get back to you quickly
                with a free, no-obligation estimate.
              </p>

              <div className="space-y-5">
                <a href="tel:8158227586" className="flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 group-hover:bg-orange-600 flex items-center justify-center transition-colors">
                    <FontAwesomeIcon
                      icon={faPhone}
                      className="w-4 h-4 text-orange-600 group-hover:text-white transition-colors"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-stone-400">Call or text</p>
                    <p className="font-semibold text-stone-800 group-hover:text-orange-600 transition-colors">
                      815-822-7586
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                    <FontAwesomeIcon
                      icon={faLocationDot}
                      className="w-4 h-4 text-orange-600"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-stone-400">Location</p>
                    <p className="font-semibold text-stone-800">
                      Streator, IL & surrounding areas
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            <AnimatedSection delay={0.1}>
              <div className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8">
                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.div
                      key="done"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center py-12 text-center"
                    >
                      <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
                        <FontAwesomeIcon
                          icon={faCheck}
                          className="w-5 h-5 text-green-600"
                        />
                      </div>
                      <p className="font-heading font-bold text-lg text-stone-900">
                        Message sent!
                      </p>
                      <p className="text-sm text-stone-500 mt-1">
                        We&apos;ll be in touch soon.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-4"
                    >
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-medium text-stone-500 mb-1.5 block">
                            Name *
                          </label>
                          <input
                            required
                            type="text"
                            value={form.name}
                            onChange={(e) =>
                              setForm({ ...form, name: e.target.value })
                            }
                            className="w-full border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition-colors outline-none"
                            placeholder="Your name"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-stone-500 mb-1.5 block">
                            Phone *
                          </label>
                          <input
                            required
                            type="tel"
                            value={form.phone}
                            onChange={(e) =>
                              setForm({ ...form, phone: e.target.value })
                            }
                            className="w-full border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition-colors outline-none"
                            placeholder="(815) 000-0000"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-medium text-stone-500 mb-1.5 block">
                          Service
                        </label>
                        <select
                          value={form.service}
                          onChange={(e) =>
                            setForm({ ...form, service: e.target.value })
                          }
                          className="w-full border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition-colors outline-none appearance-none bg-white"
                        >
                          <option value="">What do you need done?</option>
                          <option>Kitchen Remodeling</option>
                          <option>Bathroom Remodeling</option>
                          <option>Drywall &amp; Painting</option>
                          <option>Flooring &amp; Tile</option>
                          <option>Carpentry &amp; Trim</option>
                          <option>Full Home Remodel</option>
                          <option>Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-medium text-stone-500 mb-1.5 block">
                          Details
                        </label>
                        <textarea
                          rows={3}
                          value={form.message}
                          onChange={(e) =>
                            setForm({ ...form, message: e.target.value })
                          }
                          className="w-full border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-800 focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition-colors outline-none resize-none"
                          placeholder="Tell us about your project (optional)"
                        />
                      </div>

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
                      >
                        <FontAwesomeIcon
                          icon={faPaperPlane}
                          className="w-3.5 h-3.5"
                        />
                        Send Request
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
