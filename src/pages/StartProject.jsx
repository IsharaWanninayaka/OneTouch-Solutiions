import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import PopupAlert from "../components/Alert";
import ErrorPopup from "../components/ErrorPopup";
import { PageHero, NotchedPanel, BlueNotchCard } from "../components/PageShell";

function StartProject() {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "",
    description: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const packages = [
    {
      id: 1,
      name: "Starter",
      price: "$1500+",
      description: "Ideal for growing businesses and funded startups launching a high-converting digital flagship.",
      features: [
        "Custom Responsive Web Platform (Up to 10 Pages)",
        "Tailored UI/UX Design & Brand System",
        "Dynamic CMS, Lead Capture & Email Workflows",
        "Technical SEO & Core Web Vitals Optimization",
        "Cloud Deployment, SSL & Google Analytics",
        "3 Months Technical Support & Maintenance",
      ],
      recommended: false,
    },
    {
      id: 2,
      name: "Business",
      price: "$8000+",
      description: "Built for scaling organizations requiring custom full-stack software, portals, and integrations.",
      features: [
        "Custom Full-Stack Web Application & REST/GraphQL APIs",
        "Role-Based Admin Portal & Live Analytics Dashboard",
        "Scalable Cloud Database & Microservice Architecture",
        "Payment Gateway, CRM & Third-Party Integrations",
        "Automated CI/CD Pipeline & Security Hardening",
        "6 Months Priority Technical Support & SLA",
      ],
      recommended: true,
    },
    {
      id: 3,
      name: "Enterprise + IoT",
      price: "$10800+",
      originalPrice: "$12000+",
      discountBadge: "Christmas 10% OFF",
      isChristmasOffer: true,
      description: "Complete multi-platform software, AI automation, and connected IoT hardware ecosystems.",
      features: [
        "Full-Stack Web, iOS & Android App Ecosystem",
        "Custom IoT Firmware, Sensors & MQTT Telemetry",
        "High-Availability AWS / Multi-Region Cloud",
        "Enterprise Zero-Trust Security & 99.9% Uptime SLA",
        "Dedicated Solution Architect & In-House Squad",
        "12 Months 24/7 Dedicated Support & Monitoring",
      ],
      recommended: false,
    },
  ];

  const projectTypes = [
    "Website Development",
    "Web Application",
    "Mobile App (iOS/Android)",
    "E-commerce Platform",
    "Software + Hardware (IoT)",
    "Custom Solution",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectPackage = (pkgId) => {
    setSelectedPackage(pkgId);
    const formEl = document.getElementById("project-form");
    if (formEl) {
      const y = formEl.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  const retrySendFunction = () => {
    setShowError(false);
    handleSubmit();
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    if (!formData.name.trim()) {
      setErrorMessage("Please enter your name.");
      setShowError(true);
      return;
    }
    if (!formData.email.trim()) {
      setErrorMessage("Please enter your email address.");
      setShowError(true);
      return;
    }
    if (!formData.projectType.trim()) {
      setErrorMessage("Please select a project type.");
      setShowError(true);
      return;
    }
    if (!formData.description.trim()) {
      setErrorMessage("Please provide a project description.");
      setShowError(true);
      return;
    }

    setIsSending(true);

    const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
    const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE2_ID;
    const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

    const templateParams = {
      name: formData.name,
      email: formData.email,
      company: formData.company || "N/A",
      projectType: formData.projectType,
      description: formData.description,
      selectedPackage: selectedPackage
        ? packages.find((p) => p.id === selectedPackage).name
        : "Not selected",
    };

    try {
      if (!serviceId || !templateId || !publicKey) {
        throw new Error("Email service configuration is missing in this build.");
      }

      await emailjs.send(serviceId, templateId, templateParams, { publicKey });
      setShowSuccessAlert(true);
      setFormData({
        name: "",
        email: "",
        company: "",
        projectType: "",
        description: "",
      });
      setSelectedPackage(null);
    } catch (error) {
      console.error("Email send failed:", error);
      setErrorMessage(
        error?.text ||
          error?.message ||
          "Unable to send your project details. Please check your network connection and try again."
      );
      setShowError(true);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="bg-white text-slate-900">
      <PageHero
        breadcrumb="Start Your Project"
        title="Start Your "
        highlight="Project Today"
        subtitle="Choose a tailored engineering tier or submit custom specifications for immediate project scope estimation."
        scrollTarget="#page-content"
        scrollLabel="View tiers"
      >
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              const el = document.getElementById("project-form");
              if (el) {
                const y = el.getBoundingClientRect().top + window.scrollY - 96;
                window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
              }
            }}
            className="px-7 py-3 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-full shadow-xl shadow-blue-600/30 transition-all duration-200 flex items-center gap-2 group"
          >
            <span>Submit Project Specs</span>
            <i className="fas fa-arrow-right text-[11px] transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </PageHero>

      <div id="page-content" className="bg-white py-10 md:py-14 space-y-14 md:space-y-20">
        {/* Packages Grid inside signature #f2f6ff notched card */}
        <section className="px-3 sm:px-4">
          <div className="max-w-7xl mx-auto">
            <NotchedPanel tabLabel="Engagement Tiers">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
                  Flexible <span className="gradient-text font-black">Engineering Tiers</span>
                </h2>
                <p className="text-slate-600 text-sm sm:text-base">
                  Select a package to pre-attach it to your project brief, or jump straight to custom specifications.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-7 max-w-6xl mx-auto pt-3">
                {packages.map((pkg) => {
                  const isSelected = selectedPackage === pkg.id;
                  return (
                    <div
                      key={pkg.id}
                      className={`relative rounded-[28px] p-7 sm:p-8 bg-white transition-all duration-300 flex flex-col justify-between ${
                        isSelected
                          ? "border-2 border-blue-600 ring-4 ring-blue-500/15 shadow-xl shadow-blue-600/10"
                          : pkg.isChristmasOffer
                          ? "border-2 border-rose-400/80 shadow-lg shadow-rose-500/10 hover:border-rose-500"
                          : pkg.recommended
                          ? "border-2 border-blue-500/80 shadow-lg shadow-blue-600/10"
                          : "border border-slate-200/90 hover:border-blue-300 hover:shadow-lg"
                      }`}
                    >
                      {pkg.recommended && (
                        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[11px] font-bold bg-blue-600 text-white shadow-md uppercase tracking-wider whitespace-nowrap">
                          Most Popular
                        </span>
                      )}

                      {pkg.isChristmasOffer && (
                        <>
                          {/* Top Festive 10% OFF Pill */}
                          <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[11px] font-bold bg-gradient-to-r from-red-600 via-rose-600 to-red-500 text-white shadow-md shadow-rose-500/30 uppercase tracking-wider whitespace-nowrap flex items-center gap-1.5">
                            <i className="fas fa-gift text-[10px]" />
                            <span>{pkg.discountBadge}</span>
                          </span>

                          {/* Creative Santa Hat perched on the top-right corner with realistic sway */}
                          <style>{`
                            @keyframes santaHatSway {
                              0%, 100% { transform: rotate(12deg) translateY(0px); }
                              50% { transform: rotate(16deg) translateY(-3px); }
                            }
                            @keyframes pomPomSwing {
                              0%, 100% { transform: rotate(0deg); }
                              50% { transform: rotate(7deg); }
                            }
                            .santa-hat-float {
                              animation: santaHatSway 3.6s ease-in-out infinite;
                              transform-origin: 45% 80%;
                            }
                            .santa-pom-swing {
                              animation: pomPomSwing 3.6s ease-in-out infinite;
                              transform-origin: 42px 18px;
                            }
                            @media (prefers-reduced-motion: reduce) {
                              .santa-hat-float, .santa-pom-swing { animation: none; }
                            }
                          `}</style>

                          <svg
                            className="santa-hat-float absolute -top-10 right-1 sm:-top-12 sm:-right-4 w-20 h-20 sm:w-24 sm:h-24 pointer-events-none select-none drop-shadow-[0_10px_16px_rgba(15,23,42,0.18)] z-20"
                            viewBox="0 0 80 80"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                          >
                            <defs>
                              <linearGradient id="santaVelvet" x1="16" y1="14" x2="54" y2="48" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#ef4444" />
                                <stop offset="55%" stopColor="#dc2626" />
                                <stop offset="100%" stopColor="#991b1b" />
                              </linearGradient>
                              <linearGradient id="santaFur" x1="10" y1="44" x2="56" y2="58" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#ffffff" />
                                <stop offset="100%" stopColor="#f1f5f9" />
                              </linearGradient>
                            </defs>

                            {/* Main Velvet Hat Body */}
                            <path
                              d="M15 49 C17 22, 37 10, 60 20 C52 25, 50 35, 53 47 Z"
                              fill="url(#santaVelvet)"
                            />
                            {/* Soft Fabric Crease Highlight */}
                            <path
                              d="M22 44 C24 27, 37 18, 51 21"
                              stroke="#fca5a5"
                              strokeOpacity="0.45"
                              strokeWidth="3"
                              strokeLinecap="round"
                            />
                            {/* Inner Fold Shadow */}
                            <path
                              d="M46 22 C44 29, 44 37, 47 45"
                              stroke="#7f1d1d"
                              strokeOpacity="0.35"
                              strokeWidth="3"
                              strokeLinecap="round"
                            />

                            {/* Dangling Tip & Fluffy Pom-Pom */}
                            <g className="santa-pom-swing">
                              <path
                                d="M54 18 C64 20, 69 28, 65 36 C60 32, 55 29, 51 27 Z"
                                fill="#b91c1c"
                              />
                              <circle cx="66" cy="37" r="7" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.2" />
                              <circle cx="64.5" cy="35" r="2.2" fill="#f8fafc" />
                            </g>

                            {/* Fluffy Layered White Fur Trim */}
                            <rect
                              x="10"
                              y="45"
                              width="48"
                              height="13.5"
                              rx="6.75"
                              fill="url(#santaFur)"
                              stroke="#e2e8f0"
                              strokeWidth="1.2"
                            />
                            <circle cx="17" cy="51.5" r="5" fill="#ffffff" />
                            <circle cx="27" cy="52.5" r="5.5" fill="#ffffff" />
                            <circle cx="38" cy="52" r="5.5" fill="#ffffff" />
                            <circle cx="49" cy="51.5" r="5" fill="#ffffff" />
                          </svg>
                        </>
                      )}

                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">{pkg.name}</h3>
                        {pkg.originalPrice ? (
                          <div className="mb-3">
                            <div className="flex items-baseline gap-2.5 flex-wrap">
                              <span className="text-3xl font-extrabold text-rose-600">{pkg.price}</span>
                              <span className="text-base font-semibold text-slate-400 line-through">
                                {pkg.originalPrice}
                              </span>
                            </div>
                            <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-600 border border-rose-200">
                              Save $1,200+ • Holiday Offer
                            </span>
                          </div>
                        ) : (
                          <div className="text-3xl font-extrabold text-blue-600 mb-3">{pkg.price}</div>
                        )}
                        <p className="text-slate-600 text-sm mb-6 leading-relaxed">{pkg.description}</p>

                        <ul className="space-y-3 mb-8">
                          {pkg.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center text-xs sm:text-sm font-medium text-slate-700">
                              <i className="fas fa-check-circle text-emerald-500 mr-2.5 text-sm shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectPackage(pkg.id)}
                        className={`w-full py-3.5 px-6 rounded-full font-semibold text-xs sm:text-sm transition-all duration-200 active:scale-95 ${
                          isSelected
                            ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                            : "bg-slate-100 text-slate-800 hover:bg-blue-600 hover:text-white"
                        }`}
                      >
                        {isSelected ? "✓ Package Selected" : "Select Tier"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </NotchedPanel>
          </div>
        </section>

        {/* Custom Specification Form inside BlueNotchCard matching Contact & GetQuote */}
        <section id="project-form" className="container px-4 mx-auto sm:px-6 lg:px-8 max-w-4xl pb-4">
          <BlueNotchCard notchLabel="Project Brief">
            <div className="text-center max-w-xl mx-auto mb-9">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
                Project <span className="gradient-text font-black">Specifications</span> Form
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm">
                Tell us about your tech stack preferences, deliverables, and timelines.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="ot-field-group">
                  <input
                    type="text"
                    id="sp-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jane Smith"
                    className="ot-pill-input"
                    required
                  />
                  <label htmlFor="sp-name" className="ot-field-label">
                    Full Name <span className="text-blue-600">*</span>
                  </label>
                </div>

                <div className="ot-field-group">
                  <input
                    type="email"
                    id="sp-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jane@company.com"
                    className="ot-pill-input"
                    required
                  />
                  <label htmlFor="sp-email" className="ot-field-label">
                    Email Address <span className="text-blue-600">*</span>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="ot-field-group">
                  <input
                    type="text"
                    id="sp-company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Acme Corp"
                    className="ot-pill-input"
                  />
                  <label htmlFor="sp-company" className="ot-field-label">
                    Company / Organization
                  </label>
                </div>

                <div className="ot-field-group">
                  <select
                    id="sp-type"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="ot-pill-input"
                    required
                  >
                    <option value="">Select Domain / Solution Type</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="sp-type" className="ot-field-label">
                    Project Domain <span className="text-blue-600">*</span>
                  </label>
                </div>
              </div>

              <div className="ot-field-group">
                <textarea
                  id="sp-description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Outline your project scope, hardware requirements (if IoT), target users, and key deliverables..."
                  className="ot-pill-textarea resize-none"
                  required
                />
                <label htmlFor="sp-description" className="ot-field-label">
                  Project Overview &amp; Scope <span className="text-blue-600">*</span>
                </label>
              </div>

              {selectedPackage && (
                <div className="p-4 rounded-2xl bg-[#f2f6ff] border border-blue-200 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs shrink-0">
                      <i className="fas fa-check" />
                    </span>
                    <span className="text-sm font-medium text-slate-700">
                      Selected Package:{" "}
                      <strong className="text-slate-900">
                        {packages.find((p) => p.id === selectedPackage).name}
                      </strong>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPackage(null)}
                    className="text-xs font-semibold text-slate-500 hover:text-blue-600 transition-colors"
                  >
                    Clear
                  </button>
                </div>
              )}

              <div className="pt-3 text-center">
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full md:w-auto px-10 py-3.5 text-sm font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-500 shadow-xl shadow-blue-600/25 transition-all duration-200 active:scale-95 disabled:opacity-70"
                >
                  {isSending ? (
                    <span className="flex items-center justify-center gap-2">
                      <i className="fas fa-spinner fa-spin" />
                      <span>Submitting Specification...</span>
                    </span>
                  ) : (
                    "Transmit Project Specs"
                  )}
                </button>
              </div>
            </form>
          </BlueNotchCard>
        </section>
      </div>

      {/* Success Alert */}
      {showSuccessAlert && (
        <PopupAlert
          isOpen={showSuccessAlert}
          onClose={() => setShowSuccessAlert(false)}
          title="Specification Transmitted!"
          message="Thank you! Your project requirements were received. Our solution architect will contact you within 24 hours."
          type="success"
          confirmButtonText="OK"
          animation="scale"
        />
      )}

      {/* Error Popup */}
      <ErrorPopup
        isOpen={showError}
        onClose={() => setShowError(false)}
        title="Submission Error"
        message={errorMessage}
        type="validation"
        showRetryButton={true}
        onRetry={retrySendFunction}
      />
    </div>
  );
}

export default StartProject;
