"use client";

import { useCart } from "@/context/CartContext";
// import { X, Minus, Plus, Trash2 } from "lucide-react"; // Removed as package install failed
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

// Lucide icons might not work if package wasn't installed successfully earlier.
// If it fails, I'll replace with SVG. 
// For now assuming I can use basic SVGs if imports fail, but let's try to include SVG locally to be safe.

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
);

export default function CartSidebar() {
    const { isOpen, closeCart, items, removeItem, cartTotal } = useCart();
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    if (!mounted) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={closeCart}
            />

            {/* Sidebar */}
            <div className={`fixed top-0 right-0 z-[70] h-full w-full max-w-md bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col h-full">

                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-gray-100">
                        <h2 className="font-heading text-2xl uppercase">Your Cart ({items.length})</h2>
                        <button onClick={closeCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <CloseIcon />
                        </button>
                    </div>

                    {/* Items */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {items.length === 0 ? (
                            <div className="text-center py-12 text-gray-500">
                                <p>Your cart is empty.</p>
                                <button onClick={closeCart} className="mt-4 underline hover:text-black">Continue Shopping</button>
                            </div>
                        ) : (
                            items.map((item) => (
                                <div key={`${item.id}-${item.size}`} className="flex gap-4">
                                    <div className="h-24 w-24 bg-gray-100 shrink-0 relative overflow-hidden">
                                        {/* Placeholder or Image */}
                                        <div className="absolute inset-0 flex items-center justify-center text-[10px] text-gray-400">IMG</div>
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div>
                                            <h3 className="font-bold uppercase text-sm">{item.name}</h3>
                                            <p className="text-xs text-gray-500">Size: {item.size}</p>
                                            <p className="text-sm font-medium mt-1">${item.price.toFixed(2)}</p>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs text-gray-500">Qty: {item.quantity}</span>
                                            <button
                                                onClick={() => removeItem(item.id, item.size)}
                                                className="text-gray-400 hover:text-red-600 transition-colors"
                                            >
                                                <TrashIcon />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Footer */}
                    {items.length > 0 && (
                        <div className="p-6 border-t border-gray-100 bg-gray-50">
                            <div className="flex items-center justify-between mb-4">
                                <span className="font-bold uppercase">Subtotal</span>
                                <span className="font-bold text-lg">${cartTotal.toFixed(2)}</span>
                            </div>
                            <p className="text-xs text-gray-500 mb-4 text-center">Shipping & taxes calculated at checkout.</p>
                            <button className="w-full bg-black text-white font-bold uppercase py-4 hover:bg-gray-800 transition-colors">
                                Checkout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
