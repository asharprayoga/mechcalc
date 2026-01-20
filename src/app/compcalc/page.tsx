import Link from "next/link";

export default function CompCalcPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-dark-900">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-white mb-4">CompCalc</h1>
                <p className="text-white/60 mb-8">Compressor sizing and performance workflow</p>
                <Link href="/" className="btn-secondary">
                    ← Back to Home
                </Link>
            </div>
        </div>
    );
}
