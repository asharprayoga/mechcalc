export default function PrivacyPage() {
    return (
        <main className="min-h-screen pt-24 pb-12 sm:pt-32 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-8">
                Kebijakan <span className="text-gradient">Privasi</span>
            </h1>

            <div className="prose prose-invert prose-lg max-w-none text-white/70">
                <p>Terakhir diperbarui: {new Date().toLocaleDateString()}</p>

                <h3>1. Pendahuluan</h3>
                <p>Selamat datang di MechCalc. Kami menghargai privasi Anda dan berkomitmen untuk melindungi data pribadi Anda. Kebijakan ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi Anda.</p>

                <h3>2. Informasi yang Kami Kumpulkan</h3>
                <p>Saat ini, kalkulator kami bekerja sepenuhnya di sisi klien (browser) untuk sebagian besar perhitungan teknis. Kami tidak menyimpan data input perhitungan Anda di server kami secara permanen, kecuali jika Anda menggunakan fitur "Simpan Proyek" yang memerlukan akun pengguna.</p>

                <h3>3. Penggunaan Cookies</h3>
                <p>Kami menggunakan cookies esensial untuk memastikan fungsi situs web berjalan dengan baik. Kami juga mungkin menggunakan layanan analitik pihak ketiga untuk memahami bagaimana pengguna berinteraksi dengan situs kami.</p>

                <h3>4. Keamanan Data</h3>
                <p>Kami menerapkan langkah-langkah keamanan industri standar untuk melindungi informasi Anda dari akses yang tidak sah.</p>

                <h3>5. Hubungi Kami</h3>
                <p>Jika Anda memiliki pertanyaan tentang kebijakan privasi ini, silakan hubungi kami melalui halaman kontak.</p>
            </div>
        </main>
    );
}
