import { Gallery } from "@/components/gallery";

export default function GalleryPage() {
    return (
        <div className="min-h-screen pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 text-center mb-10">
                <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-alien-purple to-alien-blue">
                    Galactic Archives
                </h1>
                <p className="text-gray-400">
                    Explore worlds discovered by other travelers.
                </p>
            </div>
            <Gallery />
        </div>
    );
}
