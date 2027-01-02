"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { firm } from "@/app/content";
import logo from "../logosebi.png";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Fees", href: "/fees" },
  { label: "Our Team", href: "/our-team" },
  { label: "How it Works", href: "/how-it-works" },
  { label: "Investor Charter", href: "/investor-charter" },
  { label: "Complaint Table", href: "/complaint-table" },
];

const disclosures = [
  { label: "Registration Details", href: "/regulatory-disclosures#registration-details" },
  { label: "MITC", href: "/regulatory-disclosures#mitc" },
  { label: "Grievance Redressal", href: "/regulatory-disclosures#grievance-redressal" },
];

const sebiLine = `SEBI Registered Investment Adviser – ${firm.sebi}`;
const bseLine = `BSE Enlistment Number – ${firm.bse}`;

export default function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const current = (href: string) => (pathname === href ? "page" : undefined);

  useEffect(() => {
    const closeMenus = () =>
      headerRef.current
        ?.querySelectorAll("details[open]")
        .forEach((menu) => menu.removeAttribute("open"));

    const onClick = (event: MouseEvent) => {
      const target = event.target as Element;
      // Close after choosing a link, or when clicking outside an open menu.
      if (target.closest("a") || !target.closest(".site-header details")) closeMenus();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenus();
    };

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="wrap header-top">
        <Link className="brand" href="/">
          <Image alt="" className="brand-logo" height={56} preload src={logo} width={56} />
          <span>
            <span className="brand-name">{firm.name}</span>
            <span className="brand-registration">{sebiLine} | {bseLine}</span>
          </span>
        </Link>
        <div className="header-actions">
          <Link aria-current={current("/subscribe-now")} className="button button-yellow" href="/subscribe-now">
            Subscribe Now
          </Link>
          <Link aria-current={current("/contact-us")} className="button button-outline" href="/contact-us">
            Contact Us
          </Link>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Menu">
            <span />
            <span />
          </summary>
          <nav aria-label="Mobile">
            {[...navigation, ...disclosures].map(({ label, href }) => (
              <Link aria-current={current(href)} href={href} key={label}>
                {label}
              </Link>
            ))}
            <Link className="button button-yellow" href="/subscribe-now">
              Subscribe Now
            </Link>
            <Link className="button button-outline" href="/contact-us">
              Contact Us
            </Link>
          </nav>
        </details>
      </div>
      {/* Phones show the registration here; wider screens show it beside the logo. */}
      <p className="registration-strip">
        <span>{sebiLine}</span>
        <span>{bseLine}</span>
      </p>
      <nav aria-label="Main" className="main-nav">
        <div className="wrap main-nav-inner">
          {navigation.map(({ label, href }) => (
            <Link aria-current={current(href)} href={href} key={label}>
              {label}
            </Link>
          ))}
          <details className="disclosure-menu">
            <summary data-current={pathname === "/regulatory-disclosures" || undefined}>
              Regulatory Disclosures
              <svg aria-hidden="true" viewBox="0 0 12 8">
                <path d="m1.5 1.5 4.5 4.5 4.5-4.5" />
              </svg>
            </summary>
            <div>
              {disclosures.map(({ label, href }) => (
                <Link href={href} key={label}>
                  {label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
