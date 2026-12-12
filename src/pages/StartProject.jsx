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
      price: "$150+",
      description: "Perfect for small businesses and startups looking for a rapid digital presence.",
      features: [
        "Responsive Modern Web UI",
        "Up to 5 Pages",
        "Basic SEO & Analytics",
        "Contact Form & Email Setup",
        "1 Month Technical Support",
      ],
      recommended: false,
    },
    {
      id: 2,
      name: "Business",
      price: "$800+",
      description: "Ideal for growing enterprises needing scalable custom applications.",
      features: [
        "Custom Full-Stack Web App",
        "Admin Analytics Dashboard",
        "Database Architecture",
        "REST API Development",
        "3 Months Technical Support",
        "Performance Optimization",
      ],
      recommended: true,
    },
    {
      id: 3,
      name: "Enterprise + IoT",
      price: "$1200+",
      description: "For large-scale platforms & hardware-integrated systems.",
      features: [
        "Full-Stack Web & Mobile App",
        "IoT / Hardware Integration",
        "Cloud Deployment (AWS)",
        "Enterprise Security SLA",
        "6 Months Dedicated Support",
        "Dedicated Solution Architect",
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
      await emailjs.send(serviceId, templateId, templateParams, publicKey);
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
        error.message ||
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

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7 max-w-6xl mx-auto">
                {packages.map((pkg) => {
                  const isSelected = selectedPackage === pkg.id;
                  return (
                    <div
                      key={pkg.id}
                      className={`relative rounded-[28px] p-7 sm:p-8 bg-white transition-all duration-300 flex flex-col justify-between ${
                        isSelected
                          ? "border-2 border-blue-600 ring-4 ring-blue-500/15 shadow-xl shadow-blue-600/10"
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

                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">{pkg.name}</h3>
                        <div className="text-3xl font-extrabold text-blue-600 mb-3">{pkg.price}</div>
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
