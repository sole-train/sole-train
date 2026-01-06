import Link from 'next/link';

export default function ShopPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col lg:flex-row gap-12">
                {/* Sidebar Filters */}
                <aside className="w-full lg:w-64 shrink-0 space-y-8">
                    <div>
                        <h3 className="font-heading text-xl font-bold mb-4 uppercase">Categories</h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><Link href="#" className="hover:text-black">All Products</Link></li>
                            <li><Link href="#" className="hover:text-black">Men</Link></li>
                            <li><Link href="#" className="hover:text-black">Women</Link></li>
                            <li><Link href="#" className="hover:text-black">Sneakers</Link></li>
                            <li><Link href="#" className="hover:text-black">Accessories</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-heading text-xl font-bold mb-4 uppercase">Price</h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li className="flex items-center gap-2"><input type="checkbox" /> $0 - $50</li>
                            <li className="flex items-center gap-2"><input type="checkbox" /> $50 - $100</li>
                            <li className="flex items-center gap-2"><input type="checkbox" /> $100 - $200</li>
                            <li className="flex items-center gap-2"><input type="checkbox" /> $200+</li>
                        </ul>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-8">
                        <h1 className="font-heading text-4xl uppercase">All Products</h1>
                        <select className="border border-gray-300 p-2 text-sm bg-transparent">
                            <option>Sort by: Featured</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                            <option>Newest</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                        {/* Mock Products */}
                        {Array.from({ length: 9 }).map((_, i) => (
                            <Link key={i} href={`/product/${i + 1}`} className="group block">
                                <div className="relative aspect-[4/5] bg-gray-100 mb-4 overflow-hidden">
                                    {/* Badge */}
                                    {i < 2 && <div className="absolute top-2 left-2 bg-accent text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">Hot</div>}

                                    {/* Image Placeholder */}
                                    <div className="absolute inset-0 bg-gray-200 group-hover:bg-gray-300 transition-colors flex items-center justify-center text-gray-400">
                                        Product Image
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-base uppercase leading-tight mb-1 group-hover:text-gray-600 transition-colors">Sole Train Essential Tee</h3>
                                    <p className="text-gray-500 text-sm mb-2">Men's Apparel</p>
                                    <span className="font-bold text-lg">$45.00</span>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="mt-16 flex justify-center gap-2">
                        <button className="w-10 h-10 border border-black bg-black text-white font-bold flex items-center justify-center">1</button>
                        <button className="w-10 h-10 border border-gray-300 hover:border-black font-bold flex items-center justify-center transition-colors">2</button>
                        <button className="w-10 h-10 border border-gray-300 hover:border-black font-bold flex items-center justify-center transition-colors">3</button>
                        <button className="w-10 h-10 border border-gray-300 hover:border-black font-bold flex items-center justify-center transition-colors">→</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
