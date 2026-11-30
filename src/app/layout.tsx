import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Emmanuel Esomojumi | Software Developer",
  description:
    "Portfolio of Emmanuel Esomojumi — Software Developer, Web & Mobile Application Developer, and ICT & Programming Instructor based in Lagos, Nigeria.",
  keywords: [
    "Emmanuel Esomojumi",
    "Software Developer",
    "Web Developer",
    "Mobile Application Developer",
    "Flutter",
    "Dart",
    "JavaScript",
    "Python",
    "Lagos Nigeria",
    "BYU-Idaho",
  ],
  authors: [{ name: "Emmanuel Esomojumi" }],
  openGraph: {
    title: "Emmanuel Esomojumi | Software Developer",
    description:
      "Software Developer | Web & Mobile Application Developer | Aspiring Software Engineer based in Lagos, Nigeria.",
    type: "website",
    locale: "en_NG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#090d16] text-slate-100 flex flex-col">
        {children}
      </body>
    </html>
  );
}
