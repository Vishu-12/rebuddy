import type { Metadata } from "next";
import { RegulatoryDisclosures } from "@/app/components/compliance";

export const metadata: Metadata = { title: "Regulatory Disclosures" };

export default function RegulatoryDisclosuresPage() {
  return (
    <div className="section">
      <div className="wrap compliance compliance-page">
        <h1 className="visually-hidden">Regulatory Disclosures</h1>
        <RegulatoryDisclosures />
      </div>
    </div>
  );
}
