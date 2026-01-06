export default function Marquee() {
    return (
        <div className="bg-accent text-white py-3 overflow-hidden border-y border-white/10">
            <div className="relative flex overflow-x-hidden group">
                <div className="animate-marquee whitespace-nowrap flex items-center">
                    <span className="mx-8 text-sm font-bold tracking-[0.2em] uppercase">Free Worldwide Shipping over $150</span>
                    <span className="mx-8 text-xs text-gray-500">•</span>
                    <span className="mx-8 text-sm font-bold tracking-[0.2em] uppercase">New Collection Dropped</span>
                    <span className="mx-8 text-xs text-gray-500">•</span>
                    <span className="mx-8 text-sm font-bold tracking-[0.2em] uppercase">Designed in Tokyo</span>
                    <span className="mx-8 text-xs text-gray-500">•</span>
                    <span className="mx-8 text-sm font-bold tracking-[0.2em] uppercase">Sole Train Exclusive</span>
                    <span className="mx-8 text-xs text-gray-500">•</span>
                </div>

                <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center">
                    <span className="mx-8 text-sm font-bold tracking-[0.2em] uppercase">Free Worldwide Shipping over $150</span>
                    <span className="mx-8 text-xs text-gray-500">•</span>
                    <span className="mx-8 text-sm font-bold tracking-[0.2em] uppercase">New Collection Dropped</span>
                    <span className="mx-8 text-xs text-gray-500">•</span>
                    <span className="mx-8 text-sm font-bold tracking-[0.2em] uppercase">Designed in Tokyo</span>
                    <span className="mx-8 text-xs text-gray-500">•</span>
                    <span className="mx-8 text-sm font-bold tracking-[0.2em] uppercase">Sole Train Exclusive</span>
                    <span className="mx-8 text-xs text-gray-500">•</span>
                </div>
            </div>
        </div>
    );
}
