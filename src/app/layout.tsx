import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ETERNITY",
  description: "Computational investigations by Aditya Raj. Ideas deserve experiments.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
