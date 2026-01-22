export default function ContactPage() {
    return (
        <main className="min-h-screen pt-24 pb-12 sm:pt-32 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                <div>
                    <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-6">
                        Hubungi <span className="text-gradient">Kami</span>
                    </h1>
                    <p className="text-lg text-white/60 mb-8">
                        Ada pertanyaan tentang kalkulator kami? Butuh dukungan teknis atau ingin mendiskusikan kemitraan bisnis? Kami siap membantu.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-white shrink-0">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-medium text-white">Email</h3>
                                <p className="text-white/50">asharprayoga50@gmail.com</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-white shrink-0">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-medium text-white">Lokasi</h3>
                                <p className="text-white/50">Jakarta, Indonesia</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
                    <form className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-white mb-2">Nama</label>
                            <input type="text" id="name" className="w-full px-4 py-3 bg-dark-900 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-white" placeholder="Nama Anda" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-white mb-2">Email</label>
                            <input type="email" id="email" className="w-full px-4 py-3 bg-dark-900 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-white" placeholder="email@anda.com" />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-white mb-2">Pesan</label>
                            <textarea id="message" rows={4} className="w-full px-4 py-3 bg-dark-900 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-white" placeholder="Tulis pesan Anda disini..."></textarea>
                        </div>
                        <button type="submit" className="w-full py-3 px-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-500 transition-colors">
                            Kirim Pesan
                        </button>
                    </form>
                </div>
            </div>
        </main>
    );
}
