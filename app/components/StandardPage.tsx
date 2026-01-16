import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import TopPromoBar from "./TopPromoBar";

type StandardPageProps = {
  title: string;
  description: string;
  bullets: string[];
};

export default function StandardPage({
  title,
  description,
  bullets
}: StandardPageProps) {
  return (
    <div className="bg-white">
      <TopPromoBar />
      <SiteHeader />
      <main>
        <section className="bg-hero-gradient">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-16 md:py-24">
            <h1 className="text-4xl font-semibold text-slate-900 md:text-5xl">
              {title}
            </h1>
            <p className="text-lg text-slate-600">{description}</p>
            <div className="grid gap-4 md:grid-cols-3">
              {bullets.map((item) => (
                <div
                  key={item}
                  className="rounded-3xl border border-white/60 bg-white/80 p-5 text-sm font-medium text-slate-600 shadow"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
