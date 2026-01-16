"use client";

import { useState } from "react";

const tabStyles = (active: boolean) =>
  `rounded-full px-4 py-2 text-sm font-semibold transition ${
    active
      ? "bg-white text-slate-900 shadow"
      : "text-slate-500 hover:text-slate-900"
  }`;

export default function SearchWidget() {
  const [activeTab, setActiveTab] = useState<"Flights" | "Hotels">("Flights");

  return (
    <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-slate-200">
      <div className="flex flex-wrap gap-3 rounded-full bg-slate-100 p-2">
        {["Flights", "Hotels"].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab as "Flights" | "Hotels")}
            className={tabStyles(activeTab === tab)}
            aria-pressed={activeTab === tab}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-[1.2fr_1fr_1fr_auto]">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-600">
          {activeTab === "Flights" ? "From" : "Destination"}
          <input
            type="text"
            placeholder={
              activeTab === "Flights"
                ? "City or airport"
                : "Where are you going?"
            }
            className="h-12 rounded-2xl border border-slate-200 px-4 text-base text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-600">
          {activeTab === "Flights" ? "To" : "Dates"}
          <input
            type="text"
            placeholder={activeTab === "Flights" ? "Destination" : "Jun 15 - Jun 20"}
            className="h-12 rounded-2xl border border-slate-200 px-4 text-base text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-600">
          Travelers
          <input
            type="text"
            placeholder={activeTab === "Flights" ? "2 Adults" : "2 Guests, 1 Room"}
            className="h-12 rounded-2xl border border-slate-200 px-4 text-base text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
        </label>
        <button
          type="button"
          className="mt-6 h-12 rounded-2xl bg-orange-500 px-6 text-base font-semibold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-400"
        >
          Search {activeTab}
        </button>
      </div>
      <p className="mt-4 text-xs text-slate-500">
        Placeholder widget — drop in your partner&apos;s JavaScript snippet here when
        ready.
      </p>
    </div>
  );
}
