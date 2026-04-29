"use client";

import { motion } from "framer-motion";
import { HeartPulse, Leaf, BookOpen, Coins, Zap } from "lucide-react";

export function Tracks() {
  const tracks = [
    {
      id: 1,
      title: "AI for Healthcare",
      description:
        "Heal the future. Curing diseases, predicting outcomes, and optimizing operations.",
      icon: <HeartPulse className="w-8 h-8 text-red-500 mb-4" />,
    },
    {
      id: 2,
      title: "AI for Sustainability",
      description:
        "Save our world. Climate change prediction, optimization of energy grids, recycling solutions.",
      icon: <Leaf className="w-8 h-8 text-red-500 mb-4" />,
    },
    {
      id: 3,
      title: "AI for Education",
      description:
        "Empower minds. Adaptive learning, tutoring systems, inclusive education models.",
      icon: <BookOpen className="w-8 h-8 text-red-500 mb-4" />,
    },
    {
      id: 4,
      title: "AI for Fintech",
      description:
        "Secure the economy. Fraud detection, algorithmic trading, financial inclusion tools.",
      icon: <Coins className="w-8 h-8 text-red-500 mb-4" />,
    },
    {
      id: 5,
      title: "Open Innovation",
      description:
        "Limitless imagination. Build whatever blows our minds using state-of-the-art AI.",
      icon: <Zap className="w-8 h-8 text-red-500 mb-4" />,
    },
  ];

  return (
    <section
      className="py-24 px-6 md:px-12 bg-zinc-950/80 w-full relative z-10 overflow-hidden"
      id="tracks"
    >
      <div className="absolute inset-0 bg-red-900/5 mix-blend-overlay pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-red-400 to-red-800 tracking-wider">
            THE FIVE REALMS <br /> OF INNOVATION
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto font-mono text-sm tracking-widest uppercase">
            Choose your track. Fight the Demogorgon of complex problems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {tracks.map((track, i) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              className="bg-black border border-red-950 rounded-2xl p-8 hover:border-red-600/50 hover:bg-neutral-900/50 transition-all group flex flex-col items-start justify-start cursor-pointer hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(220,38,38,0.15)] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-800/10 blur-3xl rounded-full group-hover:bg-red-600/20 transition-all opacity-0 group-hover:opacity-100"></div>
              {track.icon}
              <h3 className="text-2xl font-bold text-white mb-2 tracking-wide font-mono group-hover:text-red-400 transition-colors">
                {track.title}
              </h3>
              <p className="text-gray-400 font-light leading-relaxed">
                {track.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
