import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { Providers } from "./providers";
import { LanguageToggle } from "@/components/ui/language-toggle";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Hugo Vélez Gutiérrez | Portfolio",
    description: "Portfolio de Hugo Vélez Gutiérrez, estudiante de Ingeniería Informática.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <Providers>
                    {children}
                    <LanguageToggle />
                </Providers>
            </body>
        </html>
    );
}
