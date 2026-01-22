export default function StandardsPage() {
    return (
        <main className="min-h-screen pt-24 pb-12 sm:pt-32 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-6">
                <span className="text-gradient">Standar</span> Industri
            </h1>
            <div className="prose prose-invert max-w-none">
                <p className="text-lg text-white/60 mb-8">
                    MechCalc dibangun berdasarkan standar internasional yang diakui secara luas untuk memastikan
                    akurasi dan kepatuhan teknik.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
                    <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                        <h3 className="text-xl font-semibold text-emerald-400 mb-2">API (American Petroleum Institute)</h3>
                        <ul className="space-y-2 text-white/70">
                            <li>• API 650: Welded Tanks for Oil Storage</li>
                            <li>• API 620: Design and Construction of Large, Welded, Low-pressure Storage Tanks</li>
                            <li>• API 610: Centrifugal Pumps for Petroleum Industries</li>
                        </ul>
                    </div>

                    <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                        <h3 className="text-xl font-semibold text-blue-400 mb-2">ASME (American Society of Mechanical Engineers)</h3>
                        <ul className="space-y-2 text-white/70">
                            <li>• ASME Section VIII Div 1: Rules for Construction of Pressure Vessels</li>
                            <li>• ASME B31.3: Process Piping</li>
                        </ul>
                    </div>
                </div>
            </div>
        </main>
    );
}
