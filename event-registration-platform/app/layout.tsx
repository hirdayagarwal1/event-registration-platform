import type { Metadata } from "next";
import "./globals.css";
import "./official.css";

export const metadata: Metadata = {
  title: "Event Registration Portal",
  description: "Official event registration portal",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
