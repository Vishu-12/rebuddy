import Link from "next/link";
import { firm } from "@/app/content";

const complaintColumns = [
  "Received from",
  "Pending last month",
  "Received",
  "Resolved",
  "Total pending",
  "Pending over 3 months",
  "Average days to resolve",
];

const complaintSources = ["Directly from investors", "SEBI (SCORES)", "Other sources", "Total"];

const registration: [string, string[]][] = [
  ["Name of Investment Adviser", ["HC Jain Equity Advisory"]],
  ["SEBI Registration Number", [firm.sebi]],
  ["BSE Enlistment Number", [firm.bse]],
  ["Registration Type", ["Partnership Firm"]],
  ["Validity", ["From 15 December 2026 to Perpetual"]],
  ["Address", [firm.address]],
  ["Principal Officer Details", ["Niraj Jain", firm.phone, firm.email]],
  [
    "Details of Corresponding SEBI Regional Office",
    [
      "Northern Regional Office (NRO)",
      "NBCC Complex, Office Tower-1, 8th Floor, Plate B, East Kidwai Nagar, New Delhi - 110023",
      "+91-011-69012998",
      "sebinro@sebi.gov.in",
    ],
  ],
];

// TODO: link the approved PDF or add the text once the firm supplies it.
export function InvestorCharter() {
  return (
    <section className="charter" id="investor-charter">
      <h2>Investor charter</h2>
      <div>
        <p>What you can expect from us, your rights as an investor, and what we ask of you.</p>
        <p>
          The charter is not on this page yet. <Link href="/contact-us">Contact us</Link> for a copy.
        </p>
      </div>
    </section>
  );
}

// TODO: replace the dashes with the firm's verified figures every month.
export function ComplaintTable() {
  return (
    <section id="complaint-table">
      <h2>Complaint table</h2>
      <p>Monthly figures have not been published yet.</p>
      <div className="table-scroll" role="region" aria-label="Investor complaints" tabIndex={0}>
        <table>
          <thead>
            <tr>
              {complaintColumns.map((column) => (
                <th key={column} scope="col">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {complaintSources.map((source) => (
              <tr key={source}>
                <th scope="row">{source}</th>
                {complaintColumns.slice(1).map((column) => (
                  <td key={column}>—</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function RegulatoryDisclosures() {
  return (
    <section id="regulatory-disclosures">
      <h2>Regulatory disclosures</h2>

      <h3 id="registration-details">Registration details</h3>
      <dl className="registration">
        {registration.map(([label, lines]) => (
          <div key={label}>
            <dt>{label}</dt>
            {lines.map((line) => (
              <dd key={line}>{line}</dd>
            ))}
          </div>
        ))}
      </dl>

      <h3 id="mitc">MITC</h3>
      <div className="mitc">
        <p>
          The most important terms and conditions of our advisory agreement. Please
          read them before you sign.
        </p>
        <p>
          The document is not on this page yet. <Link href="/contact-us">Contact us</Link> for a copy.
        </p>
      </div>

      <h3 id="grievance-redressal">Grievance redressal</h3>
      <ol className="grievance">
        <li>
          <h4>1. Write to us first</h4>
          <p>{firm.phone}<br />{firm.email}</p>
          <Link href="/contact-us">Contact us</Link>
        </li>
        <li>
          <h4>2. Complain on SCORES</h4>
          <p>If our reply does not settle it, take it to SEBI’s complaint portal.</p>
          <a href="https://scores.sebi.gov.in/" rel="noreferrer" target="_blank">SEBI SCORES</a>
        </li>
        <li>
          <h4>3. Use Smart ODR</h4>
          <p>If it is still not settled, ask for online dispute resolution.</p>
          <a href="https://smartodr.in/" rel="noreferrer" target="_blank">Smart ODR portal</a>
        </li>
      </ol>
    </section>
  );
}
