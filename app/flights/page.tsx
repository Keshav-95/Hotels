import type { Metadata } from "next";
import StandardPage from "../components/StandardPage";

export const metadata: Metadata = {
  title: "Flights | Compare Airfare Deals",
  description:
    "Compare flight prices across trusted partners with transparent fees and instant redirects.",
  alternates: {
    canonical: "/flights"
  }
};

export default function FlightsPage() {
  return (
    <StandardPage
      title="Compare Flights with Confidence"
      description="Search global airlines in seconds and redirect to the partner that fits your itinerary and budget."
      bullets={[
        "Multi-partner fare comparison",
        "Flexible date insights",
        "SEO-ready for flights-to-city pages"
      ]}
    />
  );
}
