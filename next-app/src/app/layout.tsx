import {Montserrat} from "next/font/google";
import type {Metadata} from "next";
import "./globals.css";
import "./common.css";


export const metadata: Metadata = {
    title: "Response tracker",
    description: "Platform for managing job application responses",
};

const montserrat = Montserrat({
    subsets: ['latin', 'cyrillic'],
    weight: ['400', '500', '600', '700'],
    display: 'swap',
});


export default function RootLayout({children}: LayoutProps<"/">) {
    return (
        <html lang="en" className={`${montserrat.className}`}>
        <body>
        <main>{children}</main>
        </body>
        </html>
    );
}
