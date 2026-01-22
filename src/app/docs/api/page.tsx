export default function ApiDocsPage() {
    return (
        <main className="min-h-screen pt-24 pb-12 sm:pt-32 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-6">
                Referensi <span className="text-gradient">API</span>
            </h1>
            <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-white/60 mb-4">
                    Dokumentasi API lengkap sedang dalam pengembangan. API ini akan memungkinkan integrasi
                    kalkulator MechCalc ke dalam aplikasi pihak ketiga.
                </p>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm">
                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
                    Coming Soon
                </div>
            </div>
        </main>
    );
}
