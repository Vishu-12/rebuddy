import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { getStartedUrl, type Entry } from "@/app/content";

export function GetStarted({
  children = "Get Started",
  className = "button button-yellow",
  href = getStartedUrl,
}: {
  children?: ReactNode;
  className?: string;
  href?: string;
}) {
  return (
    <a className={className} href={href} rel="noreferrer" target="_blank">
      {children}
    </a>
  );
}

export function PageHero({
  title,
  intro,
  image,
  children,
}: {
  title: string;
  intro?: ReactNode;
  image: StaticImageData;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="wrap page-hero-inner">
        <div>
          <h1>{title}</h1>
          {intro && <p className="lead">{intro}</p>}
          {children && <div className="actions">{children}</div>}
        </div>
        <Image alt="" className="arch-image" preload sizes="290px" src={image} />
      </div>
    </section>
  );
}

/** Title and text side by side, separated by gold rules. */
export function RuledList({ items }: { items: Entry[] }) {
  return (
    <div className="ruled-list">
      {items.map(({ title, text }) => (
        <div key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

export function FaqList({ items, openFirst = false }: { items: Entry[]; openFirst?: boolean }) {
  return (
    <div className="faq-list">
      {items.map(({ title, text }, index) => (
        <details key={title} open={openFirst && index === 0}>
          <summary>{title}</summary>
          <p>{text}</p>
          {title === "How are the Fees Calculated?" && (
            <Link href="/fees">Understand the fees structure in detail</Link>
          )}
        </details>
      ))}
    </div>
  );
}
