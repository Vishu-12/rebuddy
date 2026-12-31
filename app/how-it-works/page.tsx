import type { Metadata } from "next";
import Link from "next/link";
import { GetStarted, PageHero } from "@/app/components/blocks";
import { steps } from "@/app/content";
import image from "../images/arch-stack.jpg";

export const metadata: Metadata = {
  title: "How it Works",
  description:
    "The steps from first contact and risk profiling to written advice, execution and ongoing review.",
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        image={image}
        intro="Nothing is recommended until the agreement is signed and your risk profile is done."
        title="How it works"
      >
        <GetStarted />
      </PageHero>
      <section className="section">
        <div className="wrap">
          <ol className="steps">
            {steps.map(({ title, text }, index) => (
              <li key={title}>
                <span aria-hidden="true">{index + 1}</span>
                <h2>{title}</h2>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="actions">
            <GetStarted />
            <Link className="button button-purple" href="/services">Explore Advisory Service</Link>
          </div>
        </div>
      </section>
    </>
  );
}
