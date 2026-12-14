import React from "react";
import { useNavigate } from "react-router-dom";
import { PageHero, BlueNotchCard } from "../components/PageShell";

function LegalPolicy() {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-slate-900">
      <PageHero
        breadcrumb="Legal Policy"
        title="Legal "
        highlight="Policy"
        subtitle="Last updated: September 2026 — Corporate legal notices, intellectual property ownership, regulatory compliance, and governing law for OneTouch Solutions."
        scrollTarget="#page-content"
        scrollLabel="Read policy"
      />

      <div id="page-content" className="bg-white py-12 md:py-16">
        <div className="container px-4 mx-auto sm:px-6 lg:px-8 max-w-4xl space-y-8">
          <BlueNotchCard notchLabel="Legal Policy">
            <div className="space-y-9 text-slate-600 text-sm sm:text-[15px] leading-relaxed">
              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">
                  1. Corporate Entity &amp; Scope
                </h2>
                <p>
                  This Legal Policy governs the use of the OneTouch Solutions website, digital platforms, software products, and hardware engineering services operated by OneTouch Solutions, based in Sri Lanka and serving clients worldwide.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">
                  2. Intellectual Property &amp; Trademarks
                </h2>
                <p>
                  All brand marks, logos, visual designs, source code, technical documentation, and UI/UX assets published on this website are the intellectual property of OneTouch Solutions unless explicitly stated otherwise. Unauthorized reproduction, redistribution, or commercial exploitation without prior written consent is strictly prohibited.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">
                  3. Client Deliverables &amp; Licensing
                </h2>
                <ul className="space-y-2 list-disc list-inside text-slate-600">
                  <li>Custom software and hardware deliverables are governed by each project&apos;s executed Statement of Work (SOW) and Master Services Agreement (MSA).</li>
                  <li>Third-party open-source frameworks and libraries remain subject to their respective permissive or copyleft licenses.</li>
                  <li>All client-specific proprietary data and trade secrets remain strictly confidential under mutual NDA terms.</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">
                  4. Limitation of Liability &amp; Governing Law
                </h2>
                <p>
                  While we engineer all systems to enterprise reliability standards, OneTouch Solutions provides informational website content on an &ldquo;as-is&rdquo; basis. Any legal disputes arising from website usage or service engagements are governed by the applicable laws of Sri Lanka.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">
                  5. Legal &amp; Compliance Contact
                </h2>
                <div className="p-6 rounded-2xl bg-[#f2f6ff] border border-blue-100 space-y-1.5 text-slate-700">
                  <p>
                    <strong className="text-slate-900">Legal Desk:</strong> legal@onetouchsolutions.lk
                  </p>
                  <p>
                    <strong className="text-slate-900">Hotline:</strong> +94 71 469 8430
                  </p>
                  <p>
                    <strong className="text-slate-900">Global Operations:</strong> Based in Sri Lanka — Serving clients worldwide
                  </p>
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
                    onClick={() => navigate("/security-policy")}
                    className="px-4 py-2 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    Security Policy
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/terms-of-service")}
                    className="px-4 py-2 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    Terms of Service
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

export default LegalPolicy;
