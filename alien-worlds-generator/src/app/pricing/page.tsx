"use client";

import { Check, Rocket, Sparkles, Zap } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
    {
        name: "Explorer",
        price: "Free",
        description: "Perfect for personal use and testing.",
        features: [
            "5 Standard Gen/day",
            "1080p Resolution",
            "Personal Use Only",
            "Community Gallery Access"
        ],
        buttonText: "Start Exploring",
        highlight: false,
        icon: Rocket
    },
    {
        name: "Voyager",
        price: "$9.99/mo",
        description: "For creators and sci-fi enthusiasts.",
        features: [
            "Unlimited Generations",
            "4K Ultra-HD Downloads",
            "Commercial License",
            "Priority Processing",
            "Private Gallery"
        ],
        buttonText: "Join the Voyage",
        highlight: true,
        icon: Sparkles
    },
    {
        name: "Architect",
        price: "$29.99/mo",
        description: "Ultimate power for studio professionals.",
        features: [
            "8K Resolution Support",
            "Video/Animation Export",
            "API Access",
            "Custom Fine-tuning",
            "24/7 Support"
        ],
        buttonText: "Become Architect",
        highlight: false,
        icon: Zap
    }
];

export default function PricingPage() {
    return (
        <div className="min-h-screen pt-24 pb-20 px-4">
            <div className="max-w-7xl mx-auto text-center mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Choose Your <span className="text-alien-green">Flight Plan</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Unlock higher resolutions, commercial rights, and faster generation speeds with our premium tiers.
                    </p>
                </motion.div>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {plans.map((plan, idx) => (
                    <motion.div
                        key={plan.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className={`relative rounded-2xl p-8 border ${plan.highlight
                                ? 'bg-white/10 border-alien-purple shadow-[0_0_30px_rgba(189,0,255,0.2)]'
                                : 'bg-cosmic-900/50 border-white/10'
                            } backdrop-blur-sm flex flex-col`}
                    >
                        {plan.highlight && (
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-alien-purple to-alien-blue px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                Most Popular
                            </div>
                        )}

                        <div className="mb-8">
                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${plan.highlight ? 'bg-alien-purple/20 text-alien-purple' : 'bg-white/5 text-gray-400'
                                }`}>
                                <plan.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                            <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-bold">{plan.price}</span>
                            </div>
                        </div>

                        <ul className="space-y-4 mb-8 flex-grow">
                            {plan.features.map((feature) => (
                                <li key={feature} className="flex items-start gap-3 text-sm text-gray-300">
                                    <Check className={`w-5 h-5 flex-shrink-0 ${plan.highlight ? 'text-alien-green' : 'text-gray-500'}`} />
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.highlight
                                ? 'bg-gradient-to-r from-alien-purple to-alien-blue hover:shadow-lg hover:brightness-110 text-white'
                                : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                            }`}>
                            {plan.buttonText}
                        </button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
