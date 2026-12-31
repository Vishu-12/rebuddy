import type { Metadata } from "next";
import { ComplaintTable } from "@/app/components/compliance";

export const metadata: Metadata = { title: "Complaint Table" };

export default function ComplaintTablePage() {
  return (
    <div className="section">
      <div className="wrap compliance compliance-page">
        <h1 className="visually-hidden">Complaint Table</h1>
        <ComplaintTable />
      </div>
    </div>
  );
}
