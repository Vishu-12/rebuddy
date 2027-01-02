import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqList, GetStarted, LineIcon, PageHero, RuledList } from "@/app/components/blocks";
import {
  approaches,
  eligibility,
  faqs,
  inclusions,
  otherSituations,
  strategyFit,
  suitability,
} from "@/app/content";
import analysis from "../images/arch-analysis.jpg";
import image from "../images/arch-balance.jpg";
import coins from "../images/arch-coins.jpg";
import target from "../images/arch-target.jpg";

const overview = [
  {
    text: "Advise on Listed Equity Securities and Mutual Funds.",
    icon: <path d="M6 3v3M6 15v4M4 6h4v9H4zM12 6v4M12 17v4M10 10h4v7h-4zM18 2v3M18 13v4M16 5h4v8h-4z" />,
  },
  {
    text: "Clarity on What to Buy, Hold, Reduce or Exit in Existing Portfolio.",
    icon: <path d="m3 6 1.5 1.5L7.5 4.5M3 12.5 4.5 14l3-3M3 19l1.5 1.5 3-3M11 6h10M11 12.5h10M11 19h10" />,
  },
  {
    text: "Shaping an Investment Portfolio Around Investor’s Goals & Risk Tolerance.",
    icon: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  },
];

// One icon per entry, in the same order as the content.
const inclusionIcons = [
  <><path d="M3 17a9 9 0 0 1 18 0" /><path d="m12 17 4-6M3 17h2M19 17h2M12 8v2" /></>,
  <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5M8 12.5v-2M10.5 12.5v-4M13 12.5V10" /></>,
  <><path d="M14 3H5v18h14V8zM14 3v5h5" /><path d="m8.5 14.5 2.5 2.5 4.5-5" /></>,
  <><path d="M11 4a8.5 8.5 0 1 0 9 9h-9z" /><path d="M15 2.5A7 7 0 0 1 21.5 9H15z" /></>,
  <><path d="M3 3v18h18M6.5 16l4-5 3.5 3 6-8M20 10V6h-4" /></>,
  <><path d="M4 8h16M16 4l4 4-4 4M20 16H4M8 12l-4 4 4 4" /></>,
  <><path d="M3 4h18v13h-9l-5 4v-4H3z" /><path d="M10 8.7a2 2 0 1 1 2.8 1.8c-.5.3-.8.6-.8 1.2M12 13.8v.2" /></>,
];

const approachIcons = [
  <><path d="M12 21v-9M12 14C12 9.5 9 7 4 7c0 4.5 3 7 8 7zM12 11c0-4.5 3-7 8-7 0 4.5-3 7-8 7z" /></>,
  <><path d="M3 3h8.5L21 12.5 12.5 21 3 11.5z" /><circle cx="7.5" cy="7.5" r="1.5" /></>,
  <><path d="M9 17.5c0-2.5-3-3.5-3-7.5a6 6 0 0 1 12 0c0 4-3 5-3 7.5zM9.5 21h5" /></>,
  <><path d="M20 20v-8a6.5 6.5 0 0 0-13 0v5M3 13l4 4 4-4" /></>,
  <><path d="M8 21V4M4 8l4-4 4 4M16 3v17M12 16l4 4 4-4" /></>,
  <><path d="M3 9l9-6 9 6zM5 9v9M9.7 9v9M14.3 9v9M19 9v9M3 21h18M4 18h16" /></>,
];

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
        <div className="wrap overview">
          <div>
            <h2>Overview</h2>
            <ul className="statements">
              {overview.map(({ text, icon }) => (
                <li key={text}><LineIcon>{icon}</LineIcon>{text}</li>
              ))}
            </ul>
          </div>
          <Image alt="" className="arch-image" sizes="340px" src={target} />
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
          <Image alt="" className="arch-image" sizes="250px" src={coins} />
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
          <div className="inclusions-aside">
            <h2>Inclusions</h2>
            <Link className="button button-purple" href="/how-it-works">How We Work</Link>
            <Image alt="" className="arch-image" sizes="300px" src={analysis} />
          </div>
          <RuledList icons={inclusionIcons} items={inclusions} />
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
          <div className="approaches">
            {approaches.map(({ title, text, risk }, index) => (
              <article key={title}>
                <header>
                  <span className="approach-arch"><LineIcon>{approachIcons[index]}</LineIcon></span>
                  <h3>{title}</h3>
                </header>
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
