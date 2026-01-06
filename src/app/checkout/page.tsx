"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export default function Checkout() {
    const { items, cartTotal } = useCart();

    return (
        <div className="min-h-screen bg-gray-50 pt-12 pb-24">
            <div className="container mx-auto px-4">
                <FadeIn>
                    <h1 className="font-heading text-5xl md:text-7xl uppercase mb-12 text-center">Checkout</h1>
                </FadeIn>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">

                    {/* LEFT COLUMN: ORDER SUMMARY */}
                    <div className="lg:col-span-5 order-2 lg:order-1">
                        <FadeIn delay={0.2} className="bg-white p-8 border border-black sticky top-32">
                            <h2 className="font-heading text-2xl uppercase mb-6 border-b border-gray-100 pb-4">Your Order</h2>

                            <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                {items.length === 0 ? (
                                    <p className="text-gray-500 italic">Your cart is empty.</p>
                                ) : (
                                    items.map((item) => (
                                        <div key={`${item.id}-${item.size}`} className="flex gap-4">
                                            <div className="relative w-20 h-24 flex-shrink-0 bg-gray-100">
                                                <Image src={item.image} alt={item.name} fill className="object-cover" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-heading text-lg uppercase">{item.name}</h3>
                                                <p className="text-xs text-gray-500 mb-1">Size: {item.size} | Qty: {item.quantity}</p>
                                                <p className="font-bold text-sm bg-black text-white px-2 py-0.5 inline-block">${item.price.toFixed(2)}</p>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            <div className="border-t border-black pt-6 space-y-2">
                                <div className="flex justify-between text-sm text-gray-500">
                                    <span>Subtotal</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-500">
                                    <span>Shipping</span>
                                    <span>Calculated at next step</span>
                                </div>
                                <div className="flex justify-between text-xl font-heading uppercase mt-4 pt-4 border-t border-dashed border-gray-300">
                                    <span>Total</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                    {/* RIGHT COLUMN: INFORMATION FORM */}
                    <div className="lg:col-span-7 order-1 lg:order-2">
                        <FadeIn delay={0.4}>
                            <form className="space-y-8">
                                {/* 1. Contact */}
                                <section>
                                    <h3 className="font-heading text-xl uppercase mb-4 bg-black text-white px-4 py-2 inline-block">01. Contact</h3>
                                    <input type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-gray-300 py-3 text-lg focus:outline-none focus:border-black transition-colors" />
                                </section>

                                {/* 2. Shipping */}
                                <section>
                                    <h3 className="font-heading text-xl uppercase mb-4 bg-black text-white px-4 py-2 inline-block mt-8">02. Shipping</h3>
                                    <div className="grid grid-cols-2 gap-6">
                                        <input type="text" placeholder="First Name" className="col-span-1 bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors" />
                                        <input type="text" placeholder="Last Name" className="col-span-1 bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors" />
                                        <input type="text" placeholder="Address" className="col-span-2 bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors" />
                                        <input type="text" placeholder="City" className="col-span-1 bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors" />
                                        <input type="text" placeholder="Postal Code" className="col-span-1 bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors" />
                                    </div>
                                </section>

                                {/* 3. Payment (Placeholder) */}
                                <section>
                                    <h3 className="font-heading text-xl uppercase mb-4 bg-black text-white px-4 py-2 inline-block mt-8">03. Payment</h3>
                                    <div className="p-6 border border-gray-200 bg-white text-center text-gray-400">
                                        <p className="text-sm">Secure Payment Gateway Integration</p>
                                        <p className="text-xs mt-2 uppercase tracking-widest">[Stripe / PayPal Placeholder]</p>
                                    </div>
                                </section>

                                <button type="button" className="w-full bg-accent text-white py-5 text-xl font-heading uppercase tracking-widest hover:bg-gray-900 transition-all mt-8">
                                    Pay Now • ${cartTotal.toFixed(2)}
                                </button>
                            </form>
                        </FadeIn>
                    </div>

                </div>
            </div>
        </div>
    );
}
