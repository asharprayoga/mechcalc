"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-16 sm:pt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-32">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-center">
                    {/* Left: Text Content */}
                    <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary-500/10 border border-primary-500/20">
                            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                            <span className="text-xs sm:text-sm font-medium text-primary-400">
                                Pusat Kalkulator Teknik
                            </span>
                        </div>

                        {/* Headline */}
                        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                            Hitung sistem mekanik{" "}
                            <span className="text-gradient">dengan cepat</span>
                        </h1>

                        {/* Subheadline */}
                        <p className="text-base sm:text-lg lg:text-xl text-white/60 max-w-xl leading-relaxed mx-auto lg:mx-0">
                            Kalkulator teknik terpusat untuk tangki, pompa, kompresor, bejana tekan,
                            HVAC, dan konveyor—dirancang untuk alur kerja konsisten dan sesuai standar industri.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 pt-2 sm:pt-4 justify-center lg:justify-start">
                            <Link href="#tools" className="btn-primary w-full sm:w-auto text-center">
                                <span className="flex items-center justify-center gap-2">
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
                            <Link href="/docs" className="btn-secondary w-full sm:w-auto text-center">
                                Lihat Dokumentasi
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="flex flex-wrap gap-6 sm:gap-8 pt-6 sm:pt-8 border-t border-white/10 justify-center lg:justify-start">
                            <div className="text-center lg:text-left">
                                <div className="text-2xl sm:text-3xl font-bold text-gradient">6+</div>
                                <div className="text-xs sm:text-sm text-white/50">Modul Kalkulator</div>
                            </div>
                            <div className="text-center lg:text-left">
                                <div className="text-2xl sm:text-3xl font-bold text-gradient">API</div>
                                <div className="text-xs sm:text-sm text-white/50">Sesuai Standar</div>
                            </div>
                            <div className="text-center lg:text-left">
                                <div className="text-2xl sm:text-3xl font-bold text-gradient">SI/US</div>
                                <div className="text-xs sm:text-sm text-white/50">Konversi Satuan</div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Solar System Orbit Diagram - Visible on all screens now */}
                    <div className="relative flex lg:h-[700px] items-center justify-center mt-12 lg:mt-0">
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
                    animationDelay: `-${(startAngle / 360) * duration}s`,
                    transformOrigin: '0 0',
                }}
            >
                {/* Planet positioned at radius distance from center */}
                <div
                    className="absolute pointer-events-auto"
                    style={{
                        transform: `translate(${radius - 24}px, -24px)`,
                    }}
                >
                    <button
                        type="button"
                        className="relative cursor-pointer transition-transform hover:scale-110 focus:outline-none z-30"
                        style={{
                            animation: `${reverse ? 'counter-rotate-reverse' : 'counter-rotate'} ${duration}s linear infinite`,
                            animationDelay: `-${(startAngle / 360) * duration}s`,
                        }}
                        onClick={handleClick}
                    >
                        {/* Planet with colored circle background and 3D image */}
                        <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br ${bgColor} p-1`}
                            style={{ boxShadow: `0 0 15px ${glowColor}` }}
                        >
                            <Image
                                src={iconSrc}
                                alt={name}
                                width={28}
                                height={28}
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
    // 3 Orbits, 3 Tools per orbit (3-3-3)
    // Orbit 1 (Inner): TankCalc, PumpCalc, CompCalc
    // Orbit 2 (Middle): VesselCalc, HVACCalc, ConveyorCalc
    // Orbit 3 (Outer): HECalc, FireCalc, PlumbingCalc

    // Spacing:
    // Mobile: 120, 250, 380 (~130 step)
    // Desktop: 180, 380, 580 (~200 step)

    const tools = [
        // Orbit 1: Inner (angles: 0, 120, 240)
        {
            name: "TankCalc",
            orbitSize: { base: 120, md: 180 },
            duration: 25,
            startAngle: 0,
            iconSrc: "/icons/tankcalc.png",
            bgColor: "from-emerald-800 to-emerald-950",
            glowColor: "rgba(16, 185, 129, 0.5)",
            reverse: false
        },
        {
            name: "PumpCalc",
            orbitSize: { base: 120, md: 180 },
            duration: 25,
            startAngle: 120,
            iconSrc: "/icons/pumpcalc.png",
            bgColor: "from-blue-800 to-blue-950",
            glowColor: "rgba(59, 130, 246, 0.5)",
            reverse: false
        },
        {
            name: "CompCalc",
            orbitSize: { base: 120, md: 180 },
            duration: 25,
            startAngle: 240,
            iconSrc: "/icons/compcalc.png",
            bgColor: "from-cyan-800 to-cyan-950",
            glowColor: "rgba(6, 182, 212, 0.5)",
            reverse: false
        },

        // Orbit 2: Middle (angles: 60, 180, 300)
        {
            name: "VesselCalc",
            orbitSize: { base: 250, md: 380 },
            duration: 35,
            startAngle: 60,
            iconSrc: "/icons/vesselcalc.png",
            bgColor: "from-purple-800 to-purple-950",
            glowColor: "rgba(168, 85, 247, 0.5)",
            reverse: true
        },
        {
            name: "HVACCalc",
            orbitSize: { base: 250, md: 380 },
            duration: 35,
            startAngle: 180,
            iconSrc: "/icons/hvaccalc.png",
            bgColor: "from-orange-800 to-orange-950",
            glowColor: "rgba(249, 115, 22, 0.5)",
            reverse: true
        },
        {
            name: "ConveyorCalc",
            orbitSize: { base: 250, md: 380 },
            duration: 35,
            startAngle: 300,
            iconSrc: "/icons/conveyorcalc.png",
            bgColor: "from-pink-800 to-pink-950",
            glowColor: "rgba(236, 72, 153, 0.5)",
            reverse: true
        },

        // Orbit 3: Outer (angles: 30, 150, 270)
        {
            name: "HECalc",
            orbitSize: { base: 380, md: 580 },
            duration: 45,
            startAngle: 30,
            iconSrc: "/icons/hecalc.png",
            bgColor: "from-slate-800 to-slate-950",
            glowColor: "rgba(100, 116, 139, 0.5)",
            reverse: false
        },
        {
            name: "FireCalc",
            orbitSize: { base: 380, md: 580 },
            duration: 45,
            startAngle: 150,
            iconSrc: "/icons/firecalc.png",
            bgColor: "from-red-800 to-red-950",
            glowColor: "rgba(239, 68, 68, 0.5)",
            reverse: false
        },
        {
            name: "PlumbingCalc",
            orbitSize: { base: 380, md: 580 },
            duration: 45,
            startAngle: 270,
            iconSrc: "/icons/plumbingcalc.png",
            bgColor: "from-sky-800 to-sky-950",
            glowColor: "rgba(14, 165, 233, 0.5)",
            reverse: false
        }
    ];

    return (
        <div className="relative w-full max-w-[360px] md:max-w-[500px] lg:max-w-[650px] mx-auto aspect-square scale-[0.85] md:scale-100">
            {/* Central Glow Effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 md:w-32 h-24 md:h-32 rounded-full bg-gradient-to-br from-primary-500/40 to-primary-700/10 blur-3xl animate-pulse-glow" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 md:w-20 h-16 md:h-20 rounded-full bg-gradient-to-br from-primary-400/30 to-primary-600/20 blur-xl" />

            {/* Central Core - MechCalc Logo */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 md:w-14 h-10 md:h-14 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 shadow-[0_0_30px_rgba(0,255,200,0.5)] z-20 flex items-center justify-center">
                <svg className="w-5 md:w-7 h-5 md:h-7" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
                </svg>
            </div>

            {/* Render Orbits */}
            {tools.map((tool) => (
                <div key={tool.name}>
                    {/* Mobile/Base Size */}
                    <div className="block md:hidden">
                        <OrbitPlanet
                            name={tool.name}
                            orbitSize={tool.orbitSize.base}
                            duration={tool.duration}
                            startAngle={tool.startAngle}
                            iconSrc={tool.iconSrc}
                            bgColor={tool.bgColor}
                            glowColor={tool.glowColor}
                            reverse={tool.reverse}
                        />
                    </div>
                    {/* Tablet/Desktop Size */}
                    <div className="hidden md:block">
                        <OrbitPlanet
                            name={tool.name}
                            orbitSize={tool.orbitSize.md}
                            duration={tool.duration}
                            startAngle={tool.startAngle}
                            iconSrc={tool.iconSrc}
                            bgColor={tool.bgColor}
                            glowColor={tool.glowColor}
                            reverse={tool.reverse}
                        />
                    </div>
                </div>
            ))}

            {/* Floating Particles */}
            <div className="absolute top-[15%] left-[20%] w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-primary-400/50 animate-float pointer-events-none" style={{ animationDelay: '0s' }} />
            <div className="absolute top-[75%] right-[25%] w-1 h-1 rounded-full bg-purple-400/40 animate-float pointer-events-none" style={{ animationDelay: '1s' }} />
            <div className="absolute top-[40%] right-[10%] w-1 h-1 rounded-full bg-orange-400/30 animate-float pointer-events-none" style={{ animationDelay: '2s' }} />
        </div>
    );
}
