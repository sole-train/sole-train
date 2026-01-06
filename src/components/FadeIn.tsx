"use client";

import { useEffect, useRef, useState } from "react";

export default function FadeIn({
    children,
    delay = 0,
    direction = "up",
    fullWidth = false,
    className = "",
}: {
    children: React.ReactNode;
    delay?: number;
    direction?: "up" | "down" | "left" | "right" | "none";
    fullWidth?: boolean;
    className?: string;
}) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    const getTransform = () => {
        if (!isVisible) {
            if (direction === "up") return "translateY(40px)";
            if (direction === "down") return "translateY(-40px)";
            if (direction === "left") return "translateX(40px)";
            if (direction === "right") return "translateX(-40px)";
            return "translateY(20px)";
        }
        return "translate(0)";
    };

    return (
        <div
            ref={ref}
            className={`${fullWidth ? "w-full" : "w-auto"} ${className}`}
            style={{
                opacity: isVisible ? 1 : 0,
                transform: getTransform(),
                transition: `opacity 0.8s cubic-bezier(0.21, 0.47, 0.32, 0.98) ${delay}s, transform 0.8s cubic-bezier(0.21, 0.47, 0.32, 0.98) ${delay}s`,
            }}
        >
            {children}
        </div>
    );
}
