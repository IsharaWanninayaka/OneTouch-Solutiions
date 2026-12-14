import React from "react";
import { useNavigate } from "react-router-dom";
import { PageHero, BlueNotchCard } from "../components/PageShell";

function CookiePolicy() {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-slate-900">
      <PageHero
        breadcrumb="Cookie Policy"
        title="Cookie "
        highlight="Policy"
        subtitle="Last updated: September 2026 — How OneTouch Solutions uses essential telemetry and preference cookies."
        scrollTarget="#page-content"
        scrollLabel="Read policy"
      />

      <div id="page-content" className="bg-white py-12 md:py-16">
        <div className="container px-4 mx-auto sm:px-6 lg:px-8 max-w-4xl space-y-8">
          <BlueNotchCard notchLabel="Cookie Policy">
            <div className="space-y-9 text-slate-600 text-sm sm:text-[15px] leading-relaxed">
              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">1. What Are Cookies?</h2>
                <p>
                  Cookies are small telemetry text files saved on your device when visiting OneTouch Solutions. They enable secure session persistence, performance analytics, and preference retention.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">2. Categorization of Cookies Used</h2>
                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-[#f2f6ff] border border-blue-100">
                    <h3 className="text-base font-bold text-blue-700 mb-1">
                      Essential Telemetry Cookies
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm">
                      Required for basic site navigation, form security tokens, and consent tracking.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-[#f2f6ff] border border-blue-100">
                    <h3 className="text-base font-bold text-blue-700 mb-1">
                      Analytics &amp; Performance
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm">
                      Measures page load metrics, session durations, and interface optimization opportunities.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">3. Direct Contact</h2>
                <div className="p-6 rounded-2xl bg-[#f2f6ff] border border-blue-100 space-y-1.5 text-slate-700">
                  <p><strong className="text-slate-900">Email:</strong> privacy@onetouchsolutions.lk</p>
                  <p><strong className="text-slate-900">Hotline:</strong> +94 71 469 8430</p>
                  <p><strong className="text-slate-900">Global Operations:</strong> Based in Sri Lanka — Serving clients worldwide</p>
                </div>
              </section>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => navigate("/privacy-policy")}
                    className="px-4 py-2 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    Privacy Policy
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/terms-of-service")}
                    className="px-4 py-2 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    Terms of Service
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="px-5 py-2 rounded-full text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 transition-colors"
                >
                  Back to Home
                </button>
              </div>
            </div>
          </BlueNotchCard>
        </div>
      </div>
    </div>
  );
}

export default CookiePolicy;
