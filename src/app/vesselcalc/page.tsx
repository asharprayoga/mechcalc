import Link from "next/link";

export default function VesselCalcPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-dark-900">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-white mb-4">VesselCalc</h1>
                <p className="text-white/60 mb-8">Pressure vessel sizing & checks (ASME VIII)</p>
                <Link href="/" className="btn-secondary">
                    ← Back to Home
                </Link>
            </div>
        </div>
    );
}
