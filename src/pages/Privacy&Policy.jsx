import React from "react";
import { useNavigate } from "react-router-dom";
import { PageHero, BlueNotchCard } from "../components/PageShell";

function PrivacyPolicy() {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-slate-900">
      <PageHero
        breadcrumb="Privacy Policy"
        title="Privacy "
        highlight="Policy"
        subtitle="Last updated: September 2026 — How OneTouch Solutions collects, safeguards, and handles your personal and project information."
        scrollTarget="#page-content"
        scrollLabel="Read policy"
      />

      <div id="page-content" className="bg-white py-12 md:py-16">
        <div className="container px-4 mx-auto sm:px-6 lg:px-8 max-w-4xl space-y-8">
          <BlueNotchCard notchLabel="Privacy Policy">
            <div className="space-y-9 text-slate-600 text-sm sm:text-[15px] leading-relaxed">
              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">1. Introduction</h2>
                <p>
                  Welcome to OneTouch Solutions ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and engage our software and hardware engineering services.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">2. Information We Collect</h2>
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-600">
                  Personal Information
                </h3>
                <ul className="mb-4 space-y-1.5 list-disc list-inside text-slate-600">
                  <li>Name, professional email address, phone number, and organization</li>
                  <li>Project scope specifications and hardware telemetry requirements</li>
                  <li>Communication history and preferences</li>
                </ul>
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-600">
                  Automatically Collected Data
                </h3>
                <ul className="space-y-1.5 list-disc list-inside text-slate-600">
                  <li>IP address, browser specification, and OS metrics</li>
                  <li>Session duration and telemetry navigation</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">3. How We Use Your Information</h2>
                <ul className="space-y-1.5 list-disc list-inside text-slate-600">
                  <li>To evaluate project specifications and issue architectural quotes</li>
                  <li>To execute custom software and hardware engineering contracts</li>
                  <li>To maintain cloud infrastructure security and prevent data fraud</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">4. Data Security &amp; Storage</h2>
                <p>
                  We implement industry-standard encryption protocols (TLS/SSL) for all data transmissions, role-based access restrictions, and routine security audits to protect client intellectual property.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">5. Contact Our Privacy Lead</h2>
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

export default PrivacyPolicy;
