"use client";

import { motion } from "framer-motion";

const orbs = [
    {
        color: "rgba(122, 27, 27, 0.12)",
        size: 600,
        x: "10%",
        y: "-5%",
        animation: "animate-float-slow",
    },
    {
        color: "rgba(196, 162, 101, 0.08)",
        size: 500,
        x: "75%",
        y: "10%",
        animation: "animate-float-medium",
    },
    {
        color: "rgba(122, 27, 27, 0.06)",
        size: 700,
        x: "50%",
        y: "70%",
        animation: "animate-float-fast",
    },
    {
        color: "rgba(232, 228, 222, 0.04)",
        size: 400,
        x: "30%",
        y: "50%",
        animation: "animate-float-medium",
    },
];

export function AnimatedBackground() {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden">
            {/* Base gradient */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(122, 27, 27, 0.1), transparent), " +
                        "radial-gradient(ellipse 60% 40% at 100% 0%, rgba(196, 162, 101, 0.06), transparent), " +
                        "radial-gradient(ellipse 50% 50% at 0% 100%, rgba(122, 27, 27, 0.05), transparent)",
                }}
            />

            {/* Floating orbs */}
            {orbs.map((orb, i) => (
                <div
                    key={i}
                    className={orb.animation}
                    style={{
                        position: "absolute",
                        left: orb.x,
                        top: orb.y,
                        width: orb.size,
                        height: orb.size,
                        borderRadius: "50%",
                        background: `radial-gradient(circle, ${orb.color}, transparent 70%)`,
                        filter: "blur(60px)",
                        willChange: "transform",
                    }}
                />
            ))}

            {/* Subtle cross-hatch pattern instead of grid lines */}
            <div
                className="absolute inset-0 opacity-[0.02]"
                style={{
                    backgroundImage: `linear-gradient(45deg, rgba(232, 228, 222, 0.5) 1px, transparent 1px),
            linear-gradient(-45deg, rgba(232, 228, 222, 0.5) 1px, transparent 1px)`,
                    backgroundSize: "40px 40px",
                }}
            />

            {/* Vignette */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse at center, transparent 0%, #3B3B3B 75%)",
                }}
            />
        </div>
    );
}
