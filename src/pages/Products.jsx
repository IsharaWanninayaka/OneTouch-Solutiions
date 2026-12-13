import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import SEO from "../components/SEO";
import { PageHero, NotchedPanel, BlueNotchCard } from "../components/PageShell";

export const PRODUCTS_CATALOG = [
  {
    slug: "onetouch-cloud",
    name: "OneTouch Cloud",
    category: "Cloud Infrastructure",
    icon: "fas fa-cloud",
    tagline: "Managed multi-region cloud hosting, CI/CD automation, and zero-downtime scaling.",
    features: [
      "Automated container orchestration & auto-scaling",
      "24/7 telemetry, uptime alerts & encrypted backups",
      "Zero-trust VPC isolation & SSL/TLS management",
    ],
  },
  {
    slug: "microfinance-portal",
    name: "Microfinance Portal",
    category: "FinTech Platform",
    icon: "fas fa-landmark",
    tagline: "End-to-end loan origination, collection tracking, and branch accounting software.",
    features: [
      "Automated repayment schedules & interest calculation",
      "Field officer mobile collection & receipting",
      "Real-time branch KPIs, arrears & audit reports",
    ],
  },
  {
    slug: "onetouch-notify-sms",
    name: "OneTouch Notify SMS",
    category: "Messaging Gateway",
    icon: "fas fa-sms",
    tagline: "High-throughput transactional SMS & OTP API built for enterprise reliability.",
    features: [
      "Sub-second OTP delivery & multi-carrier routing",
      "Simple REST API & webhook delivery reports",
      "Scheduled campaigns, templates & sender ID support",
    ],
  },
  {
    slug: "pawning-management",
    name: "Pawning Management",
    category: "Retail & Finance",
    icon: "fas fa-gem",
    tagline: "Secure gold loan & pawning operations suite with valuation, ticketing, and redemption.",
    features: [
      "Karat valuation, ticket printing & barcode tracking",
      "Automated interest tiers, renewals & auction alerts",
      "Vault inventory reconciliation & role-based access",
    ],
  },
  {
    slug: "hrm-system",
    name: "HRM System",
    category: "Enterprise Operations",
    icon: "fas fa-users-cog",
    tagline: "Complete human resource management from biometric attendance to automated payroll.",
    features: [
      "Attendance, shift scheduling & leave approvals",
      "Automated EPF/ETF & tax-compliant payroll runs",
      "Employee self-service portal & performance reviews",
    ],
  },
  {
    slug: "crm-platform",
    name: "CRM Platform",
    category: "Sales & Growth",
    icon: "fas fa-chart-network",
    tagline: "Unified customer relationship pipeline, lead scoring, and support ticketing.",
    features: [
      "Visual deal pipelines & automated follow-up reminders",
      "Omnichannel WhatsApp, email & inquiry capture",
      "Sales forecasting & conversion analytics dashboard",
    ],
  },
];

function Products() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const activeProduct = PRODUCTS_CATALOG.find((p) => p.slug === slug) || null;

  useEffect(() => {
    if (!slug) return;
    const timer = setTimeout(() => {
      const el = document.getElementById(`product-${slug}`);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [slug]);

  return (
    <div className="bg-white text-slate-900">
      <SEO
        title={
          activeProduct
            ? `${activeProduct.name} | OneTouch Solutions`
            : "Enterprise Products | OneTouch Solutions"
        }
        description={
          activeProduct
            ? activeProduct.tagline
            : "Explore OneTouch Solutions enterprise software products including OneTouch Cloud, Microfinance Portal, Notify SMS, Pawning Management, HRM, and CRM."
        }
        path={activeProduct ? `/products/${activeProduct.slug}` : "/products"}
      />

      <PageHero
        breadcrumb={activeProduct ? activeProduct.name : "Products"}
        title={activeProduct ? `${activeProduct.name} ` : "Enterprise "}
        highlight={activeProduct ? "Platform" : "Product Suite"}
        subtitle={
          activeProduct
            ? activeProduct.tagline
            : "Production-tested SaaS platforms and business automation systems engineered for speed, security, and scale."
        }
        scrollTarget="#page-content"
        scrollLabel="Explore suite"
      />

      <div id="page-content" className="bg-white py-10 md:py-14 space-y-14">
        <section className="px-3 sm:px-4">
          <div className="max-w-7xl mx-auto">
            <NotchedPanel tabLabel="OneTouch Products">
              <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
                  Ready-to-Deploy <span className="gradient-text font-black">Business Platforms</span>
                </h2>
                <p className="text-slate-600 text-sm sm:text-base">
                  Deploy our proven enterprise modules out of the box or customize them to fit your exact operational workflows.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {PRODUCTS_CATALOG.map((product) => {
                  const isHighlighted = slug === product.slug;
                  return (
                    <article
                      key={product.slug}
                      id={`product-${product.slug}`}
                      className={`rounded-[26px] p-6 sm:p-7 bg-white transition-all duration-300 flex flex-col justify-between ${
                        isHighlighted
                          ? "border-2 border-blue-600 ring-4 ring-blue-500/15 shadow-xl shadow-blue-600/10"
                          : "gradient-border-card"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 border border-blue-200/80 flex items-center justify-center text-lg">
                            <i className={product.icon} />
                          </div>
                          <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">
                            {product.category}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-slate-900 mb-2">{product.name}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-5">
                          {product.tagline}
                        </p>

                        <ul className="space-y-2.5 mb-6">
                          {product.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                            >
                              <i className="fas fa-check-circle text-emerald-500 mt-0.5 shrink-0" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => navigate("/get-quote")}
                          className="flex-1 py-2.5 px-4 rounded-full text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-sm transition-all active:scale-95"
                        >
                          Request Demo
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate("/start-project")}
                          className="py-2.5 px-4 rounded-full text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all active:scale-95"
                        >
                          Customize
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </NotchedPanel>
          </div>
        </section>

        <section className="container px-4 mx-auto sm:px-6 lg:px-8 max-w-5xl pb-4">
          <BlueNotchCard notchLabel="Enterprise Demo">
            <div className="pt-2 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
                  Need a tailored deployment?
                </h2>
                <p className="text-sm sm:text-base text-slate-600">
                  Schedule a live walkthrough with our solution architects to see how our products integrate with your existing infrastructure.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => navigate("/get-quote")}
                  className="px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-600/20 transition-all active:scale-95"
                >
                  Get a Quote
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/start-project")}
                  className="px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-slate-900 bg-white border border-blue-600/40 hover:bg-blue-50 transition-all active:scale-95"
                >
                  Start a Project
                </button>
              </div>
            </div>
          </BlueNotchCard>
        </section>
      </div>
    </div>
  );
}

export default Products;
