"use client";

import { useState } from "react";

export default function RequestFeaturePage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        type: "Modul Baru",
        message: ""
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const subject = `Request Fitur: ${formData.type} - ${formData.name}`;
        const body = `
Nama: ${formData.name}
Email: ${formData.email}
Jenis Permintaan: ${formData.type}

Pesan:
${formData.message}
        `.trim();

        const mailtoLink = `mailto:asharprayoga50@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        window.location.href = mailtoLink;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value
        });
    };

    return (
        <main className="min-h-screen pt-24 pb-12 sm:pt-32 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
                    Request <span className="text-gradient">Fitur</span>
                </h1>
                <p className="text-white/60">
                    Punya ide untuk modul kalkulator baru atau peningkatan fitur? Beri tahu kami!
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bg-white/5 border border-white/10 p-6 sm:p-8 rounded-2xl backdrop-blur-sm">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-white mb-2">Nama</label>
                    <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-dark-900 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-white transition-all"
                        placeholder="Nama Anda"
                    />
                </div>

                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white mb-2">Email</label>
                    <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-dark-900 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-white transition-all"
                        placeholder="email@contoh.com"
                    />
                </div>

                <div>
                    <label htmlFor="type" className="block text-sm font-medium text-white mb-2">Jenis Permintaan</label>
                    <select
                        id="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-900 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-white transition-all"
                    >
                        <option>Modul Baru</option>
                        <option>Peningkatan Fitur</option>
                        <option>Laporan Bug</option>
                        <option>Lainnya</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-white mb-2">Deskripsi</label>
                    <textarea
                        id="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full px-4 py-3 bg-dark-900 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-white transition-all"
                        placeholder="Jelaskan fitur yang Anda inginkan..."
                    ></textarea>
                </div>

                <button
                    type="submit"
                    className="w-full py-3 px-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold rounded-xl hover:from-primary-500 hover:to-primary-400 transition-all shadow-lg shadow-primary-500/20"
                >
                    Kirim Permintaan
                </button>
            </form>
        </main>
    );
}
