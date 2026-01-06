import Image from "next/image";
import Link from "next/link";

export default function NewArrivals() {
    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="font-heading text-5xl md:text-7xl uppercase mb-12 text-center">New Arrivals</h1>

            {/* Featured New Arrival */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
                <div className="relative h-[600px] w-full bg-gray-100">
                    <Image
                        src="/assets/new_arrival_hero.jpg"
                        alt="New Sole Hoodie"
                        fill
                        className="object-cover"
                    />
                </div>
                <div>
                    <span className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-4 block">Just Dropped</span>
                    <h2 className="font-heading text-5xl md:text-6xl mb-6">The Sole Hoodie</h2>
                    <p className="text-xl text-gray-600 mb-8 max-w-md leading-relaxed">
                        Heavyweight french terry cotton. Oversized fit. Identify with the power of standing alone. Use code NEW20 for limited time access.
                    </p>
                    <p className="font-script text-3xl mb-8">$120.00</p>
                    <button className="bg-black text-white px-12 py-4 text-xl font-heading uppercase hover:bg-gray-800 transition-colors w-full md:w-auto">
                        Add to Cart
                    </button>
                </div>
            </div>

            {/* Grid of other items (Placeholder for now) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* We can re-use existing placeholder logic or just leave it clean for now as the user focused on this specific photo */}
            </div>
        </div>
    );
}
