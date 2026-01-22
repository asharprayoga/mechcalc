const features = [
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
        title: "Berbasis Standar Industri",
        description: "Semua perhitungan mengacu pada standar industri seperti API, ASME, ASHRAE, dan CEMA untuk hasil yang andal.",
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
            </svg>
        ),
        title: "Input & Satuan Konsisten",
        description: "Beralih antara satuan SI dan US dengan mudah. Semua input tervalidasi dan ternormalisasi secara otomatis.",
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
        ),
        title: "Hasil yang Dapat Ditelusuri",
        description: "Setiap perhitungan menampilkan penalaran, asumsi, dan pemeriksaan—siap untuk dokumentasi dan review.",
    },
];

export default function WhySection() {
    return (
        <section id="why" className="relative py-16 sm:py-20 lg:py-32">
            {/* Background accent */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/5 to-transparent pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Section Header */}
                <div className="text-center mb-10 sm:mb-16">
                    <h2 className="section-title text-white mb-3 sm:mb-4">
                        Mengapa <span className="text-gradient">MechCalc</span>?
                    </h2>
                    <p className="section-subtitle mx-auto px-2 sm:px-0">
                        Dibuat oleh engineer, untuk engineer. Setiap detail dirancang untuk
                        alur kerja profesional.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group relative p-6 sm:p-8 rounded-2xl bg-dark-700/30 border border-white/5 hover:border-primary-500/30 transition-all duration-300"
                        >
                            {/* Icon */}
                            <div className="w-14 h-14 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-primary-400 mb-6 group-hover:bg-primary-500/20 transition-colors">
                                {feature.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-lg font-semibold text-white mb-3">
                                {feature.title}
                            </h3>

                            {/* Description */}
                            <p className="text-sm text-white/60 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
