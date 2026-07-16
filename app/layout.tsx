import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `${site.name} | 手工敬神折纸与祈福福品`,
  description: "马来西亚 Kajang、Balakong、Cheras、Semenyih 与 Klang Valley 手工敬神折纸、祈福福品和传统文化手作。",
  openGraph: {
    title: site.name,
    description: site.tagline,
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hans">
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
