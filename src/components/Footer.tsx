import Link from "next/link";

const footerLinks = {
    tools: [
        { label: "TankCalc", href: "/tankcalc" },
        { label: "PumpCalc", href: "/pumpcalc" },
        { label: "CompCalc", href: "/compcalc" },
        { label: "VesselCalc", href: "/vesselcalc" },
        { label: "HVACCalc", href: "/hvaccalc" },
        { label: "ConveyorCalc", href: "/conveyorcalc" },
        { label: "HECalc", href: "https://hecalc.vercel.app/" },
        { label: "FireCalc", href: "https://firecalc.vercel.app/" },
        { label: "PlumbingCalc", href: "https://plumbingcalc.vercel.app/" },
    ],
    resources: [
        { label: "Dokumentasi", href: "/docs" },
        { label: "Referensi API", href: "/docs/api" },
        { label: "Panduan Standar", href: "/docs/standards" },
        { label: "Request Fitur", href: "/request-feature" },
    ],
    company: [
        { label: "Tentang Kami", href: "/about" },
        { label: "Kontak", href: "/contact" },
        { label: "Kebijakan Privasi", href: "/privacy" },
    ],
};

export default function Footer() {
    return (
        <footer className="relative border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                                <svg
                                    className="w-6 h-6 text-dark-900"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <circle cx="12" cy="12" r="3" />
                                    <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
                                </svg>
                            </div>
                            <span className="font-display text-xl font-bold text-white">
                                Mech<span className="text-gradient">Calc</span>
                            </span>
                        </Link>
                        <p className="text-sm text-white/50 max-w-xs leading-relaxed mb-4">
                            Kalkulator teknik untuk peralatan mekanik—cepat, konsisten,
                            dan sesuai standar industri.
                        </p>
                        {/* Team Credit */}
                        <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-primary-500/10 border border-primary-500/20">
                            <svg className="w-4 h-4 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <span className="text-xs font-medium text-primary-400">
                                Dikembangkan oleh Tim Magang Mechanical RE
                            </span>
                        </div>
                    </div>

                    {/* Tools */}
                    <div>
                        <h4 className="text-sm font-semibold text-white mb-4">Kalkulator</h4>
                        <ul className="space-y-3">
                            {footerLinks.tools.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/50 hover:text-primary-400 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-sm font-semibold text-white mb-4">Sumber Daya</h4>
                        <ul className="space-y-3">
                            {footerLinks.resources.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/50 hover:text-primary-400 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-sm font-semibold text-white mb-4">Perusahaan</h4>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/50 hover:text-primary-400 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-white/40">
                        © {new Date().getFullYear()} MechCalc. Hak cipta dilindungi.
                    </p>
                    <div className="flex items-center gap-6">
                        <Link
                            href="https://github.com"
                            className="text-white/40 hover:text-primary-400 transition-colors"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
