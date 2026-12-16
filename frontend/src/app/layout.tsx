import {Montserrat} from "next/font/google";
import type {ReactNode} from 'react';
import type {Metadata} from "next";
import "./globals.css";
import "./layout.css";


export const metadata: Metadata = {
    title: "Response tracker",
    description: "Platform for managing job applications responses",
    metadataBase: new URL('http://localhost:3000'),
};

const montserrat = Montserrat({
    subsets: ['latin', 'cyrillic'],
    weight: ['400', '500', '600', '700'],
    display: 'swap',
});


export default function RootLayout({children}: { children: ReactNode }) {
    return (
        <html lang="en" className={`${montserrat.className}`}>
        <body>
        <main className="main">
            {/*header*/}
            {children}
            {/*    footer*/}
        </main>
        </body>
        </html>
    );
}
