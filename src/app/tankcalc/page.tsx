import Link from "next/link";

export default function TankCalcPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-dark-900">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-white mb-4">TankCalc</h1>
                <p className="text-white/60 mb-8">API 650/API 620 sizing & thickness workflow</p>
                <Link href="/" className="btn-secondary">
                    ← Back to Home
                </Link>
            </div>
        </div>
    );
}
