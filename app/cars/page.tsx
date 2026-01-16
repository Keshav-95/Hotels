import type { Metadata } from "next";
import StandardPage from "../components/StandardPage";

export const metadata: Metadata = {
  title: "Cars | Compare Rentals",
  description:
    "Find rental cars with clear pricing and instant redirects to trusted providers.",
  alternates: {
    canonical: "/cars"
  }
};

export default function CarsPage() {
  return (
    <StandardPage
      title="Rental Cars at a Glance"
      description="Compare trusted rental providers with transparent pricing and fast, mobile-first booking flow."
      bullets={[
        "Airport and city pickup options",
        "Partner-backed policies",
        "Built for paid media compliance"
      ]}
    />
  );
}
