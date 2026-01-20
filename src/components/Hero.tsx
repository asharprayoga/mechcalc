"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left: Text Content */}
                    <div className="space-y-8">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20">
                            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                            <span className="text-sm font-medium text-primary-400">
                                Pusat Kalkulator Teknik
                            </span>
                        </div>

                        {/* Headline */}
                        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                            Hitung sistem mekanik{" "}
                            <span className="text-gradient">dengan cepat</span>
                        </h1>

                        {/* Subheadline */}
                        <p className="text-lg sm:text-xl text-white/60 max-w-xl leading-relaxed">
                            Kalkulator teknik terpusat untuk tangki, pompa, kompresor, bejana tekan,
                            HVAC, dan konveyor—dirancang untuk alur kerja konsisten dan sesuai standar industri.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap gap-4 pt-4">
                            <Link href="#tools" className="btn-primary">
                                <span className="flex items-center gap-2">
                                    Buka Kalkulator
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                </span>
                            </Link>
                            <Link href="/docs" className="btn-secondary">
                                Lihat Dokumentasi
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="flex flex-wrap gap-8 pt-8 border-t border-white/10">
                            <div>
                                <div className="text-3xl font-bold text-gradient">6+</div>
                                <div className="text-sm text-white/50">Modul Kalkulator</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-gradient">API</div>
                                <div className="text-sm text-white/50">Sesuai Standar</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-gradient">SI/US</div>
                                <div className="text-sm text-white/50">Konversi Satuan</div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Solar System Orbit Diagram */}
                    <div className="relative lg:h-[700px] flex items-center justify-center">
                        <SolarSystemDiagram />
                    </div>
                </div>
            </div>
        </section>
    );
}

