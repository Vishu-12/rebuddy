import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Policies" };

// TODO: replace each notice with the approved policy text.
const policies = [
  { id: "refund-policy", title: "Refund Policy" },
  { id: "privacy-policy", title: "Privacy Policy" },
  { id: "terms-and-conditions", title: "Terms & Conditions" },
];

export default function PoliciesPage() {
  return (
    <div className="section">
      <div className="wrap compliance compliance-page">
        <h1 className="visually-hidden">Policies</h1>
        {policies.map(({ id, title }) => (
          <section className="charter" id={id} key={id}>
            <h2>{title}</h2>
            <p>
              This document has not been published yet. <Link href="/contact-us">Contact us</Link> for a copy.
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
