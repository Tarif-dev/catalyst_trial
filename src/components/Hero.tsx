"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black isolation-isolate">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <iframe
          className="w-[150vw] h-[150vh] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-105 pointer-events-none"
          src="https://player.mux.com/LqCoyL4ueeeLRj1H01IaJRXonQ4D7EkwcJCS3waZegS8?autoplay=true&loop=true&muted=true&controls=false&background=true"
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      </div>
    </section>
  );
}
