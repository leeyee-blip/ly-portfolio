import type { Metadata } from "next";
import { Figtree, Caprasimo } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import ContactModalProvider from "@/components/ContactModalProvider";
import GetInTouchButton from "@/components/GetInTouchButton";
import ChatWidget from "@/components/ChatWidget";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const caprasimo = Caprasimo({
  variable: "--font-caprasimo",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Lee Yee — Content Marketing",
  description: "Content that finds the reader — then earns the click. Video scripts, travel guides, and SEO articles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${figtree.variable} ${caprasimo.variable}`}>
      <body className="min-h-screen flex flex-col">
        <ContactModalProvider>
          <nav className="nav mx-auto max-w-3xl w-full">
            <Link href="/" className="nav-brand">Lee Yee</Link>
            <Link href="/work">Work</Link>
            <GetInTouchButton className="btn btn-ghost" >Contact</GetInTouchButton>
            <GetInTouchButton>Get in touch</GetInTouchButton>
          </nav>

          <main className="flex-1">{children}</main>

          <footer className="mx-auto max-w-3xl w-full px-4 py-6 flex justify-between items-center text-sm" style={{ opacity: 0.75 }}>
            <span>© {new Date().getFullYear()} Lee Yee</span>
            <div className="flex gap-4">
              <a href="#">LinkedIn</a>
              <a href="#">Twitter/X</a>
              <a href="mailto:hewleeyee@gmail.com">Email</a>
            </div>
          </footer>

          <ChatWidget />
        </ContactModalProvider>
      </body>
    </html>
  );
}
