import SearchWidget from "./components/SearchWidget";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import TopPromoBar from "./components/TopPromoBar";

const testimonials = [
  {
    name: "Ava Martinez",
    title: "Frequent flyer",
    quote:
      "The price compare view saved me hours. I always feel confident clicking out to the right partner.",
  },
  {
    name: "Daniel Lee",
    title: "Family traveler",
    quote:
      "No hidden fees, no surprises. The clean layout makes it easy to plan flights and hotels together.",
  },
  {
    name: "Priya Shah",
    title: "Remote worker",
    quote:
      "I love that it shows the best options instantly. It feels premium and trustworthy.",
  }
];

export default function HomePage() {
  return (
    <div className="bg-white">
      <TopPromoBar />
      <SiteHeader />
      <main>
        <section className="bg-hero-gradient">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-16 md:py-24">
            <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-500">
                  Smart travel comparison
                </p>
                <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
                  Compare Flights &amp; Hotels in One Search
                </h1>
                <p className="mt-4 text-lg text-slate-600">
                  Instantly compare prices across trusted partners with transparent fees
                  and clean booking flows. No hidden charges — just the best value for
                  every trip.
                </p>
                <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-500">
                  <span className="rounded-full bg-white px-4 py-2 shadow">
                    Partner-ready redirect flow
                  </span>
                  <span className="rounded-full bg-white px-4 py-2 shadow">
                    Fast, mobile-first search
                  </span>
                  <span className="rounded-full bg-white px-4 py-2 shadow">
                    Analytics-friendly setup
                  </span>
                </div>
              </div>
              <div className="rounded-3xl border border-white/60 bg-white/80 p-6 shadow-lg">
                <SearchWidget />
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-100 bg-white">
          <div className="mx-auto w-full max-w-6xl overflow-hidden px-6 py-6">
            <div className="marquee-track flex gap-10 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400 animate-marquee">
              <span>Best Price Guarantee</span>
              <span>·</span>
              <span>No Hidden Fees</span>
              <span>·</span>
              <span>24/7 Support</span>
              <span>·</span>
              <span>Instant Confirmation</span>
              <span>·</span>
              <span>Free Cancellation</span>
              <span>·</span>
              <span>Best Price Guarantee</span>
              <span>·</span>
              <span>No Hidden Fees</span>
              <span>·</span>
              <span>24/7 Support</span>
              <span>·</span>
              <span>Instant Confirmation</span>
              <span>·</span>
              <span>Free Cancellation</span>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6">
            <div className="flex flex-col gap-3">
              <h2 className="text-3xl font-semibold text-slate-900">
                Trusted by 100,000+ travelers
              </h2>
              <p className="text-slate-600">
                Built for travelers who want transparent pricing, fast search results,
                and instant redirects to the best partners.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <article
                  key={testimonial.name}
                  className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">
                        {testimonial.name}
                      </p>
                      <p className="text-xs uppercase tracking-wide text-slate-400">
                        {testimonial.title}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    “{testimonial.quote}”
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
