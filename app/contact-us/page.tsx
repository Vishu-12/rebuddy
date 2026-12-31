import type { Metadata } from "next";
import { GetStarted, PageHero } from "@/app/components/blocks";
import { firm, whatsappUrl } from "@/app/content";
import image from "../images/arch-target.jpg";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Reach HC Jain Equity Advisory on WhatsApp, by phone or by email.",
};

export default function ContactUsPage() {
  return (
    <>
      <PageHero
        image={image}
        intro="For Queries, Service Information, or General Support, feel free to Get in Touch with Our Team."
        title="Contact us"
      >
        <GetStarted href={whatsappUrl("Hello, I have a query for HC Jain Equity Advisory.")}>
          Ask on WhatsApp
        </GetStarted>
      </PageHero>
      <section className="section">
        <div className="wrap aside-layout">
          <h2>Don’t prefer WhatsApp?</h2>
          <div className="ruled-list">
            <div><h3>Mail us</h3><p><a href={`mailto:${firm.email}`}>{firm.email}</a></p></div>
            <div><h3>Call us</h3><p><a href={firm.phoneHref}>{firm.phone}</a></p></div>
            <div><h3>Our office</h3><p>{firm.address}</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
