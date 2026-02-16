import { Hero } from "@/components/hero";
import { Generator } from "@/components/generator";
import { Gallery } from "@/components/gallery";

export default function Home() {
  return (
    <div className="flex flex-col gap-10">
      <Hero />
      <Generator />
      <Gallery />

      {/* Footer Placeholder in Page */}
      <footer className="py-8 text-center text-gray-500 text-sm border-t border-white/5 bg-black/20">
        <p>© 2024 Alien Worlds Generator. Built with Next.js & Cosmic Energy.</p>
      </footer>
    </div>
  );
}
