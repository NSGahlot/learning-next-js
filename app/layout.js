// app/layout.js
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import HeaderBar from "./HeaderBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Products Store",
  description: "A simple Next.js routing project",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <HeaderBar />

        <main style={{ minHeight: "70vh", padding: "24px" }}>{children}</main>

        <footer
          style={{
            padding: "16px 20px",
            background: "#081026",
            color: "white",
            textAlign: "center",
            borderTop: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          © 2025 Products Store. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
