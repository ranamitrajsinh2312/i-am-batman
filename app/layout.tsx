import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BATMAN — The Dark Sentinel",
  description: "Gotham City. Year Two.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
