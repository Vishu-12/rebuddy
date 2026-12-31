import type { Metadata } from "next";
import { GetStarted, PageHero } from "@/app/components/blocks";
import { whatsappUrl } from "@/app/content";
import image from "../images/arch-analysis.jpg";

export const metadata: Metadata = {
  title: "Subscribe Now",
  description: "Talk to our team before subscribing to the Investment Advisory Service.",
};

export default function SubscribeNowPage() {
  return (
    <>
      <PageHero
        image={image}
        intro="Before taking a Subscription for our Investment Advisory Service, having a discussion with our Team is an important step. It helps to develop an understanding between our Team and the Client."
        title="Subscribe now"
      >
        <GetStarted href={whatsappUrl("Hello, I would like to discuss the Investment Advisory Service.")}>
          Get in Touch with Our Team
        </GetStarted>
      </PageHero>
      <section className="section">
        <div className="wrap aside-layout">
          <h2>Ready to subscribe?</h2>
          <div className="prose">
            <p>Already had a Discussion with the Team; Understood the Service; Want to Subscribe?</p>
            {/* TODO: turn this into a link to the Client Onboarding Module once it exists. */}
            <button aria-describedby="subscription-status" className="button button-purple" disabled type="button">
              Buy Subscription
            </button>
            <p className="fine-print" id="subscription-status">
              Online subscription is not open yet. Please message our Team to subscribe.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
