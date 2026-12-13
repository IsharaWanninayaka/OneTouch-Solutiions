import React from "react";
import { useNavigate } from "react-router-dom";
import { PageHero, NotchedPanel, BlueNotchCard } from "../components/PageShell";

function LearnMoreAboutUs() {
  const navigate = useNavigate();

  const values = [
    {
      icon: "fas fa-handshake",
      title: "Client Partnership",
      description: "We build long-term enterprise relationships rooted in transparency and execution.",
    },
    {
      icon: "fas fa-lightbulb",
      title: "Pioneering Innovation",
      description: "Continuously leveraging modern frameworks and IoT hardware standards.",
    },
    {
      icon: "fas fa-chart-line",
      title: "Measurable Growth",
      description: "Committed to delivering quantifiable business efficiency and ROI.",
    },
    {
      icon: "fas fa-shield-alt",
      title: "Uncompromising Quality",
      description: "Adhering strictly to security, automated testing, and zero-downtime standards.",
    },
  ];

  const milestones = [
    {
      year: "2022",
      event: "Company Founded",
      description: "Established to deliver high-end digital engineering and custom software.",
    },
    {
      year: "2023",
      event: "Key Milestones",
      description: "Delivered first 10 enterprise platforms across web and mobile ecosystems.",
    },
    {
      year: "2024",
      event: "Engineering Team Expansion",
      description: "Scaled internal full-stack, mobile, and QA engineering talent.",
    },
    {
      year: "2025",
      event: "IoT & Embedded Division",
      description: "Pioneered specialized software + hardware microcontroller integration.",
    },
    {
      year: "2026",
      event: "50+ Global Deployments",
      description: "Successfully shipped over 50 client products across diverse industries.",
    },
  ];

  return (
    <div className="bg-white text-slate-900">
      <PageHero
        breadcrumb="About Us"
        title="Engineering the Next Generation of "
        highlight="Digital Products"
        subtitle="We are a technology development firm engineering web platforms, mobile applications, custom cloud architectures, and embedded IoT hardware systems."
        scrollTarget="#page-content"
        scrollLabel="Our story"
      >
        <div className="pt-6 border-t border-slate-800/70 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl">
          <div>
            <div className="text-2xl sm:text-3xl font-semibold text-white">3+</div>
            <div className="text-xs sm:text-sm text-slate-400 mt-1">Years Experience</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-semibold text-white">50+</div>
            <div className="text-xs sm:text-sm text-slate-400 mt-1">Projects Delivered</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-semibold text-white">98%</div>
            <div className="text-xs sm:text-sm text-slate-400 mt-1">Client Satisfaction</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-semibold text-white">15+</div>
            <div className="text-xs sm:text-sm text-slate-400 mt-1">Tech Team</div>
          </div>
        </div>
      </PageHero>

      <div id="page-content" className="bg-white py-10 md:py-14 space-y-14 md:space-y-20">
        {/* Our Engineering Journey inside signature #f2f6ff notched card */}
        <section className="px-3 sm:px-4">
          <div className="max-w-7xl mx-auto">
            <NotchedPanel tabLabel="Our Story" showBottomNotch>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-6 space-y-6">
                  <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                    Our Engineering <span className="gradient-text font-black">Journey</span>
                  </h2>
                  <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                    Founded with a mission to bridge complex software logic with physical hardware, OneTouch Solutions has grown from a specialized development studio into a full-spectrum digital solution partner.
                  </p>
                  <p className="text-slate-600 text-base leading-relaxed">
                    We combine modern web stacks (React, Next.js, Node.js) with mobile solutions (Flutter) and microcontroller electronics (Embedded C++, MQTT telemetry) to deliver end-to-end reliability.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => navigate("/insights")}
                      className="bg-blue-600 text-white hover:bg-blue-700 px-6 sm:px-7 py-3 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow active:scale-95"
                    >
                      <span>Explore Insights</span>
                      <i className="fas fa-arrow-right text-[11px]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate("/start-project")}
                      className="bg-white border border-blue-600/40 text-slate-900 hover:bg-blue-50 hover:border-blue-600 px-6 sm:px-7 py-3 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 shadow-sm"
                    >
                      Start a Project
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 flex justify-center">
                  <div className="relative w-full max-w-xl rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-xl border border-blue-100 bg-white">
                    <img
                      src="/images/iot.png"
                      alt="IoT Systems"
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-[16/9] object-cover object-center block"
                    />
                    <div className="p-5 sm:p-6 bg-white border-t border-slate-100">
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                        Software + Hardware Integration
                      </span>
                      <p className="text-sm font-bold text-slate-900 mt-1">
                        Real-time device monitoring &amp; enterprise telemetry
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </NotchedPanel>
          </div>
        </section>

        {/* Core Values on crisp white matching Services cards */}
        <section className="container px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Our Core <span className="gradient-text font-black">Principles</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Guided by engineering rigor and long-term client commitment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, idx) => (
              <div key={idx} className="gradient-border-card p-6 rounded-[24px]">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 border border-blue-200/80 flex items-center justify-center mb-4 text-xl">
                  <i className={v.icon} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Milestones inside #f2f6ff notched card */}
        <section className="px-3 sm:px-4">
          <div className="max-w-7xl mx-auto">
            <NotchedPanel tabLabel="Timeline">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
                  Milestones &amp; <span className="gradient-text font-black">History</span>
                </h2>
                <p className="text-slate-600 text-sm sm:text-base">
                  Key progress highlights across our development timeline.
                </p>
              </div>

              <div className="max-w-3xl mx-auto space-y-4">
                {milestones.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-5 sm:p-6 rounded-2xl bg-white border border-blue-100/80 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 hover:border-blue-300 transition-colors"
                  >
                    <span className="self-start sm:self-auto px-4 py-1.5 rounded-full bg-blue-600 text-white text-xs font-bold tracking-wider shadow-sm shrink-0">
                      {m.year}
                    </span>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1">{m.event}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{m.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </NotchedPanel>
          </div>
        </section>

        {/* Bottom CTA inside signature blue-bordered notch card */}
        <section className="container px-4 mx-auto sm:px-6 lg:px-8 max-w-5xl pb-4">
          <BlueNotchCard notchLabel="Work With Us">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-3">
                Ready to Partner with <span className="gradient-text font-black">OneTouch Solutions</span>?
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mb-8">
                Discuss your software or hardware requirements with our technical team today.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => navigate("/start-project")}
                  className="px-8 py-3.5 text-sm font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-500 shadow-lg shadow-blue-600/25 transition-all active:scale-95"
                >
                  Start a Project
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/get-quote")}
                  className="px-8 py-3.5 text-sm font-semibold text-slate-900 bg-white border-2 border-blue-500 rounded-full hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all active:scale-95"
                >
                  Get a Custom Quote
                </button>
              </div>
            </div>
          </BlueNotchCard>
        </section>
      </div>
    </div>
  );
}

export default LearnMoreAboutUs;
