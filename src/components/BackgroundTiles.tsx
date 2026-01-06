"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const IMAGES = [
    "/assets/user_concept_1.png",
    "/assets/user_concept_2.png",
    "/assets/user_concept_3.png",
    "/assets/user_concept_4.png",
    "/assets/user_concept_5.png",
    "/assets/hero_fashion_bw.png",
    "/assets/new_arrival_hero.jpg",
    "/assets/category_sneakers_bw.png"
];

export default function BackgroundTiles() {
    // Simple random fade effect
    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden bg-white pointer-events-none">
            <div className="grid grid-cols-2 md:grid-cols-4 h-full w-full opacity-[0.03]">
                {IMAGES.map((src, idx) => (
                    <div key={idx} className="relative h-full w-full border border-gray-100/10">
                        <Image
                            src={src}
                            alt="Background Tile"
                            fill
                            className="object-cover grayscale animate-pulse"
                            style={{ animationDuration: `${3 + idx}s` }}
                        />
                    </div>
                ))}
                {IMAGES.map((src, idx) => (
                    <div key={`dup-${idx}`} className="relative h-full w-full border border-gray-100/10 hidden md:block">
                        <Image
                            src={src}
                            alt="Background Tile"
                            fill
                            className="object-cover grayscale animate-pulse"
                            style={{ animationDuration: `${5 + idx}s` }}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}
