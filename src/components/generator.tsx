"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Wand2, Download } from "lucide-react";
import clsx from "clsx";

const BIOMES = ["Bioluminescent Forest", "Crystal Desert", "Floating Islands", "Ice Spikes", "Volcanic Wastes", "Fungal Plains"];
const ATMOSPHERES = ["Toxic Green", "Nebula Purple", "Golden Haze", "Clear Blue", "Stormy Red", "Void Black"];
const TIMES = ["Binary Sunset", "Midnight", "Noon", "Eclipse"];

export function Generator() {
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsGenerating(true);
        setGeneratedImage(null);

        // Mock API call
        setTimeout(() => {
            setIsGenerating(false);
            // Pick a random image from our assets to simulate generation
            const images = [
                "/worlds/kepler_186f.png",
                "/worlds/proxima_b.png",
                "/worlds/gliese_667cc.png",
                "/worlds/hd_40307g.png"
            ];
            setGeneratedImage(images[Math.floor(Math.random() * images.length)]);
        }, 3000);
    };

    return (
        <section id="generate" className="py-20 px-4 relative">
            <div className="max-w-4xl mx-auto">
                <div className="bg-cosmic-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold mb-2">Initialize World Engine</h2>
                        <p className="text-gray-400">Configure parameters to synthesize a new planet.</p>
                    </div>

                    <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Biome Type</label>
                            <select className="w-full bg-cosmic-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-alien-purple">
                                {BIOMES.map(b => <option key={b} value={b}>{b}</option>)}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Atmosphere</label>
                            <select className="w-full bg-cosmic-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-alien-blue">
                                {ATMOSPHERES.map(a => <option key={a} value={a}>{a}</option>)}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Time of Day</label>
                            <select className="w-full bg-cosmic-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-alien-green">
                                {TIMES.map(t => <option key={t} value={t}>{t}</option>)}
                            </select>
                        </div>
                    </form>

                    <button
                        onClick={handleGenerate}
                        disabled={isGenerating}
                        className="w-full py-4 rounded-xl bg-gradient-to-r from-alien-blue via-alien-purple to-alien-green bg-[length:200%_auto] hover:bg-[100%_0] transition-[background-position] duration-500 font-bold text-lg text-white shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isGenerating ? (
                            <>
                                <Loader2 className="animate-spin" /> Synthesizing World...
                            </>
                        ) : (
                            <>
                                <Wand2 /> Generate Wallpaper
                            </>
                        )}
                    </button>
                </div>

                {/* Output Display */}
                {generatedImage && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mt-8 rounded-2xl overflow-hidden border border-white/20 shadow-[0_0_50px_rgba(0,240,255,0.2)]"
                    >
                        <div className="relative w-full aspect-video">
                            <img
                                src={generatedImage}
                                alt="Generated Alien World"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 bg-black/40">
                                <span className="bg-black/50 px-4 py-2 rounded text-sm text-white backdrop-blur-sm mb-4">
                                    Generated Result
                                </span>
                                <a
                                    href={generatedImage}
                                    download="my-alien-world.png"
                                    className="px-6 py-2 rounded-full bg-alien-blue text-black font-bold hover:bg-white transition-colors flex items-center gap-2"
                                >
                                    <Download className="w-4 h-4" /> Download Wallpaper
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </section>
    );
}
