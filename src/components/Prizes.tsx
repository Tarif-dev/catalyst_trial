"use client";

import { motion } from "framer-motion";

export function Prizes() {
  return (
    <section
      className="py-32 px-6 md:px-12 bg-black w-full relative isolation-isolate overflow-hidden"
      id="prizes"
    >
      <div className="absolute inset-0 z-0">
        <div className="w-[800px] h-[800px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-900/20 blur-[150px] opacity-60 rounded-full" />
        <div
          className="absolute inset-0 mix-blend-overlay opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, transparent 20%, #000 120%)",
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="text-red-500 font-mono tracking-[0.3em] font-black uppercase mb-4 text-sm drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]">
            Total Bounty
          </p>

          <h2 className="text-6xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-red-600 tracking-tighter filter drop-shadow-2xl">
            $50,000
            <span className="text-4xl lg:text-6xl text-red-700 align-top">
              +
            </span>
          </h2>

          <p className="text-gray-400 mt-8 max-w-xl mx-auto text-lg leading-relaxed">
            Unleash your mind. Master AI. Command the upside down. Walk away
            with massive rewards and glory.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="p-[1px] rounded-3xl bg-gradient-to-b from-neutral-800 to-transparent"
          >
            <div className="bg-black rounded-3xl p-10 h-full flex flex-col items-center justify-center border border-neutral-900 text-center relative overflow-hidden group">
              <h3 className="text-2xl font-bold text-gray-300 font-mono mb-2">
                Second Place
              </h3>
              <p className="text-4xl font-black text-white">$10.0k</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="p-[1px] rounded-[2rem] bg-gradient-to-b from-red-600 to-red-950 md:-mt-8 relative z-20 shadow-[0_0_50px_rgba(220,38,38,0.2)]"
          >
            <div className="bg-gradient-to-b from-neutral-950 to-black rounded-[2rem] p-12 h-full flex flex-col items-center justify-center text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-full h-full bg-red-600/10 blur-3xl opacity-50"></div>
              <h3 className="text-3xl font-black text-red-500 font-mono mb-2 tracking-widest uppercase shadow-red-500/50 drop-shadow-md">
                Grand Champion
              </h3>
              <p className="text-6xl font-black text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                $25.0k
              </p>
              <p className="text-neutral-500 font-mono mt-4 text-sm font-bold uppercase tracking-[0.2em]">
                The Chosen One
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="p-[1px] rounded-3xl bg-gradient-to-b from-neutral-800 to-transparent"
          >
            <div className="bg-black rounded-3xl p-10 h-full flex flex-col items-center justify-center border border-neutral-900 text-center relative overflow-hidden group">
              <h3 className="text-2xl font-bold text-gray-300 font-mono mb-2">
                Third Place
              </h3>
              <p className="text-4xl font-black text-white">$5.0k</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-16 w-full border border-red-950/50 bg-black/50 p-8 rounded-2xl flex flex-col sm:flex-row items-center justify-between backdrop-blur-sm"
        >
          <div>
            <h4 className="text-xl font-bold text-white tracking-wide">
              Plus $10,000+ Distributed Across Tracks
            </h4>
            <p className="text-neutral-400 mt-2 font-light">
              API Credits, Cloud Resources, Swag, and More.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
