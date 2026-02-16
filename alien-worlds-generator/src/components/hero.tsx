"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
            {/* Background Gradient / Planet Effect */}
            <div className="absolute inset-0 z-0">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200%] h-[50%] bg-alien-purple/20 blur-[120px] rounded-t-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-alien-blue/10 blur-[100px] rounded-full mix-blend-screen" />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-alien-green text-sm font-medium mb-6">
                        <Sparkles className="w-4 h-4" />
                        <span>AI-Powered Space Generation</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
                        Design <span className="text-transparent bg-clip-text bg-gradient-to-r from-alien-blue via-alien-purple to-alien-green">Alien Worlds</span> <br />
                        Beyond Imagination
                    </h1>

                    <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                        Create stunning, photorealistic wallpapers of distant planets, nebula landscapes, and cosmic anomalies in seconds.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/generate"
                            className="px-8 py-4 rounded-lg bg-gradient-to-r from-alien-purple to-alien-blue hover:from-alien-purple/90 hover:to-alien-blue/90 text-white font-bold text-lg transition-all shadow-[0_0_20px_rgba(189,0,255,0.3)] hover:shadow-[0_0_40px_rgba(189,0,255,0.5)] flex items-center gap-2 group"
                        >
                            Start Generating
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            href="/gallery"
                            className="px-8 py-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-lg transition-all"
                        >
                            Explore Gallery
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
