"use client";

import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
    // In a real app, fetch product by params.id
    const { addItem } = useCart();
    const [selectedSize, setSelectedSize] = useState<string>("");

    const handleAddToCart = () => {
        if (!selectedSize) {
            alert("Please select a size");
            return;
        }
        addItem({
            id: "1", // Mock ID
            name: "Sole Train High-Tops",
            price: 185.00,
            image: "", // Placeholder
            size: selectedSize
        });
    };

    return (
        <div className="container mx-auto px-4 py-8 lg:py-12">
            <div className="flex flex-col lg:flex-row gap-12 mb-20">

                {/* IMAGE GALLERY (Left) */}
                <div className="w-full lg:w-3/5 space-y-4">
                    {/* Main Image */}
                    <div className="aspect-[4/5] bg-gray-100 w-full relative overflow-hidden">
                        {/* Image Component would go here */}
                        <div className="absolute inset-0 flex items-center justify-center text-gray-400">Main Product Image</div>
                    </div>
                    {/* Thumbnail Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="aspect-square bg-gray-100"></div>
                        <div className="aspect-square bg-gray-100"></div>
                    </div>
                </div>

                {/* PRODUCT INFO (Right) */}
                <div className="w-full lg:w-2/5 lg:sticky lg:top-24 h-fit">
                    <div className="mb-2">
                        <span className="text-sm text-gray-500 uppercase tracking-widest">Sneakers</span>
                    </div>
                    <h1 className="font-heading text-4xl lg:text-5xl uppercase mb-4 leading-none">Sole Train High-Tops</h1>
                    <div className="flex items-center gap-4 mb-6">
                        <span className="text-2xl font-bold">$185.00</span>
                        <span className="text-sm text-green-600 font-medium">In Stock</span>
                    </div>

                    <div className="prose prose-sm text-gray-600 mb-8">
                        <p>Step into your power with the limited edition Sole Train High-Tops. Featuring premium leather construction, rapid-response cushioning, and our signature bold aesthetic.</p>
                    </div>

                    {/* Size Selector */}
                    <div className="mb-8">
                        <div className="flex justify-between mb-2">
                            <h3 className="font-bold text-sm uppercase">Select Size</h3>
                            <button className="text-xs underline text-gray-500">Size Guide</button>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                            {['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'].map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`border py-3 text-sm font-medium transition-all ${selectedSize === size ? 'border-black bg-black text-white' : 'border-gray-200 hover:border-black'}`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-3">
                        <button
                            onClick={handleAddToCart}
                            className="w-full bg-accent text-white font-bold uppercase py-4 hover:bg-red-700 transition-colors tracking-widest"
                        >
                            Add to Cart
                        </button>
                        <button className="w-full border border-black text-black font-bold uppercase py-4 hover:bg-gray-100 transition-colors tracking-widest">
                            Add to Wishlist
                        </button>
                    </div>

                    {/* Meta */}
                    <div className="mt-8 pt-8 border-t border-gray-100 text-xs text-gray-500 space-y-2">
                        <p>SKU: ST-2026-HT</p>
                        <p>Shipping: Free standard shipping on orders over $200</p>
                    </div>
                </div>
            </div>

            {/* RELATED PRODUCTS */}
            <section>
                <h2 className="font-heading text-3xl uppercase mb-8">You Might Also Like</h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map((item) => (
                        <div key={item} className="group">
                            <div className="aspect-square bg-gray-100 mb-4"></div>
                            <h3 className="font-bold uppercase text-sm">Related Item {item}</h3>
                            <span className="text-gray-500 text-sm">$95.00</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
