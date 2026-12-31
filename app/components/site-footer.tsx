import Image from "next/image";
import Link from "next/link";
import { firm } from "@/app/content";
import logo from "../logosebi.png";

const quickLinks = [
  { label: "Services", href: "/services" },
  { label: "Fees", href: "/fees" },
  { label: "How it Works", href: "/how-it-works" },
  { label: "Investor Charter", href: "/investor-charter" },
  { label: "MITC – Investment Adviser", href: "/regulatory-disclosures#mitc" },
  { label: "Complaint Table", href: "/complaint-table" },
  { label: "Grievance Redressal", href: "/regulatory-disclosures#grievance-redressal" },
  { label: "Refund Policy", href: "/policies#refund-policy" },
  { label: "Privacy Policy", href: "/policies#privacy-policy" },
  { label: "Terms & Conditions", href: "/policies#terms-and-conditions" },
  { label: "SEBI SCORES", href: "https://scores.sebi.gov.in/" },
  { label: "SMART ODR", href: "https://smartodr.in/" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-firm">
            <Image alt="" className="brand-logo" height={96} src={logo} width={96} />
            <div>
              <p className="footer-name">{firm.name}</p>
              <p>SEBI Registered Investment Adviser</p>
              <p>SEBI Registration Number – {firm.sebi}</p>
              <p>BSE Enlistment Number – {firm.bse}</p>
            </div>
          </div>
          <address className="footer-contact">
            <p>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              {firm.address}
            </p>
            <a href={firm.phoneHref}>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <rect height="20" rx="2" width="12" x="6" y="2" />
                <path d="M10.5 18.5h3" />
              </svg>
              {firm.phone}
            </a>
            <a href={`mailto:${firm.email}`}>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <rect height="14" rx="1" width="18" x="3" y="5" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              {firm.email}
            </a>
          </address>
          <nav aria-labelledby="quick-links" className="footer-links">
            <h2 id="quick-links">Quick links</h2>
            <ul>
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  {href.startsWith("http") ? (
                    <a href={href} rel="noreferrer" target="_blank">{label}</a>
                  ) : (
                    <Link href={href}>{label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer-legal">
          <p>
            <strong>Warning:</strong> Investment in Securities Market are Subject to
            Market Risks. Read all the Related Documents Carefully Before Investing.
          </p>
          <p>
            <strong>Disclaimer:</strong> Registration Granted by SEBI, Membership of BSE
            &amp; Certification from NISM in no way Guarantee Performance of the
            Intermediary or Provide any Assurance of Returns to Investors.
          </p>
          <p>© 2026 {firm.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
