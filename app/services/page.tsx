import type { Metadata } from "next";
import Link from "next/link";
import { FaqList, GetStarted, PageHero, RuledList } from "@/app/components/blocks";
import {
  approaches,
  eligibility,
  faqs,
  inclusions,
  otherSituations,
  strategyFit,
  suitability,
} from "@/app/content";
import image from "../images/arch-balance.jpg";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Advice on listed equity securities and mutual funds: what is included, who it suits, our investment approach and FAQs.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image={image}
        intro="Advice on Listed Equity Securities and Mutual Funds."
        title="Equity advice that starts with YOU, not around the market’s mood"
      >
        <GetStarted />
      </PageHero>

      <section className="section">
        <div className="wrap aside-layout">
          <h2>Overview</h2>
          <ul className="statements">
            <li>Advise on Listed Equity Securities and Mutual Funds.</li>
            <li>Clarity on What to Buy, Hold, Reduce or Exit in Existing Portfolio.</li>
            <li>Shaping an Investment Portfolio Around Investor’s Goals &amp; Risk Tolerance.</li>
          </ul>
        </div>
      </section>

      <section className="section lavender">
        <div className="wrap columns-2">
          <div>
            <h2>Suitability</h2>
            <ul className="marked-list">
              {suitability.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div>
            <h2>Eligibility</h2>
            <p>Individuals having:</p>
            <ul className="marked-list">
              {eligibility.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap fee-band">
          <div>
            <h2>Advisory fees</h2>
            <p className="fee-figure">2% per annum</p>
          </div>
          <div>
            <p>
              We charge on an Assets Under Advice (AUA) basis: 2% per annum of the Assets
              on which the Client seeks Advice, plus applicable taxes. We verify AUA using
              the Client’s Demat and Mutual Fund Holdings Statements, if they wish to seek
              the Advice on their existing investments.
            </p>
            <div className="actions">
              <Link className="button button-yellow" href="/fees">Detailed Fees Structure</Link>
              <GetStarted className="button button-outline" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap aside-layout">
          <div>
            <h2>Inclusions</h2>
            <Link className="button button-purple" href="/how-it-works">How We Work</Link>
          </div>
          <RuledList items={inclusions} />
        </div>
      </section>

      <section className="section violet">
        <div className="wrap">
          <div className="split-heading">
            <h2>Investment approach</h2>
            <p>
              We blend several Investment Styles into an Investment Portfolio. Each suits a
              different type of opportunity, and each carries different risks. Risk
              Profiling decides how much weight each Investment Style receives in an
              Investment Portfolio.
            </p>
          </div>
          <div className="columns-2 ruled-columns approaches">
            {approaches.map(({ title, text, risk }) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
                <p className="key-risk"><strong>Key Risk:</strong> {risk}</p>
              </article>
            ))}
          </div>
          <div className="other-situations">
            <h3>Other Situations</h3>
            <p>{otherSituations}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Finding the strategy fit</h2>
          <div aria-label="Finding the strategy fit" className="table-scroll" role="region" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Strategy</th>
                  <th scope="col">Typical Character</th>
                  <th scope="col">Fit</th>
                </tr>
              </thead>
              <tbody>
                {strategyFit.map(([strategy, character, fit]) => (
                  <tr key={strategy}>
                    <th scope="row">{strategy}</th>
                    <td>{character}</td>
                    <td>{fit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <GetStarted className="button button-purple" />
        </div>
      </section>

      <section className="section lavender" id="faqs">
        <div className="wrap aside-layout">
          <h2>FAQs</h2>
          <FaqList items={faqs} openFirst />
        </div>
      </section>
    </>
  );
}
