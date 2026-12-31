import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/app/components/blocks";
import { founders } from "@/app/content";
import image from "../images/arch-target.jpg";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet Rajat Jain and Niraj Jain, founders of HC Jain Equity Advisory.",
};

export default function OurTeamPage() {
  return (
    <>
      <PageHero
        image={image}
        intro="Rajat Jain & Niraj Jain lead the HC Jain Equity Advisory team. Together, the Founders bring 8+ Years of hands-on Personal Investing and Trading experience."
        title="Meet the founders"
      />
      <section className="section">
        <div className="wrap founders">
          {founders.map((founder) => (
            <article key={founder.name}>
              <span aria-hidden="true" className="founder-portrait">{founder.initials}</span>
              <h2>{founder.name}</h2>
              <dl>
                <dt>Qualifications</dt>
                <dd>{founder.qualifications}</dd>
                <dt>Certifications</dt>
                <dd><ul>{founder.certifications.map((item) => <li key={item}>{item}</li>)}</ul></dd>
                <dt>Current Work Profile</dt>
                <dd><ul>{founder.work.map((item) => <li key={item}>{item}</li>)}</ul></dd>
                <dt>Specialisation</dt>
                <dd>{founder.specialisation}</dd>
                <dt>Past Experience/Work</dt>
                <dd><ul>{founder.past.map((item) => <li key={item}>{item}</li>)}</ul></dd>
              </dl>
            </article>
          ))}
        </div>
      </section>
      <section className="section lavender">
        <div className="wrap aside-layout">
          <h2>Named for their father</h2>
          <div className="prose">
            <p>
              The Founders have spent a couple of years simplifying equity investing concepts
              for a wide retail audience through education-focused content. Their passion for
              equities was rooted years back and it inspired them to start advising on wealth
              management and equity investments for their family, friends and acquaintances,
              which eventually gave rise to HC JAIN EQUITY ADVISORY.
            </p>
            <p>
              The founders have, in fact, named the firm in the name of their beloved father
              HARISH CHAND JAIN, who had left for heavenly abode at an early age. They intend
              to keep their father’s name alive for generations to come.
            </p>
            <Link className="button button-purple" href="/services">Explore Advisory Service</Link>
          </div>
        </div>
      </section>
    </>
  );
}
