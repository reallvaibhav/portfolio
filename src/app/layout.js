import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata = {
  title: "Kumar Vaibhav | Full-Stack Developer & Product Designer",
  description:
    "Premium portfolio of Kumar Vaibhav - Full-Stack Developer, Software Engineer, and Product Designer. Building products that deliver real impact with modern technologies.",
  keywords: "Kumar Vaibhav, Full-Stack Developer, Product Designer, Software Engineer, Portfolio, MERN Stack, Go, React, Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <div className="star-field" />
        {children}
      </body>
    </html>
  );
}
