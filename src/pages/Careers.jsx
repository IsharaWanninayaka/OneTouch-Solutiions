import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHero, NotchedPanel, BlueNotchCard } from "../components/PageShell";

const OPEN_ROLES = [
  {
    id: "fullstack-engineer",
    title: "Senior Full-Stack Engineer",
    department: "Web & Cloud",
    type: "Full-Time",
    location: "Katunayaka / Hybrid",
    stack: ["React", "Next.js", "Node.js", "PostgreSQL"],
    summary:
      "Architect and ship high-concurrency SaaS platforms, REST/GraphQL APIs, and enterprise dashboards with clean TypeScript and automated testing.",
  },
  {
    id: "mobile-developer",
    title: "Mobile App Engineer (Flutter)",
    department: "Mobile Systems",
    type: "Full-Time",
    location: "Katunayaka / Hybrid",
    stack: ["Flutter", "Dart", "Firebase", "REST APIs"],
    summary:
      "Build fluid 60fps iOS and Android applications with offline-first sync, push telemetry, and intuitive mobile UX.",
  },
  {
    id: "iot-engineer",
    title: "Embedded & IoT Systems Engineer",
    department: "Hardware + IoT",
    type: "Full-Time",
    location: "Katunayaka (On-Site)",
    stack: ["ESP32", "Embedded C++", "MQTT", "PCB Design"],
    summary:
      "Develop reliable microcontroller firmware, sensor telemetry pipelines, and OTA update workflows bridging hardware and cloud.",
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX & Product Designer",
    department: "Design Studio",
    type: "Full-Time / Contract",
    location: "Remote / Hybrid",
    stack: ["Figma", "Design Systems", "Prototyping"],
    summary:
      "Craft crisp, conversion-focused interfaces and responsive design systems across web platforms, mobile apps, and enterprise portals.",
  },
];

const PERKS = [
  {
    icon: "fas fa-laptop-code",
    title: "100% In-House Engineering",
    desc: "Work directly alongside senior architects on real production systems—never outsourced.",
  },
  {
    icon: "fas fa-clock",
    title: "Flexible Hybrid Culture",
    desc: "Outcome-driven sprints with flexible hours and deep-work focus blocks.",
  },
  {
    icon: "fas fa-microchip",
    title: "Hardware & Cloud Lab",
    desc: "Hands-on access to IoT prototyping rigs, cloud sandboxes, and modern tooling.",
  },
  {
    icon: "fas fa-chart-line",
    title: "Rapid Career Growth",
    desc: "Clear technical progression paths, mentorship, and architecture ownership from day one.",
  },
];

function Careers() {
  const navigate = useNavigate();
  const [selectedDept, setSelectedDept] = useState("All");

  const departments = ["All", "Web & Cloud", "Mobile Systems", "Hardware + IoT", "Design Studio"];
  const visibleRoles =
    selectedDept === "All"
      ? OPEN_ROLES
      : OPEN_ROLES.filter((r) => r.department === selectedDept);

  return (
    <div className="bg-white text-slate-900">
      <PageHero
        breadcrumb="Careers"
        title="Build the Future With "
        highlight="OneTouch"
        subtitle="Join our in-house engineering and design teams crafting high-performance software, AI tools, and connected IoT systems."
        scrollTarget="#page-content"
        scrollLabel="View openings"
      />

      <div id="page-content" className="bg-white py-10 md:py-14 space-y-14 md:space-y-20">
        {/* Culture & Benefits */}
        <section className="container px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Why Engineer at <span className="gradient-text font-black">OneTouch</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              We value ownership, clean architecture, and shipping products that make a measurable impact.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {PERKS.map((perk) => (
              <div key={perk.title} className="gradient-border-card p-6 rounded-[24px]">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 border border-blue-200/80 flex items-center justify-center mb-4 text-lg">
                  <i className={perk.icon} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{perk.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{perk.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Open Positions */}
        <section className="px-3 sm:px-4">
          <div className="max-w-7xl mx-auto">
            <NotchedPanel tabLabel="Open Positions">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
                <div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                    Current <span className="text-blue-600">Openings</span>
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                    Explore roles across our software, mobile, IoT hardware, and product design teams.
                  </p>
                </div>

                {/* Department Filter */}
                <div className="flex items-center gap-2 overflow-x-auto sm:overflow-visible sm:flex-wrap pb-1 sm:pb-0 no-scrollbar">
                  {departments.map((dept) => {
                    const active = selectedDept === dept;
                    return (
                      <button
                        key={dept}
                        type="button"
                        onClick={() => setSelectedDept(dept)}
                        className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all active:scale-95 ${
                          active
                            ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                            : "bg-white text-slate-700 border border-slate-200 hover:border-blue-500/40 hover:text-blue-600"
                        }`}
                      >
                        {dept}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4">
                {visibleRoles.map((role) => (
                  <div
                    key={role.id}
                    className="p-5 sm:p-7 rounded-[24px] bg-white border border-slate-200/80 hover:border-blue-400/70 shadow-sm hover:shadow-md transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                  >
                    <div className="space-y-2.5 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                        <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                          {role.department}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                          {role.type}
                        </span>
                        <span className="text-slate-500 inline-flex items-center gap-1.5">
                          <i className="fas fa-map-marker-alt text-blue-600 text-[11px]" />
                          {role.location}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-slate-900">{role.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{role.summary}</p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {role.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="shrink-0">
                      <a
                        href={`mailto:careers@onetouchsolutions.lk?subject=${encodeURIComponent(
                          `Application: ${role.title}`
                        )}`}
                        className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-600/20 transition-all active:scale-95"
                      >
                        <span>Apply via Email</span>
                        <i className="fas fa-arrow-right text-[11px]" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </NotchedPanel>
          </div>
        </section>

        {/* General Application CTA */}
        <section className="container px-4 mx-auto sm:px-6 lg:px-8 max-w-5xl pb-4">
          <BlueNotchCard notchLabel="Join Our Team">
            <div className="pt-2 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
                  Don&apos;t see your exact role?
                </h2>
                <p className="text-sm sm:text-base text-slate-600">
                  Send your portfolio or GitHub profile to{" "}
                  <a
                    href="mailto:careers@onetouchsolutions.lk"
                    className="text-blue-600 font-semibold hover:underline"
                  >
                    careers@onetouchsolutions.lk
                  </a>{" "}
                  — we&apos;re always excited to meet talented engineers.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <a
                  href="mailto:careers@onetouchsolutions.lk?subject=General%20Engineering%20Application"
                  className="px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-600/20 transition-all text-center active:scale-95"
                >
                  Send Your CV
                </a>
                <button
                  type="button"
                  onClick={() => navigate("/more-about")}
                  className="px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-slate-900 bg-white border border-blue-600/40 hover:bg-blue-50 transition-all active:scale-95"
                >
                  About OneTouch
                </button>
              </div>
            </div>
          </BlueNotchCard>
        </section>
      </div>
    </div>
  );
}

export default Careers;
