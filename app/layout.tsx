import type { Metadata } from "next";
import { Cinzel, Poppins } from "next/font/google";
import SiteFooter from "@/app/components/site-footer";
import SiteHeader from "@/app/components/site-header";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "HC JAIN EQUITY ADVISORY | SEBI Registered Investment Adviser",
    template: "%s | HC JAIN EQUITY ADVISORY",
  },
  description:
    "Personalised, fee-only investment advice on listed equities and mutual funds, built around the client’s risk profile.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cinzel.variable} ${poppins.variable}`}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
