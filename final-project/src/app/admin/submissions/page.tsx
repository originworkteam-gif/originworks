"use client";

import { useEffect, useState } from "react";
import {
  Mail,
  Clock,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Eye,
  X,
  MessageSquare,
} from "lucide-react";

interface Submission {
  id: number;
  brandName: string;
  contactName: string;
  email: string;
  projectDetails: string;
  serviceInterest: string | null;
  budget: string | null;
  status: string | null;
  notes: string | null;
  isRead: boolean | null;
  createdAt: string;
}

const statusOptions = [
  { value: "new", label: "New", color: "accent" },
  { value: "contacted", label: "Contacted", color: "blue" },
  { value: "in_progress", label: "In Progress", color: "amber" },
  { value: "completed", label: "Completed", color: "emerald" },
  { value: "archived", label: "Archived", color: "gray" },
];

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      const res = await fetch("/api/admin/submissions");
      const data = await res.json();
      if (res.ok) {
        setSubmissions(data.submissions);
      }
    } catch (error) {
      console.error("Failed to fetch submissions:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateSubmission = async (id: number, updates: Partial<Submission>) => {
    try {
      const res = await fetch(`/api/admin/submissions/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (res.ok) {
        setSubmissions((prev) =>
          prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
        );
        if (selectedSubmission?.id === id) {
          setSelectedSubmission({ ...selectedSubmission, ...updates });
        }
      }
    } catch (error) {
      console.error("Failed to update submission:", error);
    }
  };

  const deleteSubmission = async (id: number) => {
    if (!confirm("Are you sure you want to delete this submission?")) return;
    try {
      const res = await fetch(`/api/admin/submissions/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setSubmissions((prev) => prev.filter((s) => s.id !== id));
        setSelectedSubmission(null);
      }
    } catch (error) {
      console.error("Failed to delete submission:", error);
    }
  };

  const openSubmission = (submission: Submission) => {
    setSelectedSubmission(submission);
    if (!submission.isRead) {
      updateSubmission(submission.id, { isRead: true });
    }
  };

  const filteredSubmissions =
    filter === "all"
      ? submissions
      : submissions.filter((s) => s.status === filter);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">
            Submissions
          </h1>
          <p className="text-text-secondary mt-1">
            Manage project inquiries from brands
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-bg-card border border-border rounded-xl px-4 py-2 text-sm text-text-primary focus:outline-none focus:border-accent"
          >
            <option value="all">All Status</option>
            {statusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Submissions List */}
        <div className="lg:col-span-1 space-y-3">
          {filteredSubmissions.length === 0 ? (
            <div className="burgundy-glass rounded-2xl p-8 text-center border border-border">
              <Mail size={40} className="mx-auto text-text-muted mb-4" />
              <p className="text-text-secondary">No submissions yet</p>
            </div>
          ) : (
            filteredSubmissions.map((submission) => (
              <button
                key={submission.id}
                onClick={() => openSubmission(submission)}
                className={`w-full text-left burgundy-glass rounded-xl p-4 border transition-all ${
                  selectedSubmission?.id === submission.id
                    ? "border-accent bg-accent/5"
                    : "border-border hover:border-border-light"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      {!submission.isRead && (
                        <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                      )}
                      <p className="font-semibold text-text-primary truncate">
                        {submission.brandName}
                      </p>
                    </div>
                    <p className="text-sm text-text-secondary truncate mt-0.5">
                      {submission.contactName}
                    </p>
                    <p className="text-xs text-text-muted mt-1">
                      {submission.serviceInterest || "General"}
                    </p>
                  </div>
                  <StatusBadge status={submission.status} />
                </div>
                <p className="text-xs text-text-muted mt-3">
                  {new Date(submission.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </button>
            ))
          )}
        </div>

        {/* Submission Detail */}
        <div className="lg:col-span-2">
          {selectedSubmission ? (
            <div className="burgundy-glass rounded-2xl border border-border overflow-hidden">
              {/* Header */}
              <div className="p-6 border-b border-border flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-text-primary">
                    {selectedSubmission.brandName}
                  </h2>
                  <p className="text-text-secondary">
                    {selectedSubmission.contactName} •{" "}
                    <a
                      href={`mailto:${selectedSubmission.email}`}
                      className="text-accent hover:underline"
                    >
                      {selectedSubmission.email}
                    </a>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => deleteSubmission(selectedSubmission.id)}
                    className="p-2 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                  <button
                    onClick={() => setSelectedSubmission(null)}
                    className="p-2 rounded-lg text-text-muted hover:bg-bg-elevated transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-wider text-text-muted">
                      Service Interest
                    </label>
                    <p className="text-text-primary font-medium mt-1">
                      {selectedSubmission.serviceInterest || "Not specified"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wider text-text-muted">
                      Budget
                    </label>
                    <p className="text-text-primary font-medium mt-1">
                      {selectedSubmission.budget || "Not specified"}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-text-muted">
                    Project Details
                  </label>
                  <p className="text-text-primary mt-2 whitespace-pre-wrap leading-relaxed bg-bg-elevated rounded-xl p-4 border border-border">
                    {selectedSubmission.projectDetails}
                  </p>
                </div>

                {/* Status Update */}
                <div>
                  <label className="text-xs uppercase tracking-wider text-text-muted block mb-2">
                    Update Status
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {statusOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() =>
                          updateSubmission(selectedSubmission.id, {
                            status: opt.value,
                          })
                        }
                        className={`px-4 py-2 rounded-lg text-xs font-medium border transition-all ${
                          selectedSubmission.status === opt.value
                            ? "bg-accent/20 border-accent text-accent"
                            : "bg-bg-card border-border text-text-secondary hover:border-border-light"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="text-xs uppercase tracking-wider text-text-muted block mb-2">
                    Internal Notes
                  </label>
                  <textarea
                    value={selectedSubmission.notes || ""}
                    onChange={(e) =>
                      setSelectedSubmission({
                        ...selectedSubmission,
                        notes: e.target.value,
                      })
                    }
                    onBlur={() =>
                      updateSubmission(selectedSubmission.id, {
                        notes: selectedSubmission.notes,
                      })
                    }
                    placeholder="Add internal notes about this lead..."
                    className="w-full bg-bg-card border border-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent resize-none h-24"
                  />
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  <a
                    href={`mailto:${selectedSubmission.email}?subject=Re: Your Project Inquiry - ${selectedSubmission.brandName}`}
                    className="flex-1 flex items-center justify-center gap-2 bg-accent text-bg font-semibold rounded-xl px-4 py-3 text-sm hover:bg-accent-hover transition-colors"
                  >
                    <MessageSquare size={16} /> Reply via Email
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="burgundy-glass rounded-2xl border border-border p-12 text-center">
              <Eye size={48} className="mx-auto text-text-muted mb-4" />
              <p className="text-text-secondary">
                Select a submission to view details
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string | null }) {
  const getStatusStyle = (s: string | null) => {
    switch (s) {
      case "completed":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
      case "in_progress":
        return "bg-amber-500/20 text-amber-400 border-amber-500/30";
      case "contacted":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "archived":
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
      default:
        return "bg-accent/20 text-accent border-accent/30";
    }
  };

  const getStatusIcon = (s: string | null) => {
    switch (s) {
      case "completed":
        return <CheckCircle2 size={12} />;
      case "in_progress":
        return <Clock size={12} />;
      case "contacted":
        return <Mail size={12} />;
      default:
        return <AlertCircle size={12} />;
    }
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium border ${getStatusStyle(status)}`}
    >
      {getStatusIcon(status)}
      {status || "New"}
    </span>
  );
}
