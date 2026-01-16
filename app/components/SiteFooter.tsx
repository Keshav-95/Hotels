export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-12 text-sm text-slate-600">
        <div className="flex flex-col gap-2">
          <span className="text-base font-semibold text-slate-900">Ramperdio-style</span>
          <p>
            We compare travel prices and redirect you to our trusted partners for booking.
            We may earn an affiliate commission at no extra cost to you. Availability,
            pricing, and policies are provided by partners and may change without notice.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-xs uppercase tracking-wide text-slate-500">
          <span>Affiliate disclosure</span>
          <span>Privacy-first tracking ready</span>
          <span>No hidden fees</span>
          <span>SEO-ready city pages</span>
        </div>
      </div>
    </footer>
  );
}
