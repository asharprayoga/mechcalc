export default function AboutPage() {
    return (
        <main className="min-h-screen pt-24 pb-12 sm:pt-32 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-8 text-center">
                Tentang <span className="text-gradient">Kami</span>
            </h1>

            <div className="prose prose-invert prose-lg max-w-none">
                <p className="lead text-xl text-white/80 text-center mb-12">
                    MechCalc didedikasikan untuk menyediakan alat perhitungan teknik yang akurat, cepat, dan mudah diakses bagi insinyur di seluruh dunia.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
                    <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-white/5">
                        {/* Placeholder for team/office image */}
                        <div className="absolute inset-0 flex items-center justify-center text-white/20">
                            <span className="font-display font-bold text-4xl">MechCalc</span>
                        </div>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-4">Misi Kami</h2>
                        <p className="text-white/60 mb-6">
                            Mempercepat proses desain teknik dengan menghilangkan perhitungan manual yang rentan kesalahan. Kami percaya bahwa insinyur harus fokus pada inovasi dan pemecahan masalah, bukan pada rutinitas hitungan yang berulang.
                        </p>
                        <ul className="space-y-3 text-white/70">
                            <li className="flex items-start gap-2">
                                <span className="text-primary-400 mt-1">✓</span>
                                Akurasi sesuai standar industri (API, ASME)
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-primary-400 mt-1">✓</span>
                                Antarmuka modern dan intuitif
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-primary-400 mt-1">✓</span>
                                Aksesibilitas multi-platform
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </main>
    );
}
