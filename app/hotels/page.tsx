import type { Metadata } from "next";
import StandardPage from "../components/StandardPage";

export const metadata: Metadata = {
  title: "Hotels | Compare Stays",
  description:
    "Compare hotel prices, amenities, and flexible policies across top booking partners.",
  alternates: {
    canonical: "/hotels"
  }
};

export default function HotelsPage() {
  return (
    <StandardPage
      title="Hotels that Match Your Travel Style"
      description="Explore curated partner offers with clear policies, flexible cancellation, and instant confirmations."
      bullets={[
        "Filter by budget and amenities",
        "Partner-verified availability",
        "Ready for city and neighborhood SEO"
      ]}
    />
  );
}
