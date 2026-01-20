import Link from "next/link";

export default function ConveyorCalcPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-dark-900">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-white mb-4">ConveyorCalc</h1>
                <p className="text-white/60 mb-8">Perhitungan desain conveyor belt, kapasitas, dan daya</p>
                <Link href="/" className="btn-secondary">
                    ← Kembali ke Beranda
                </Link>
            </div>
        </div>
    );
}
