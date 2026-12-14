import React from "react";
import { useNavigate } from "react-router-dom";
import { PageHero, BlueNotchCard } from "../components/PageShell";

function TermsOfService() {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-slate-900">
      <PageHero
        breadcrumb="Terms of Service"
        title="Terms of "
        highlight="Service"
        subtitle="Effective date: September 2026 — Engineering service agreements, intellectual property ownership, and confidentiality standards."
        scrollTarget="#page-content"
        scrollLabel="Read terms"
      />

      <div id="page-content" className="bg-white py-12 md:py-16">
        <div className="container px-4 mx-auto sm:px-6 lg:px-8 max-w-4xl space-y-8">
          <BlueNotchCard notchLabel="Terms of Service">
            <div className="space-y-9 text-slate-600 text-sm sm:text-[15px] leading-relaxed">
              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">1. Agreement to Terms</h2>
                <p>
                  By accessing services offered by OneTouch Solutions, clients agree to be bound by these Terms of Service and any associated Statement of Work (SOW) or engineering contracts.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">2. Scope of Services</h2>
                <p className="mb-3">
                  OneTouch Solutions delivers software engineering &amp; hardware services including:
                </p>
                <ul className="space-y-1.5 list-disc list-inside text-slate-600">
                  <li>Custom web and cloud software application engineering</li>
                  <li>Native iOS and Android mobile app development</li>
                  <li>Embedded hardware &amp; IoT telemetry systems</li>
                  <li>API microservice integration and DevOps deployment</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">3. Intellectual Property Rights</h2>
                <p>
                  Upon complete receipt of project milestone payments, the client receives full ownership rights to all final custom code deliverables, excluding third-party open-source libraries and OneTouch core utility modules.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">4. Confidentiality &amp; Non-Disclosure</h2>
                <p>
                  Both parties agree to treat all technical specifications, database schemas, and proprietary hardware logic as strictly confidential during and after the project engagement.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">5. Legal Inquiries</h2>
                <div className="p-6 rounded-2xl bg-[#f2f6ff] border border-blue-100 space-y-1.5 text-slate-700">
                  <p><strong className="text-slate-900">Email:</strong> legal@onetouchsolutions.lk</p>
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
                    onClick={() => navigate("/cookie-policy")}
                    className="px-4 py-2 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    Cookie Policy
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

export default TermsOfService;
