import ToolCard from "./ToolCard";
import Image from "next/image";

// Tool Icons using uploaded 3D images
const TankIcon = () => (
    <div className="w-16 h-16 flex items-center justify-center">
        <Image
            src="/icons/tankcalc.png"
            alt="TankCalc"
            width={64}
            height={64}
            className="object-contain w-full h-full"
        />
    </div>
);

const PumpIcon = () => (
    <div className="w-16 h-16 flex items-center justify-center">
        <Image
            src="/icons/pumpcalc.png"
            alt="PumpCalc"
            width={64}
            height={64}
            className="object-contain w-full h-full"
        />
    </div>
);

const CompressorIcon = () => (
    <div className="w-16 h-16 flex items-center justify-center">
        <Image
            src="/icons/compcalc.png"
            alt="CompCalc"
            width={64}
            height={64}
            className="object-contain w-full h-full"
        />
    </div>
);

const VesselIcon = () => (
    <div className="w-16 h-16 flex items-center justify-center">
        <Image
            src="/icons/vesselcalc.png"
            alt="VesselCalc"
            width={64}
            height={64}
            className="object-contain w-full h-full"
        />
    </div>
);

const HVACIcon = () => (
    <div className="w-16 h-16 flex items-center justify-center">
        <Image
            src="/icons/hvaccalc.png"
            alt="HVACCalc"
            width={64}
            height={64}
            className="object-contain w-full h-full"
        />
    </div>
);

const ConveyorIcon = () => (
    <div className="w-16 h-16 flex items-center justify-center">
        <Image
            src="/icons/conveyorcalc.png"
            alt="ConveyorCalc"
            width={64}
            height={64}
            className="object-contain w-full h-full"
        />
    </div>
);

const HECalcIcon = () => (
    <div className="w-16 h-16 flex items-center justify-center">
        <Image
            src="/icons/hecalc.png"
            alt="HECalc"
            width={64}
            height={64}
            className="object-contain w-full h-full"
        />
    </div>
);

const FireCalcIcon = () => (
    <div className="w-16 h-16 flex items-center justify-center">
        <Image
            src="/icons/firecalc.png"
            alt="FireCalc"
            width={64}
            height={64}
            className="object-contain w-full h-full"
        />
    </div>
);

const PlumbingCalcIcon = () => (
    <div className="w-16 h-16 flex items-center justify-center">
        <Image
            src="/icons/plumbingcalc.png"
            alt="PlumbingCalc"
            width={64}
            height={64}
            className="object-contain w-full h-full"
        />
    </div>
);

const tools = [
    {
        id: "tankcalc",
        title: "TankCalc",
        description: "Perhitungan sizing & ketebalan tangki sesuai standar API 650/API 620.",
        icon: <TankIcon />,
        href: "https://tankcalculation.vercel.app/",
        status: "active" as const,
        badges: ["API 650", "API 620"],
        color: "primary",
        external: true,
    },
    {
        id: "pumpcalc",
        title: "PumpCalc",
        description: "Seleksi & sizing pompa sesuai standar API 610 untuk aplikasi industri.",
        icon: <PumpIcon />,
        href: "https://pumpcalculation.vercel.app/",
        status: "active" as const,
        badges: ["API 610"],
        color: "blue",
        external: true,
    },
    {
        id: "compcalc",
        title: "CompCalc",
        description: "Sizing dan analisis performa kompresor untuk aplikasi proses.",
        icon: <CompressorIcon />,
        href: "https://compressorcalculation.vercel.app/",
        status: "active" as const,
        badges: ["API 617", "API 618"],
        color: "cyan",
        external: true,
    },
    {
        id: "vesselcalc",
        title: "VesselCalc",
        description: "Sizing bejana tekan & pemeriksaan mekanik sesuai standar ASME.",
        icon: <VesselIcon />,
        href: "https://vesselcalculation.vercel.app/",
        status: "active" as const,
        badges: ["ASME VIII"],
        color: "purple",
        external: true,
    },
    {
        id: "hvaccalc",
        title: "HVACCalc",
        description: "Utilitas sizing aliran udara, ducting, dan sistem HVAC gedung.",
        icon: <HVACIcon />,
        href: "https://hvaccalculation.vercel.app/",
        status: "active" as const,
        badges: ["ASHRAE"],
        color: "orange",
        external: true,
    },
    {
        id: "conveyorcalc",
        title: "ConveyorCalc",
        description: "Perhitungan desain conveyor belt, kapasitas, dan kebutuhan daya.",
        icon: <ConveyorIcon />,
        href: "https://conveyorcalculation.vercel.app/",
        status: "active" as const,
        badges: ["CEMA"],
        color: "pink",
        external: true,
    },
    {
        id: "hecalc",
        title: "HECalc",
        description: "Perhitungan termal & hidrolik Heat Exchanger (Shell & Tube, Double Pipe).",
        icon: <HECalcIcon />,
        href: "https://hecalc.vercel.app/",
        status: "active" as const,
        badges: ["TEMA", "API 660"],
        color: "slate",
        external: true,
    },
    {
        id: "firecalc",
        title: "FireCalc",
        description: "Perhitungan Fire Pump system sesuai standar NFPA 20.",
        icon: <FireCalcIcon />,
        href: "https://firecalc.vercel.app/",
        status: "active" as const,
        badges: ["NFPA 20"],
        color: "red",
        external: true,
    },
    {
        id: "plumbingcalc",
        title: "PlumbingCalc",
        description: "Perhitungan sistem plumbing, pipa air bersih & kotor.",
        icon: <PlumbingCalcIcon />,
        href: "https://plumbingcalc.vercel.app/",
        status: "active" as const,
        badges: ["UPC", "IPC"],
        color: "sky",
        external: true,
    },
];

export default function ToolsSection() {
    return (
        <section id="tools" className="relative py-16 sm:py-20 lg:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-10 sm:mb-16">
                    <h2 className="section-title text-white mb-3 sm:mb-4">
                        Pilih <span className="text-gradient">Kalkulator</span>
                    </h2>
                    <p className="section-subtitle mx-auto px-2 sm:px-0">
                        Pilih modul untuk memulai perhitungan. Setiap kalkulator dirancang dengan
                        input konsisten, pemeriksaan sesuai standar, dan hasil yang dapat ditelusuri.
                    </p>
                </div>

                {/* Tools Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {tools.map((tool) => (
                        <ToolCard key={tool.id} {...tool} />
                    ))}
                </div>
            </div>
        </section>
    );
}
