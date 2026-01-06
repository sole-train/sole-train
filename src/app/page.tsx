import Image from "next/image";
import Link from "next/link";
import Marquee from "@/components/Marquee";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  return (
    <div className="pb-20">

      {/* 1. EDITORIAL GRID HERO (Asymmetrical) */}
      <section className="min-h-screen grid grid-cols-1 lg:grid-cols-12">
        {/* ... existing hero code ... */}
        {/* BIG HERO IMAGE (Left - 7 cols) */}
        <div className="relative h-[80vh] lg:h-screen lg:col-span-7 bg-gray-200">
          <Image
            src="/assets/hero_fashion_bw.png"
            alt="Urban Editorial Model"
            fill
            className="object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-[2s]"
            priority
          />
          <div className="absolute inset-0 bg-black/10"></div>

          <div className="absolute bottom-12 left-8 md:left-12 z-10">
            <h2 className="font-script text-white text-5xl md:text-7xl mb-2 drop-shadow-lg transform -rotate-2">New Collection</h2>
            <h1 className="font-heading text-white text-7xl md:text-9xl uppercase leading-[0.8] drop-shadow-xl">
              URBAN<br />LEGEND
            </h1>
          </div>
        </div>

        {/* SIDEBAR GRID (Right - 5 cols) */}
        <div className="lg:col-span-5 flex flex-col h-full">
          {/* Top Block: Text + CTA */}
          <div className="flex-1 bg-black text-white p-12 flex flex-col justify-center items-start">
            <span className="font-heading text-xl tracking-widest mb-4 text-gray-400">EST. 2021</span>
            <p className="text-xl md:text-2xl font-light mb-8 max-w-lg leading-relaxed text-gray-300">
              To be <strong>Sole</strong> is to be alone. In a world of noise, standing alone is the ultimate act of power. We don't just sell streetwear; we armor the individual.
            </p>
            <Link href="/shop" className="inline-flex items-center gap-2 border-b-2 border-white pb-1 text-xl font-heading hover:text-gray-300 hover:border-gray-300 transition-all uppercase">
              Shop The Drop <span className="text-2xl">→</span>
            </Link>
          </div>

          {/* Bottom Block: Product Teaser */}
          <div className="flex-1 bg-white p-6 md:p-12 border-t border-gray-100 flex items-center justify-center relative overflow-hidden group">
            <div className="absolute top-4 right-4 z-10">
              <span className="bg-black text-white text-xs font-bold px-2 py-1 uppercase">Best Seller</span>
            </div>
            {/* Product Image */}
            <div className="w-56 h-56 relative z-0 group-hover:scale-110 transition-transform duration-500">
              <Image
                src="/assets/sneaker_product_white.png"
                alt="Best Seller Sneaker"
                fill
                className="object-contain drop-shadow-2xl"
              />
            </div>

            <div className="absolute bottom-8 left-8 z-10">
              <h3 className="font-heading text-4xl uppercase mb-1">Sonic low</h3>
              <p className="font-script text-2xl text-gray-500">$185.00</p>
            </div>
          </div>
        </div>
      </section>

      {/* 1.5 MARQUEE BANNER */}
      <Marquee />

      {/* 2. CATEGORY LOOKBOOK */}
      <section className="container mx-auto px-4 py-24">
        <FadeIn>
          <div className="flex items-end justify-between mb-12">
            <h2 className="font-heading text-5xl md:text-7xl uppercase">Categories</h2>
            <Link href="/shop" className="hidden md:block font-bold underline decoration-2 underline-offset-4">View All</Link>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border-t border-black">
          {['New Arrivals', 'Sneakers', 'Hoodies', 'Sweatshirts'].map((cat, idx) => (
            <FadeIn key={cat} delay={idx * 0.2} fullWidth className="h-full">
              <Link href={cat === 'New Arrivals' ? '/new-arrivals' : `/category/${cat.toLowerCase().replace(' ', '-')}`} className={`group relative h-[600px] border-b border-black md:border-b-0 ${idx !== 3 ? 'md:border-r' : ''} border-black p-8 flex flex-col justify-between hover:bg-gray-50 transition-colors`}>
                <div className="w-full text-right">
                  <span className="font-heading text-5xl text-transparent stroke-black group-hover:text-black transition-colors duration-300">0{idx + 1}</span>
                </div>

                {/* Image Placeholder */}
                <div className="absolute inset-0 z-0 opacity-40 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 bg-gray-100">
                  <Image
                    src={
                      cat === 'New Arrivals' ? "/assets/new_arrival_hero.jpg" :
                        cat === 'Sneakers' ? "/assets/category_sneakers_sole.png" :
                          cat === 'Hoodies' ? "/assets/new_arrival_hero.jpg" : // Re-using, or maybe user meant exclusively for New Arrivals? I'll keep it for Hoodies too unless they said remove. Actually for diversity let's use the other model shot for Hoodies if New Arrivals gets the Hero.
                            "/assets/user_concept_2.png"
                    }
                    alt={cat}
                    fill
                    className="object-cover grayscale contrast-125"
                  />
                  <div className="absolute inset-0 bg-black/20"></div>
                </div>

                <div>
                  <h3 className="font-heading text-4xl uppercase mb-2">{cat}</h3>
                  <span className="text-sm font-bold uppercase tracking-widest text-gray-500 group-hover:text-black">Explore</span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
        <div className="md:hidden mt-8 text-center">
          <Link href="/shop" className="font-bold underline decoration-2 underline-offset-4">View All Categories</Link>
        </div>
      </section>

      {/* 2.5. CONCEPT ARCHIVE (New Section for User Uploads) */}
      <section className="py-24 bg-gray-50 border-t border-black">
        <div className="container mx-auto px-4">
          <FadeIn>
            <h2 className="font-heading text-4xl md:text-6xl uppercase mb-12 text-center">From The Archive</h2>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[800px] md:h-[600px]">
            {/* Large Featured Item */}
            <div className="col-span-2 row-span-2 relative h-full w-full group overflow-hidden">
              <FadeIn delay={0.1} fullWidth className="h-full"><Image src="/assets/user_concept_1.png" alt="Concept 1" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" /></FadeIn>
            </div>
            {/* Smaller Grid Items */}
            <div className="relative h-full w-full group overflow-hidden">
              <FadeIn delay={0.2} fullWidth className="h-full"><Image src="/assets/user_concept_2.png" alt="Concept 2" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" /></FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STATEMENT BANNER */}
      <section className="bg-black text-white py-32 text-center px-4 overflow-hidden relative">
        <h2 className="font-script text-6xl md:text-8xl text-gray-500 opacity-30 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full">
          Step into your power
        </h2>
        <div className="relative z-10">
          <FadeIn direction="up">
            <h3 className="font-heading text-4xl md:text-6xl uppercase tracking-widest mb-8">Premium Construction</h3>
            <p className="max-w-2xl mx-auto text-gray-400 text-lg">
              Designed in Tokyo, crafted in Italy. Our pieces are built to last a lifetime, not just a season.
            </p>
          </FadeIn>
        </div>
      </section>

    </div>
  );
}
