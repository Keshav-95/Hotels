import type { Metadata } from "next";
import StandardPage from "../components/StandardPage";

export const metadata: Metadata = {
  title: "Packages | Bundle & Save",
  description:
    "Bundle flights and hotels for smarter package deals with transparent pricing.",
  alternates: {
    canonical: "/packages"
  }
};

export default function PackagesPage() {
  return (
    <StandardPage
      title="Package Deals, Simplified"
      description="Bundle flights, hotels, and more with partner-backed pricing and clean, compliant booking flows."
      bullets={[
        "Flight + hotel bundles",
        "Partner price alerts",
        "Conversion-ready layouts"
      ]}
    />
  );
}
