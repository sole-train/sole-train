"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';

export default function Header() {
    const { openCart, cartCount } = useCart();

    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md transition-all duration-300">
            <div className="container mx-auto px-4 py-2 flex flex-col items-center justify-center gap-1">

                {/* Mobile Menu Button (Absolute Left) */}
                <button className="lg:hidden absolute left-4 top-6 p-2 text-gray-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
                </button>

                {/* Cart Icon (Absolute Right) */}
                <div className="absolute right-4 top-6 flex items-center gap-4">
                    <button onClick={openCart} className="p-2 hover:opacity-70 relative">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-[10px] font-bold text-white flex items-center justify-center">{cartCount}</span>
                        )}
                    </button>
                </div>

                {/* Logo (Centered) */}
                <div className="flex shrink-0 items-center justify-center w-full">
                    <Link href="/" className="flex items-center gap-2">
                        <Image
                            src="/assets/header_logo_wide.png"
                            alt="Sole Train"
                            width={500}
                            height={200}
                            className="object-contain h-10 w-auto mix-blend-multiply"
                            priority
                        />
                    </Link>
                </div>

                {/* Desktop Navigation (Centered Below - Ultra Linear) */}
                <nav className="hidden lg:flex gap-8 w-full justify-center items-center">
                    <Link href="/new-arrivals" className="text-xs font-bold tracking-widest hover:text-accent transition-colors uppercase">
                        New Arrivals
                    </Link>
                    <Link href="/category/sneakers" className="text-xs font-bold tracking-widest hover:text-accent transition-colors uppercase">
                        Sneakers
                    </Link>
                    <Link href="/category/hoodies" className="text-xs font-bold tracking-widest hover:text-accent transition-colors uppercase">
                        Hoodies
                    </Link>
                    <Link href="/category/sweatshirts" className="text-xs font-bold tracking-widest hover:text-accent transition-colors uppercase">
                        Sweatshirts
                    </Link>
                    <Link href="/shop" className="text-xs font-bold tracking-widest text-gray-400 hover:text-black transition-colors uppercase">
                        Shop All
                    </Link>
                </nav>
            </div>
        </header>
    );
}
