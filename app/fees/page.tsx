import type { Metadata } from "next";
import { GetStarted, PageHero } from "@/app/components/blocks";
import { eligibility } from "@/app/content";
import image from "../images/arch-analysis.jpg";

export const metadata: Metadata = {
  title: "Fees",
  description:
    "2% per annum of Assets Under Advice, GST extra. How the fee is calculated, renewals, top-ups and the minimum AUA.",
};

export default function FeesPage() {
  return (
    <>
      <PageHero
        image={image}
        intro="2% per annum of Assets Under Advice (AUA), GST extra. Any Profit or Loss belongs to the Client only."
        title="One clear fee, agreed before we begin"
      >
        <GetStarted />
      </PageHero>
      <section className="section">
        <div className="wrap">
          <h2>Fees structure</h2>
          <dl className="fee-table">
            <div>
              <dt>Fee Mode</dt>
              <dd>Assets Under Advice (AUA) Based</dd>
            </div>
            <div>
              <dt>Fee Amount</dt>
              <dd>2% per annum of AUA (GST Extra)</dd>
            </div>
            <div>
              <dt>AUA Inclusions</dt>
              <dd>
                <ul className="marked-list">
                  <li>Free Investible Corpus (Surplus Bank Balance that Client seeks to Invest)</li>
                  <li>Existing Portfolio (Stocks, Mutual Funds)</li>
                </ul>
              </dd>
            </div>
            <div>
              <dt>Fee Payment Frequency</dt>
              <dd>Annual</dd>
            </div>
            <div>
              <dt>Profit or Loss Sharing</dt>
              <dd>No; Any Profit or Loss belongs to the Client only.</dd>
            </div>
            <div>
              <dt>Fee Calculation</dt>
              <dd>
                <h3>1st Year</h3>
                <p>Example: Client seeks Advice on AUA of ₹25 Lakhs.</p>
                <p className="sum"><span>2% of ₹25 Lakhs</span><strong>₹50,000 (GST Extra)</strong></p>
                <h3>2nd Year &amp; Onwards (Renewal Year)</h3>
                <p>
                  Example: Client sought the Advice on AUA of ₹25 Lakhs in the 1st Year, and
                  further decides to renew the Service. Fees are based on the AUA at the start
                  of the Renewal Year.
                </p>
                <p className="sum">
                  <span>AUA becomes ₹30 Lakhs (Market Value of Investments appreciated)</span>
                  <strong>₹60,000 (GST Extra)</strong>
                </p>
                <p className="sum">
                  <span>AUA becomes ₹20 Lakhs (Market Value of Investments declined)</span>
                  <strong>₹40,000 (GST Extra)</strong>
                </p>
                <p className="note">
                  Note: Any change in AUA Value due to appreciation or decline in Market Value
                  of Investments during the year does not change the fee already billed.
                </p>
              </dd>
            </div>
            <div>
              <dt>AUA Top-Up</dt>
              <dd>
                Allowed at any time during the Year provided that Minimum Top-Up is 20% of AUA
                at the Start of Year.
              </dd>
            </div>
            <div>
              <dt>Fees Calculation for AUA Top-Up</dt>
              <dd>
                <p>
                  2% per annum on Top-Up Amount (GST Extra), charged proportionately for the
                  remaining days of the Service Year.
                </p>
                <p>
                  Example: Client starts the Year with an AUA of ₹25 Lakhs on 1st July. On 24th
                  October, Client seeks advice on an additional ₹5 Lakhs. At the start of Year,
                  Fees at 2% of ₹25 Lakhs i.e. ₹50,000 (GST Extra) had already been paid by the
                  Client. The Top-Up is charged for 249 days i.e. remaining days from 24 October
                  to 30 June.
                </p>
                <p className="sum">
                  <span>₹5 Lakhs × 2% × 249/365</span>
                  <strong>₹6,822 (GST Extra)</strong>
                </p>
              </dd>
            </div>
            <div>
              <dt>Minimum AUA for Advisory Service</dt>
              <dd>
                <p>Individuals having any one of:</p>
                <ul className="marked-list">
                  {eligibility.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <p className="note">
                  Note: If a Client starts with AUA of ₹18 Lakhs in the 1st Year, but at the
                  start of any Renewal Year, the AUA falls below the minimum threshold of ₹18
                  Lakhs due to decline in Market Value of Investments; then such Reduced AUA
                  shall be considered for Renewal Year.
                </p>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
