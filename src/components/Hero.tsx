"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
              Brian
              <br />
              Kipkorir
            </h1>
            <p className="text-white/60 max-w-xl text-lg">
              Web Developer, Graphic Designer, Virtual Assistant & Computer Science
              Expert.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="/contact"
                className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
              >
                Hire Me
              </a>
              <a
                href="/projects"
                className="border border-white/20 px-6 py-3 rounded-full hover:bg-white/5 transition-colors"
              >
                View Projects
              </a>
            </div>
          </motion.div>

          <div className="relative">
            <div className="absolute -inset-4 bg-white/5 rounded-3xl blur-2xl" />
            <div className="relative glass rounded-3xl p-8 border border-white/10">
              <p className="text-white/80 text-sm">Quick Snapshot</p>
              <div className="mt-6 space-y-4 text-white/70">
                <div className="flex justify-between">
                  <span>Frontend</span>
                  <span className="text-white">React / Next.js</span>
                </div>
                <div className="flex justify-between">
                  <span>Backend</span>
                  <span className="text-white">Node / Express</span>
                </div>
                <div className="flex justify-between">
                  <span>Database</span>
                  <span className="text-white">MySQL</span>
                </div>
              </div>
              <div className="mt-8 text-xs text-white/50">
                Built with a clean, Apple-style minimal UI + smooth motion.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

