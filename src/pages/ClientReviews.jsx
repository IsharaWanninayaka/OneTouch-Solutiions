import React, { useState, useRef } from "react";
import { PageHero, BlueNotchCard } from "../components/PageShell";
import PopupAlert from "../components/Alert";
import ErrorPopup from "../components/ErrorPopup";
import { saveClientReview } from "../data/reviewsStore";

const RATING_LABELS = {
  1: "Poor",
  2: "Fair",
  3: "Good",
  4: "Very Good",
  5: "Excellent",
};

// Compress uploaded photo on an offscreen canvas so it stays lightweight
function compressAvatarImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read selected image."));
    reader.onload = (ev) => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const maxDim = 256;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function ClientReviews() {
  const fileInputRef = useRef(null);

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [quote, setQuote] = useState("");
  const [photoPreview, setPhotoPreview] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedDone, setSubmittedDone] = useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMessage("Please select a valid image file (JPG, PNG, or WEBP).");
      setShowError(true);
      return;
    }

    try {
      const compressed = await compressAvatarImage(file);
      setPhotoPreview(compressed);
    } catch (err) {
      setErrorMessage(err.message || "Unable to process image.");
      setShowError(true);
    }
  };

  const handleRemovePhoto = () => {
    setPhotoPreview("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setErrorMessage("Please enter your full name.");
      setShowError(true);
      return;
    }
    if (rating < 1 || rating > 5) {
      setErrorMessage("Please select a star rating from 1 to 5.");
      setShowError(true);
      return;
    }
    if (!quote.trim() || quote.trim().length < 10) {
      setErrorMessage("Please write a short review comment (at least 10 characters).");
      setShowError(true);
      return;
    }

    setIsSubmitting(true);
    try {
      saveClientReview({
        name,
        role,
        rating,
        quote,
        image: photoPreview,
      });

      setSubmittedDone(true);
      setShowSuccessAlert(true);
      setName("");
      setRole("");
      setRating(5);
      setQuote("");
      setPhotoPreview("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      setErrorMessage("Unable to save your review right now. Please try again.");
      setShowError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeStars = hoverRating || rating;

  return (
    <div className="bg-white text-slate-900 select-none">
      <PageHero
        breadcrumb="Client Feedback"
        title="Share Your "
        highlight="Experience"
        subtitle="Thank you for partnering with OneTouch Solutions. Your honest feedback helps us engineer even better digital and hardware products."
        scrollTarget="#page-content"
        scrollLabel="Write review"
      />

      <section id="page-content" className="relative py-12 md:py-16 bg-white overflow-hidden">
        <div className="container px-4 mx-auto sm:px-6 lg:px-8 max-w-2xl relative z-10">
          <BlueNotchCard notchLabel="Client Review">
            <div className="pt-2">
              {submittedDone ? (
                <div className="text-center py-6 space-y-5">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto text-2xl">
                    <i className="fas fa-check-circle" />
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
                      Thank You for Your Review!
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                      Your feedback has been recorded and evaluated for our featured client showcase.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedDone(false)}
                    className="px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-all active:scale-95"
                  >
                    Submit Another Review
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="text-center mb-2">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                      Leave a Client Review
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      Add your photo, star rating, name, and feedback below.
                    </p>
                  </div>

                  {/* Photo Upload */}
                  <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#f2f6ff] border border-blue-100">
                    <div className="relative w-24 h-24 rounded-full bg-white border-2 border-blue-200 shadow-sm overflow-hidden flex items-center justify-center">
                      {photoPreview ? (
                        <img
                          src={photoPreview}
                          alt="Reviewer preview"
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <i className="fas fa-user text-3xl text-slate-300" />
                      )}
                    </div>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="hidden"
                      id="client-photo-upload"
                    />

                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      <label
                        htmlFor="client-photo-upload"
                        className="cursor-pointer px-4 py-2 rounded-full text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-sm transition-all active:scale-95 inline-flex items-center gap-1.5"
                      >
                        <i className="fas fa-camera text-[11px]" />
                        <span>{photoPreview ? "Change Photo" : "Upload Your Photo"}</span>
                      </label>

                      {photoPreview && (
                        <button
                          type="button"
                          onClick={handleRemovePhoto}
                          className="px-4 py-2 rounded-full text-xs font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 transition-all"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-500">
                      Optional • JPG, PNG, or WEBP
                    </span>
                  </div>

                  {/* Interactive Star Rating */}
                  <div className="text-center space-y-2">
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Your Rating <span className="text-blue-600">*</span>
                    </span>
                    <div
                      className="flex items-center justify-center gap-1.5 sm:gap-2"
                      onMouseLeave={() => setHoverRating(0)}
                    >
                      {[1, 2, 3, 4, 5].map((star) => {
                        const filled = star <= activeStars;
                        return (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoverRating(star)}
                            aria-label={`Rate ${star} out of 5 stars`}
                            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-amber-50 transition-transform duration-150 hover:scale-110 active:scale-95 focus:outline-none"
                          >
                            <svg
                              className={`w-7 h-7 sm:w-8 sm:h-8 transition-colors ${
                                filled ? "text-amber-400" : "text-slate-200"
                              } fill-current`}
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-xs font-semibold text-blue-600">
                      {activeStars} / 5 — {RATING_LABELS[activeStars]}
                    </p>
                  </div>

                  {/* Name & Role */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div className="ot-field-group">
                      <input
                        type="text"
                        id="review-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ravindu Jay"
                        className="ot-pill-input"
                        required
                      />
                      <label htmlFor="review-name" className="ot-field-label">
                        Your Name <span className="text-blue-600">*</span>
                      </label>
                    </div>

                    <div className="ot-field-group">
                      <input
                        type="text"
                        id="review-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        placeholder="Founder, Company Name"
                        className="ot-pill-input"
                      />
                      <label htmlFor="review-role" className="ot-field-label">
                        Role / Company
                      </label>
                    </div>
                  </div>

                  {/* Comment */}
                  <div className="ot-field-group">
                    <textarea
                      id="review-quote"
                      rows="4"
                      maxLength={400}
                      value={quote}
                      onChange={(e) => setQuote(e.target.value)}
                      placeholder="Share your experience working with OneTouch Solutions..."
                      className="ot-pill-textarea resize-none"
                      required
                    />
                    <label htmlFor="review-quote" className="ot-field-label">
                      Your Review <span className="text-blue-600">*</span>
                    </label>
                    <div className="text-right text-[11px] text-slate-400 mt-1 pr-2">
                      {quote.length} / 400
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-full text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/25 transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <i className="fas fa-spinner fa-spin text-xs" />
                        <span>Submitting Review...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Review</span>
                        <i className="fas fa-arrow-right text-xs" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </BlueNotchCard>
        </div>
      </section>

      {showSuccessAlert && (
        <PopupAlert
          isOpen={showSuccessAlert}
          onClose={() => setShowSuccessAlert(false)}
          title="Review Submitted!"
          message="Thank you for sharing your feedback with OneTouch Solutions."
          type="success"
          confirmButtonText="OK"
          animation="scale"
        />
      )}

      <ErrorPopup
        isOpen={showError}
        onClose={() => setShowError(false)}
        title="Please Check Your Review"
        message={errorMessage}
        type="validation"
      />
    </div>
  );
}

export default ClientReviews;
