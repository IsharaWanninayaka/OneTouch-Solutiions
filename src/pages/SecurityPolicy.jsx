import React from "react";
import { useNavigate } from "react-router-dom";
import { PageHero, BlueNotchCard } from "../components/PageShell";

function SecurityPolicy() {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-slate-900">
      <PageHero
        breadcrumb="Security Policy"
        title="Security "
        highlight="Policy"
        subtitle="Last updated: September 2026 — Our enterprise security standards, encryption practices, infrastructure hardening, and vulnerability disclosure protocols."
        scrollTarget="#page-content"
        scrollLabel="Read policy"
      />

      <div id="page-content" className="bg-white py-12 md:py-16">
        <div className="container px-4 mx-auto sm:px-6 lg:px-8 max-w-4xl space-y-8">
          <BlueNotchCard notchLabel="Security Policy">
            <div className="space-y-9 text-slate-600 text-sm sm:text-[15px] leading-relaxed">
              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">
                  1. Security Commitment
                </h2>
                <p>
                  At OneTouch Solutions, security is engineered into every layer of our software platforms, cloud architectures, and IoT hardware ecosystems. We follow industry-recognized best practices to safeguard client intellectual property, production workloads, and user data.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">
                  2. Data Encryption &amp; Access Controls
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-[#f2f6ff] border border-blue-100">
                    <h3 className="text-base font-bold text-blue-700 mb-1.5">
                      Transport &amp; Storage Encryption
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      All data in transit is protected with TLS 1.2/1.3 encryption, and sensitive records at rest are secured using strong AES-256 encryption standards.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-[#f2f6ff] border border-blue-100">
                    <h3 className="text-base font-bold text-blue-700 mb-1.5">
                      Zero-Trust &amp; Least Privilege
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      Internal systems and client environments enforce role-based access control (RBAC), multi-factor authentication (MFA), and strict environment isolation.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">
                  3. Application &amp; IoT Engineering Standards
                </h2>
                <ul className="space-y-2 list-disc list-inside text-slate-600">
                  <li>OWASP Top 10 security validation across web, API, and mobile builds</li>
                  <li>Automated dependency auditing, static code checks, and peer code reviews</li>
                  <li>Encrypted MQTT/TLS device authentication and signed firmware updates for IoT deployments</li>
                  <li>Isolated staging and production environments with automated backup recovery</li>
                </ul>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">
                  4. Monitoring &amp; Incident Response
                </h2>
                <p>
                  Our engineering operations maintain continuous uptime monitoring, structured audit logging, and a documented incident response workflow to detect, contain, and remediate potential threats promptly while keeping affected stakeholders informed.
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">
                  5. Responsible Vulnerability Disclosure
                </h2>
                <p className="mb-4">
                  If you discover a potential security vulnerability in any OneTouch Solutions platform or service, please report it responsibly to our security team. We investigate all legitimate reports promptly.
                </p>
                <div className="p-6 rounded-2xl bg-[#f2f6ff] border border-blue-100 space-y-1.5 text-slate-700">
                  <p>
                    <strong className="text-slate-900">Security Team:</strong> security@onetouchsolutions.lk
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

export default SecurityPolicy;
