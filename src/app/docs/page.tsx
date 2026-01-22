import Link from "next/link";

export default function DocsPage() {
    return (
        <main className="min-h-screen pt-24 pb-12 sm:pt-32 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-6">
                    Dokumentasi <span className="text-gradient">MechCalc</span>
                </h1>
                <p className="text-lg text-white/60 max-w-2xl mx-auto">
                    Panduan lengkap penggunaan, referensi standar, dan dokumentasi API untuk platform MechCalc.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* User Guide Card */}
                <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-primary-500/50 transition-colors group">
                    <div className="w-12 h-12 rounded-lg bg-primary-500/10 flex items-center justify-center mb-6 text-primary-400 group-hover:text-primary-300 transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">Panduan Pengguna</h3>
                    <p className="text-white/50 mb-6">Pelajari cara menggunakan setiap modul kalkulator, mulai dari input data hingga interpretasi hasil.</p>
                    <Link href="/docs/guide" className="text-primary-400 hover:text-primary-300 font-medium inline-flex items-center gap-1">
                        Baca panduan
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>

                {/* API Reference Card */}
                <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-colors group">
                    <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-6 text-blue-400 group-hover:text-blue-300 transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">Referensi API</h3>
                    <p className="text-white/50 mb-6">Dokumentasi teknis untuk mengintegrasikan engine perhitungan MechCalc ke dalam sistem Anda.</p>
                    <Link href="/docs/api" className="text-blue-400 hover:text-blue-300 font-medium inline-flex items-center gap-1">
                        Lihat dokumentasi
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>

                {/* Standards Card */}
                <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-colors group">
                    <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-6 text-emerald-400 group-hover:text-emerald-300 transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">Standardisasi</h3>
                    <p className="text-white/50 mb-6">Daftar standar industri (API, ASME, ISO) yang digunakan sebagai basis perhitungan.</p>
                    <Link href="/docs/standards" className="text-emerald-400 hover:text-emerald-300 font-medium inline-flex items-center gap-1">
                        Lihat standar
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>
            </div>
        </main>
    );
}
