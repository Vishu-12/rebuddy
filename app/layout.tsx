import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import SiteFooter from "@/app/components/site-footer";
import SiteHeader from "@/app/components/site-header";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin", "latin-ext"],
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
    <html lang="en" className={outfit.variable}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
