import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://nidhivancityext.example"),
  title: "Nidhivan City Ext. | A measured way of living",
  description: "Discover thoughtfully composed homes at Nidhivan City Ext., Ganeshra Road, Mathura.",
  alternates: { canonical: "/" },
  openGraph: { title: "Nidhivan City Ext.", description: "A measured way of living in Mathura.", type: "website" },
  twitter: { card: "summary_large_image", title: "Nidhivan City Ext." }
  ,manifest: "/manifest.json"
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${display.variable} ${body.variable}`}>{children}</body></html>;
}
