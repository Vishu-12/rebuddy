import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaqList, GetStarted } from "@/app/components/blocks";
import { ComplaintTable, InvestorCharter, RegulatoryDisclosures } from "@/app/components/compliance";
import PrincipleList from "@/app/components/principle-list";
import ContactForm from "@/app/contact-form";
import { faqs, firm, founders, limitations, reasons } from "@/app/content";
import InflationCalculator from "@/app/inflation-calculator";
import balance from "./images/arch-balance.jpg";
import target from "./images/arch-target.jpg";
import analysis from "./images/arch-analysis.jpg";
import coins from "./images/arch-coins.jpg";
import heroCandles from "./images/hero-candles.jpg";
import marketPhone from "./images/market-phone.webp";

const whatWeDo = [
  {
    title: "Fee-only adviser",
    text: "We are a SEBI Registered, Fee-Only Investment Adviser.",
    image: coins,
  },
  {
    title: "Clear advice",
    text: "We Advise Clearly: What to Buy, Hold, Reduce or Exit in Listed Equities & Mutual Funds.",
    image: balance,
  },
  {
    title: "Your goals first",
    text: "Every Recommendation Starts with Client’s Goals and Risk Tolerance.",
    image: target,
  },
  {
    title: "Reasons explained",
    text: "We Analyse the Stock/Fund; Client Gets Advice That Is Reasoned and Explained.",
    image: analysis,
  },
];

// One icon per reason, in the same order as the content.
const reasonIcons = [
  <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  <><path d="M4 7h8M18 7h2M4 17h2M12 17h8" /><circle cx="15" cy="7" r="3" /><circle cx="9" cy="17" r="3" /></>,
  <><circle cx="12" cy="7.5" r="4" /><path d="M4 21v-1a8 8 0 0 1 16 0v1" /></>,
  <><path d="m6 18 12-12" /><circle cx="7.5" cy="7.5" r="3" /><circle cx="16.5" cy="16.5" r="3" /></>,
  <><path d="M14 3H5v18h14V8zM14 3v5h5" /><path d="M8.5 12h7M8.5 16.5c1.5-2 2.5-2 3 0s1.5 1 3.5-.5" /></>,
];

const promise =
  "You pay us a fee, and nobody else pays us anything. No commission, no product to push, no promise of returns.";

const homeFaqs = [
  "What Returns can be Expected?",
  "Is it a Trading Service?",
  "Is there a Free Trial or Free Stock Recommendation?",
  "Does the Client Transfer Investible Funds to the Bank Account of HC Jain Equity Advisory?",
].flatMap((question) => faqs.filter(({ title }) => title === question));

export default function Home() {
  return (
    <>
      <section className="hero">
        <Image alt="" className="hero-image" fetchPriority="high" preload sizes="(max-width: 760px) 200vw, 100vw" src={heroCandles} />
        <div className="wrap hero-copy">
          <p className="hero-status">SEBI Registered, Fee-Only Investment Adviser</p>
          <h1>Personalised investment advice, built around client’s risk profile</h1>
          <p className="lead">
            No Intraday Calls. No Stock Tips.<br />No Get-Rich-Quick Promises.
          </p>
          <div className="actions">
            <Link className="button button-yellow" href="/services">Explore Advisory Service</Link>
            <GetStarted className="text-link" />
          </div>
        </div>
      </section>

      <section className="section dark difference">
        <div className="wrap split-heading">
          <h2>What difference<br />can we create?</h2>
          <p>
            Markets do not reward activity; but reward decisions that are researched,
            sized correctly and stayed with through noise. Most investors lose money not
            because they lack information, but because they lack a process. We, as an
            Investment Adviser supply that process.
          </p>
        </div>
        <PrincipleList />
        <div className="wrap"><GetStarted /></div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>What we do?</h2>
          <div className="arch-grid">
            {whatWeDo.map(({ title, text, image }) => (
              <article key={title}>
                <Image alt="" className="arch-image" sizes="(max-width: 760px) 45vw, 290px" src={image} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <Link className="button button-purple" href="/services">Explore Advisory Service</Link>
        </div>
      </section>

      <section className="section lavender">
        <div className="wrap">
          <p className="promise">
            {promise.split(" ").map((word, index) => (
              <span key={index} style={{ "--word": index } as CSSProperties}>{word} </span>
            ))}
          </p>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap"><InflationCalculator /></div>
      </section>

      <section className="section lavender">
        <div className="wrap">
          <h2>Where we lag?</h2>
          <div className="columns-2 ruled-columns">
            {limitations.map(({ title, text }) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap reasons">
          <div className="reasons-arch">
            <h2>Why prefer us?</h2>
            <GetStarted />
            <Image alt="" sizes="(max-width: 1100px) 480px, 440px" src={marketPhone} />
          </div>
          <ul>
            {reasons.map(({ title, text }, index) => (
              <li key={title}>
                <svg aria-hidden="true" viewBox="0 0 24 24">{reasonIcons[index]}</svg>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section violet">
        <div className="wrap team-layout">
          <div aria-hidden="true" className="portraits">
            {founders.map(({ initials }) => <span key={initials}>{initials}</span>)}
          </div>
          <div>
            <h2>You always know<br />who is advising you</h2>
            <p>
              Rajat Jain &amp; Niraj Jain lead the HC Jain Equity Advisory team. Together,
              the Founders bring 8+ Years of hands-on Personal Investing and Trading
              experience.
            </p>
            <div className="team-facts">
              {founders.map(({ name, qualifications, specialisation }) => (
                <div key={name}>
                  <h3>{name}</h3>
                  <dl>
                    <dt>Qualifications</dt>
                    <dd>{qualifications}</dd>
                    <dt>Specialisation</dt>
                    <dd>{specialisation}</dd>
                  </dl>
                </div>
              ))}
            </div>
            <Link className="text-link" href="/our-team">Meet the Founders</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split-heading">
            <h2>One clear fee, agreed<br />before we begin</h2>
            <p>
              There are no hidden charges or commissions. Also, there is no Profit/Loss
              sharing.
            </p>
          </div>
          <div className="fee-cards">
            <article className="dark">
              <h3>Assets under advice</h3>
              <p className="fee-figure">2% per year</p>
              <p>Of the Assets on which the Client seeks Advice, plus applicable taxes.</p>
              <Link className="button button-yellow" href="/subscribe-now">Subscribe Now</Link>
            </article>
            <article>
              <h3>Minimum to begin</h3>
              <p className="fee-figure">₹18 lakhs</p>
              <p>Free investible corpus, existing portfolio, or the two together.</p>
              <Link className="button button-purple" href="/fees">Detailed Fees Structure</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section lavender">
        <div className="wrap aside-layout">
          <div>
            <h2>Questions<br />people ask first</h2>
            <Link className="document-link" href="/services#faqs">Read all the FAQs</Link>
          </div>
          <FaqList items={homeFaqs} openFirst />
        </div>
      </section>

      <section className="section violet">
        <div className="wrap contact-layout">
          <div>
            <h2>Begin with a private conversation</h2>
            <p>
              Leave your details and we will call you to arrange a time. Please don’t send
              PAN, bank or login details here.
            </p>
            <address>
              <a href={firm.phoneHref}>{firm.phone}</a>
              <a href={`mailto:${firm.email}`}>{firm.email}</a>
              <span>{firm.address}</span>
            </address>
          </div>
          <ContactForm />
        </div>
      </section>

      <div className="section">
        <div className="wrap compliance">
          <InvestorCharter />
          <ComplaintTable />
          <RegulatoryDisclosures />
        </div>
      </div>
    </>
  );
}
