import { Hero } from "@/components/Hero";
import { Tracks } from "@/components/Tracks";
import { Prizes } from "@/components/Prizes";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full relative">
      <Navbar />
      <Hero />
      <Tracks />
      <Prizes />

      {/* Footer */}
      <footer className="w-full bg-black py-12 border-t border-red-900/30">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-500 font-mono text-sm tracking-widest uppercase">
            © 2026 THE UPSIDE DOWN AI INITIATIVE.
          </p>
        </div>
      </footer>
    </main>
  );
}
