export default function UserGuidePage() {
    return (
        <main className="min-h-screen pt-24 pb-12 sm:pt-32 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-8">
                Panduan <span className="text-gradient">Pengguna</span>
            </h1>

            <div className="prose prose-invert prose-lg max-w-none text-white/80">
                <p className="lead text-xl">
                    Pelajari bagaimana cara menggunakan platform MechCalc untuk menyelesaikan perhitungan teknik Anda dengan efisien.
                </p>

                <h2 className="text-primary-400 mt-8 mb-4 text-2xl font-semibold">1. Memilih Modul Perhitungan</h2>
                <p>
                    Dari halaman beranda (Homepage) atau menu "Kalkulator", pilih modul yang sesuai dengan kebutuhan Anda (misal: PumpCalc untuk pompa, TankCalc untuk tangki).
                </p>

                <h2 className="text-primary-400 mt-8 mb-4 text-2xl font-semibold">2. Input Data & Parameter</h2>
                <p>
                    Setiap modul memiliki wizard langkah-demi-langkah. Pastikan untuk:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-white/70">
                    <li>Memilih unit satuan yang benar (SI / US Customary).</li>
                    <li>Mengisi semua field wajib yang ditandai dengan asterisk (*).</li>
                    <li>Memperhatikan tooltips (?) untuk penjelasan parameter teknis.</li>
                </ul>

                <h2 className="text-primary-400 mt-8 mb-4 text-2xl font-semibold">3. Verifikasi & Hasil</h2>
                <p>
                    Setelah semua data dimasukkan, sistem akan melakukan perhitungan otomatis. Hasil akan ditampilkan secara real-time atau di halaman akhir ringkasan.
                    Anda dapat melihat detail perhitungan dan peringatan jika ada parameter yang melebihi batas standar.
                </p>

                <h2 className="text-primary-400 mt-8 mb-4 text-2xl font-semibold">4. Ekspor Data</h2>
                <p>
                    Hasil perhitungan dapat diunduh dalam format PDF untuk laporan resmi atau Excel untuk analisis lebih lanjut.
                </p>

                <div className="mt-12 p-6 rounded-xl bg-white/5 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-2">Butuh Bantuan Lebih Lanjut?</h3>
                    <p className="text-white/60">
                        Jika Anda mengalami kendala teknis atau menemukan bug, silakan hubungi tim kami melalui halaman <a href="/contact" className="text-primary-400 hover:underline">Kontak</a> or kirim <a href="/request-feature" className="text-primary-400 hover:underline">Request Fitur</a>.
                    </p>
                </div>
            </div>
        </main>
    );
}
