import { Generator } from "@/components/generator";

export default function GeneratePage() {
    return (
        <div className="min-h-screen pt-20 pb-10">
            <div className="max-w-4xl mx-auto px-4 text-center mb-10">
                <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-alien-green to-alien-blue">
                    Synthesize New Worlds
                </h1>
                <p className="text-gray-400">
                    Configure the planetary parameters below to generate a unique alien landscape.
                </p>
            </div>
            <Generator />
        </div>
    );
}
