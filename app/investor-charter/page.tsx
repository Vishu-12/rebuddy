import type { Metadata } from "next";
import { InvestorCharter } from "@/app/components/compliance";

export const metadata: Metadata = { title: "Investor Charter" };

export default function InvestorCharterPage() {
  return (
    <div className="section">
      <div className="wrap compliance compliance-page">
        <h1 className="visually-hidden">Investor Charter</h1>
        <InvestorCharter />
      </div>
    </div>
  );
}
