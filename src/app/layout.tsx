import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Emmanuel Sunday Esomojumi — AI Engineer | Automation & Agentic AI Workflows | Software Development | Intelligent Business Solutions",
  description:
    "AI Engineer based in Lagos, Nigeria, exploring AI-powered applications, agentic AI workflows, business process automation, and API-driven solutions, grounded in software development, IT support, and digital technology education.",
  keywords: [
    "Emmanuel Sunday Esomojumi",
    "AI Engineer",
    "Workflow Automation",
    "Agentic AI Workflows",
    "Business Process Automation",
    "Intelligent Business Solutions",
    "Artificial Intelligence",
    "Software Development",
    "Flutter",
    "Dart",
    "JavaScript",
    "Python",
    "Lagos Nigeria",
    "BYU-Idaho",
  ],
  authors: [{ name: "Emmanuel Sunday Esomojumi" }],
  openGraph: {
    title:
      "Emmanuel Sunday Esomojumi — AI Engineer | Automation & Agentic AI Workflows | Software Development | Intelligent Business Solutions",
    description:
      "AI Engineer based in Lagos, Nigeria, exploring AI-powered applications, agentic AI workflows, business process automation, and API-driven solutions.",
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
