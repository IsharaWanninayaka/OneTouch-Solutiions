import React from "react";
import { useNavigate } from "react-router-dom";
import { NotchedPanel, BlueNotchCard } from "../components/PageShell";

const reasons = [
  {
    icon: "fa-microchip",
    title: "Software + Hardware, End to End",
    text: "From web and mobile apps to NodeMCU-based IoT devices, one team designs, builds and connects every layer.",
  },
  {
    icon: "fa-mobile-screen",
    title: "Mobile-First Expertise",
    text: "Cross-platform Flutter apps with offline syncing, push notifications and smooth, native-feeling performance.",
  },
  {
    icon: "fa-location-crosshairs",
    title: "Real-Time Systems",
    text: "Live GPS tracking, fleet dispatch and instant synchronization built for operations that cannot wait.",
  },
  {
    icon: "fa-shield-halved",
    title: "Secure & Reliable",
    text: "Encrypted flows, clean architecture and monitoring that keep platforms running at 99.9% uptime.",
  },
  {
    icon: "fa-comments",
    title: "Transparent Process",
    text: "Clear timelines, regular demos and direct access to the engineers building your product.",
  },
  {
    icon: "fa-headset",
    title: "Support After Launch",
    text: "Maintenance, updates and fast responses so your product keeps improving long after release.",
  },
];

const stats = [
  { value: "50+", label: "Shipped Systems", icon: "fa-rocket" },
  { value: "99.9%", label: "Uptime SLA", icon: "fa-server" },
  { value: "10,000+", label: "Active App Users", icon: "fa-users" },
  { value: "4", label: "Core Domains", icon: "fa-layer-group" },
];

/**
 * Drop-in replacement for the old Portfolio section on the Company page.
 * Matches ViewOurWork: PageShell components, gradient-border-card, blue/slate palette.
 */
function CompanyHighlights() {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-slate-900 py-10 md:py-14 space-y-14">
      {/* ───────────── Why Choose Us ───────────── */}
      <section className="px-3 sm:px-4">
        <div className="max-w-7xl mx-auto">
          <NotchedPanel tabLabel="Why Choose Us">
            <div className="max-w-2xl mx-auto mb-10 text-center">
              <h2 className="mb-3 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
                Engineering you can <span className="text-blue-600">rely on</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                The strengths that help our clients launch faster and scale with confidence.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {reasons.map((r) => (
                <div
                  key={r.title}
                  className="gradient-border-card rounded-[28px] p-6 group bg-white"
                >
                  <div className="flex items-center justify-center w-12 h-12 mb-5 text-blue-600 transition-colors duration-300 rounded-2xl bg-blue-50 group-hover:bg-blue-600 group-hover:text-white">
                    <i className={`fas ${r.icon}`} />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                    {r.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">{r.text}</p>
                </div>
              ))}
            </div>
          </NotchedPanel>
        </div>
      </section>

      {/* ───────────── By the Numbers ───────────── */}
      <section className="container px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
        <BlueNotchCard notchLabel="By the Numbers">
          <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center">
                <div className="flex items-center justify-center w-12 h-12 mb-4 text-blue-600 rounded-2xl bg-blue-50">
                  <i className={`fas ${s.icon}`} />
                </div>
                <div className="mb-1 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
                  {s.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-600">{s.label}</div>
              </div>
            ))}
          </div>
        </BlueNotchCard>
      </section>

      {/* ───────────── CTA ───────────── */}
      <section className="px-3 sm:px-4 pb-2">
        <div className="max-w-7xl mx-auto">
          <NotchedPanel tabLabel="Next Step">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <h2 className="mb-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  Ready to build something great?
                </h2>
                <p className="text-sm sm:text-base text-slate-600">
                  Share your goals with our engineers and get a tailored architecture plan and timeline.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => navigate("/start-project")}
                  className="px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-600/20 transition-all active:scale-95"
                >
                  Start a Project
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/get-quote")}
                  className="px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-slate-900 bg-white border border-blue-600/40 hover:bg-blue-50 hover:border-blue-600 transition-all active:scale-95"
                >
                  Get a Quote
                </button>
              </div>
            </div>
          </NotchedPanel>
        </div>
      </section>
    </div>
  );
}

export default CompanyHighlights;