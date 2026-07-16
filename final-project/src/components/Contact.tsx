"use client";

import { useState } from "react";
import { Send, CheckCircle2, Mail, Sparkles } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    brandName: "",
    contactName: "",
    email: "",
    serviceInterest: "Websites",
    budget: "",
    projectDetails: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const servicesList = ["Websites", "Ad Creative", "Video & Film", "Full Rebrand"];


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to submit project details");
        setLoading(false);
        return;
      }

      setSubmitted(true);
      setLoading(false);
    } catch {
      setError("An unexpected error occurred. Please try again or email us directly.");
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative px-6 md:px-12 py-24 md:py-32 z-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-3 flex items-center justify-center gap-2">
            <Sparkles size={14} className="text-accent" /> Start a project
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-text-primary mb-4">
            Tell us what you&apos;re building.
          </h2>
          <p className="text-text-secondary text-base md:text-lg max-w-xl mx-auto">
            Share a few details about your vision, and we&apos;ll schedule an introduction call to discuss timelines and scope.
          </p>
        </div>

        <div className="burgundy-glass rounded-3xl p-8 md:p-12 border border-border/80 shadow-2xl relative overflow-hidden">
          {/* Subtle burgundy ambient blur behind form */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

          {submitted ? (
            <div className="text-center py-12 space-y-6">
              <div className="w-16 h-16 bg-accent/20 border border-accent/40 rounded-full flex items-center justify-center mx-auto text-accent">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-2xl font-semibold text-text-primary">
                Thank you for reaching out!
              </h3>
              <p className="text-text-secondary max-w-md mx-auto leading-relaxed text-sm md:text-base">
                Your message has been dispatched directly to{" "}
                <span className="text-accent font-medium">
                  originwork.team@gmail.com
                </span>
                . Our team will review your project requirements and respond within 24 hours.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    brandName: "",
                    contactName: "",
                    email: "",
                    serviceInterest: "Websites",
                    budget: "",
                    projectDetails: "",
                  });
                }}
                className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent-hover font-medium underline underline-offset-4 transition-colors"
              >
                Submit another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              {error && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                    Brand or Restaurant Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.brandName}
                    onChange={(e) =>
                      setFormData({ ...formData, brandName: e.target.value })
                    }
                    placeholder="e.g. Brasserie Noir"
                    className="w-full bg-bg-card/90 border border-border rounded-xl px-4 py-3.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.contactName}
                    onChange={(e) =>
                      setFormData({ ...formData, contactName: e.target.value })
                    }
                    placeholder="e.g. Alex Morgan"
                    className="w-full bg-bg-card/90 border border-border rounded-xl px-4 py-3.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                  Work Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="alex@brand.com"
                  className="w-full bg-bg-card/90 border border-border rounded-xl px-4 py-3.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              {/* Service interest selection */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-3">
                  What service do you need?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {servicesList.map((service) => (
                    <button
                      key={service}
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, serviceInterest: service })
                      }
                      className={`px-4 py-3 rounded-xl text-xs font-medium border text-center transition-all ${
                        formData.serviceInterest === service
                          ? "bg-accent/20 border-accent text-accent shadow-sm"
                          : "bg-bg-card/60 border-border text-text-secondary hover:border-border-light hover:text-text-primary"
                      }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget Range - Written Input */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                  Expected Budget Range
                </label>
                <input
                  type="text"
                  value={formData.budget}
                  onChange={(e) =>
                    setFormData({ ...formData, budget: e.target.value })
                  }
                  placeholder="e.g. $10k - $25k"
                  className="w-full bg-bg-card/90 border border-border rounded-xl px-4 py-3.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                  Tell us about what you want to build *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.projectDetails}
                  onChange={(e) =>
                    setFormData({ ...formData, projectDetails: e.target.value })
                  }
                  placeholder="Share details about your upcoming launch, design aesthetic, desired features, or key goals..."
                  className="w-full bg-bg-card/90 border border-border rounded-xl px-4 py-3.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-accent transition-colors resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-2 text-xs text-text-muted">
                  <Mail size={14} className="text-accent" />
                  <span>Submissions are delivered to </span>
                  <span className="text-text-secondary font-medium">
                    originwork.team@gmail.com
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent text-bg font-semibold rounded-xl px-8 py-4 text-sm hover:bg-accent-hover transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-accent/10"
                >
                  {loading ? (
                    "Submitting..."
                  ) : (
                    <>
                      Submit Project Inquiry <Send size={16} />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Contact direct link card */}
        <div className="mt-12 text-center flex flex-col items-center justify-center gap-3">
          <p className="text-xs uppercase tracking-widest text-text-muted">
            Prefer direct email?
          </p>
          <a
            href="mailto:originwork.team@gmail.com"
            className="inline-flex items-center gap-2.5 border border-border-light rounded-full px-6 py-2.5 text-sm font-medium text-text-primary hover:bg-accent hover:text-bg hover:border-accent transition-all duration-300 shadow-sm"
          >
            <Mail size={16} /> originwork.team@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
