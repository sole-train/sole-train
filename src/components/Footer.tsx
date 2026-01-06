import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-black text-white pt-16 pb-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="font-heading text-2xl font-bold mb-4">SOLE TRAIN</h3>
                        <p className="text-gray-400 text-sm mb-6 max-w-xs">
                            Streetwear and premium sneakers for the modern aesthetic. Step into your power.
                        </p>
                        <div className="flex gap-4">
                            {/* Social placeholders */}
                            <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">IG</div>
                            <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">TK</div>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Shop</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="#" className="hover:text-white transition">New Arrivals</Link></li>
                            <li><Link href="#" className="hover:text-white transition">Best Sellers</Link></li>
                            <li><Link href="#" className="hover:text-white transition">Sneakers</Link></li>
                            <li><Link href="#" className="hover:text-white transition">Accessories</Link></li>
                        </ul>
                    </div>

                    {/* Help */}
                    <div>
                        <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Help</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="#" className="hover:text-white transition">Shipping & Returns</Link></li>
                            <li><Link href="#" className="hover:text-white transition">FAQ</Link></li>
                            <li><Link href="#" className="hover:text-white transition">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Stay in the loop</h4>
                        <p className="text-gray-400 text-sm mb-4">Subscribe for exclusive drops and offers.</p>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-gray-900 border border-gray-800 text-white px-4 py-2 text-sm flex-1 focus:outline-none focus:border-accent"
                            />
                            <button className="bg-white text-black px-4 py-2 text-sm font-bold uppercase hover:bg-gray-200 transition">
                                Join
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-gray-900 pt-8 text-center text-xs text-gray-600">
                    <p>&copy; {new Date().getFullYear()} Sole Train. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