// Orbit Planet Component with click-to-show label - now using 3D images with colored circle
function OrbitPlanet({
    name,
    orbitSize,
    duration,
    iconSrc,
    bgColor,
    glowColor,
    startAngle = 0,
    reverse = false
}: {
    name: string;
    orbitSize: number;
    duration: number;
    iconSrc: string;
    bgColor: string;
    glowColor: string;
    startAngle?: number;
    reverse?: boolean;
}) {
    const [showLabel, setShowLabel] = useState(false);
    const radius = orbitSize / 2;

    // Calculate initial position based on startAngle
    const angleRad = (startAngle * Math.PI) / 180;
    const initialX = Math.cos(angleRad) * radius;
    const initialY = Math.sin(angleRad) * radius;

    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        setShowLabel(!showLabel);
    };

    return (
        <>
            {/* Orbit Ring */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary-500/20 pointer-events-none"
                style={{ width: orbitSize, height: orbitSize }}
            />

            {/* Orbiting Planet Container */}
            <div
                className="absolute top-1/2 left-1/2 pointer-events-none"
                style={{
                    animation: `${reverse ? 'orbit-reverse' : 'orbit'} ${duration}s linear infinite`,
                    transformOrigin: '0 0',
                }}
            >
                {/* Planet positioned at angle */}
                <div
                    className="absolute pointer-events-auto"
                    style={{
                        transform: `translate(${initialX - 24}px, ${initialY - 24}px)`,
                    }}
                >
                    <button
                        type="button"
                        className="relative cursor-pointer transition-transform hover:scale-110 focus:outline-none z-30"
                        style={{
                            animation: `${reverse ? 'counter-rotate-reverse' : 'counter-rotate'} ${duration}s linear infinite`,
                        }}
                        onClick={handleClick}
                    >
                        {/* Planet with colored circle background and 3D image */}
                        <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br ${bgColor} p-1`}
                            style={{ boxShadow: `0 0 20px ${glowColor}` }}
                        >
                            <Image
                                src={iconSrc}
                                alt={name}
                                width={36}
                                height={36}
                                className="object-contain"
                            />
                        </div>

                        {/* Label - shown on click */}
                        <div
                            className={`absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-dark-800/95 border border-white/10 text-xs text-white whitespace-nowrap transition-all duration-300 z-40 ${showLabel ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'}`}
                        >
                            {name}
                        </div>
                    </button>
                </div>
            </div>
        </>
    );
}

function SolarSystemDiagram() {
    // Tool configurations with WIDER spacing (100px apart)
    const tools = [
        {
            name: "TankCalc",
            orbitSize: 120,      // innermost orbit
            duration: 20,
            startAngle: 0,       // right (3 o'clock)
            iconSrc: "/icons/tankcalc.png",
            bgColor: "from-emerald-400 to-emerald-600",
            glowColor: "rgba(16, 185, 129, 0.5)",
            reverse: false
        },
        {
            name: "PumpCalc",
            orbitSize: 220,      // +100px
            duration: 28,
            startAngle: 180,     // left (9 o'clock)
            iconSrc: "/icons/pumpcalc.png",
            bgColor: "from-blue-400 to-blue-600",
            glowColor: "rgba(59, 130, 246, 0.5)",
            reverse: true
        },
        {
            name: "CompCalc",
            orbitSize: 320,      // +100px
            duration: 35,
            startAngle: 270,     // bottom (6 o'clock)
            iconSrc: "/icons/compcalc.png",
            bgColor: "from-cyan-400 to-cyan-600",
            glowColor: "rgba(6, 182, 212, 0.5)",
            reverse: false
        },
        {
            name: "VesselCalc",
            orbitSize: 420,      // +100px
            duration: 42,
            startAngle: 90,      // top (12 o'clock)
            iconSrc: "/icons/vesselcalc.png",
            bgColor: "from-purple-400 to-purple-600",
            glowColor: "rgba(168, 85, 247, 0.5)",
            reverse: true
        },
        {
            name: "HVACCalc",
            orbitSize: 520,      // +100px
            duration: 50,
            startAngle: 315,     // bottom-right
            iconSrc: "/icons/hvaccalc.png",
            bgColor: "from-orange-400 to-orange-600",
            glowColor: "rgba(249, 115, 22, 0.5)",
            reverse: false
        },
        {
            name: "ConveyorCalc",
            orbitSize: 620,      // +100px - outermost orbit
            duration: 58,
            startAngle: 135,     // top-left
            iconSrc: "/icons/conveyorcalc.png",
            bgColor: "from-pink-400 to-pink-600",
            glowColor: "rgba(236, 72, 153, 0.5)",
            reverse: true
        }
    ];

    return (
        <div className="relative w-full max-w-[650px] mx-auto aspect-square">
            {/* Central Glow Effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gradient-to-br from-primary-500/40 to-primary-700/10 blur-3xl animate-pulse-glow" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gradient-to-br from-primary-400/30 to-primary-600/20 blur-xl" />

            {/* Central Core - MechCalc Logo */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 shadow-[0_0_30px_rgba(0,255,200,0.5)] z-20 flex items-center justify-center">
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
                </svg>
            </div>

            {/* 6 Individual Orbits - one for each tool, well spaced */}
            {tools.map((tool) => (
                <OrbitPlanet
                    key={tool.name}
                    name={tool.name}
                    orbitSize={tool.orbitSize}
                    duration={tool.duration}
                    startAngle={tool.startAngle}
                    iconSrc={tool.iconSrc}
                    bgColor={tool.bgColor}
                    glowColor={tool.glowColor}
                    reverse={tool.reverse}
                />
            ))}

            {/* Floating Particles */}
            <div className="absolute top-[15%] left-[20%] w-1.5 h-1.5 rounded-full bg-primary-400/50 animate-float pointer-events-none" style={{ animationDelay: '0s' }} />
            <div className="absolute top-[75%] right-[25%] w-1 h-1 rounded-full bg-purple-400/40 animate-float pointer-events-none" style={{ animationDelay: '1s' }} />
            <div className="absolute top-[40%] right-[10%] w-1 h-1 rounded-full bg-orange-400/30 animate-float pointer-events-none" style={{ animationDelay: '2s' }} />
        </div>
    );
}
