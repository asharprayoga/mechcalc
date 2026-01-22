import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

export const metadata: Metadata = {
    title: "MechCalc - Kalkulator Teknik untuk Sistem Mekanik",
    description: "Kalkulator teknik terpusat untuk tangki, pompa, kompresor, bejana tekan, HVAC, dan konveyor—dirancang untuk alur kerja konsisten dan sesuai standar industri.",
    keywords: ["kalkulator teknik", "teknik mekanik", "sizing tangki", "seleksi pompa", "sizing kompresor", "bejana tekan", "kalkulator HVAC", "API 650", "API 610", "konveyor"],
    authors: [{ name: "Tim Magang Mechanical RE" }],
    openGraph: {
        title: "MechCalc - Kalkulator Teknik untuk Sistem Mekanik",
        description: "Kalkulator teknik terpusat untuk tangki, pompa, kompresor, bejana tekan, HVAC, dan konveyor.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <ClerkProvider>
            <html lang="id">
                <body className="antialiased">
                    <div className="animated-bg" />
                    {children}
                </body>
            </html>
        </ClerkProvider>
    );
}
