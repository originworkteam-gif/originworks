"use client";

import { useEffect, useState } from "react";
import {
  Mail,
  FolderKanban,
  Users,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

interface Stats {
  totalSubmissions: number;
  unreadSubmissions: number;
  recentSubmissions: number;
  totalProjects: number;
  publishedProjects: number;
  totalUsers: number;
  submissionsByStatus: { status: string | null; count: number }[];
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/admin/stats");
      const data = await res.json();
      if (res.ok) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary mt-1">
          Welcome back! Here&apos;s an overview of your studio.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Mail}
          label="Total Submissions"
          value={stats?.totalSubmissions ?? 0}
          subtext={`${stats?.unreadSubmissions ?? 0} unread`}
          color="accent"
          href="/admin/submissions"
        />
        <StatCard
          icon={Clock}
          label="Last 7 Days"
          value={stats?.recentSubmissions ?? 0}
          subtext="new inquiries"
          color="amber"
        />
        <StatCard
          icon={FolderKanban}
          label="Projects"
          value={stats?.totalProjects ?? 0}
          subtext={`${stats?.publishedProjects ?? 0} published`}
          color="emerald"
          href="/admin/projects"
        />
        <StatCard
          icon={Users}
          label="Total Users"
          value={stats?.totalUsers ?? 0}
          subtext="registered"
          color="violet"
        />
      </div>

      {/* Quick Actions & Status Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Breakdown */}
        <div className="burgundy-glass rounded-2xl p-6 border border-border">
          <h2 className="text-lg font-semibold text-text-primary mb-4">
            Submission Status
          </h2>
          <div className="space-y-3">
            {stats?.submissionsByStatus?.map((item) => (
              <div
                key={item.status || "unknown"}
                className="flex items-center justify-between py-2 border-b border-border/50 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <StatusIcon status={item.status} />
                  <span className="text-text-secondary capitalize">
                    {item.status || "New"}
                  </span>
                </div>
                <span className="font-semibold text-text-primary">
                  {item.count}
                </span>
              </div>
            ))}
            {(!stats?.submissionsByStatus ||
              stats.submissionsByStatus.length === 0) && (
              <p className="text-text-muted text-sm py-4 text-center">
                No submissions yet
              </p>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="burgundy-glass rounded-2xl p-6 border border-border">
          <h2 className="text-lg font-semibold text-text-primary mb-4">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <Link
              href="/admin/submissions"
              className="flex items-center gap-4 p-4 rounded-xl bg-bg-elevated hover:bg-accent/10 border border-border hover:border-accent/40 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
                <Mail size={20} />
              </div>
              <div>
                <p className="font-medium text-text-primary">
                  View Submissions
                </p>
                <p className="text-xs text-text-muted">
                  Manage project inquiries
                </p>
              </div>
            </Link>
            <Link
              href="/admin/projects"
              className="flex items-center gap-4 p-4 rounded-xl bg-bg-elevated hover:bg-accent/10 border border-border hover:border-accent/40 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                <FolderKanban size={20} />
              </div>
              <div>
                <p className="font-medium text-text-primary">Manage Projects</p>
                <p className="text-xs text-text-muted">
                  Edit case studies & portfolio
                </p>
              </div>
            </Link>
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-4 p-4 rounded-xl bg-bg-elevated hover:bg-accent/10 border border-border hover:border-accent/40 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center text-violet-400">
                <TrendingUp size={20} />
              </div>
              <div>
                <p className="font-medium text-text-primary">View Live Site</p>
                <p className="text-xs text-text-muted">
                  See your public website
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  subtext,
  color,
  href,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  subtext: string;
  color: string;
  href?: string;
}) {
  const colorClasses: Record<string, string> = {
    accent: "bg-accent/20 text-accent",
    amber: "bg-amber-500/20 text-amber-400",
    emerald: "bg-emerald-500/20 text-emerald-400",
    violet: "bg-violet-500/20 text-violet-400",
  };

  const content = (
    <div className="burgundy-glass rounded-2xl p-6 border border-border hover:border-accent/30 transition-all cursor-pointer">
      <div className="flex items-start justify-between">
        <div
          className={`w-12 h-12 rounded-xl ${colorClasses[color]} flex items-center justify-center`}
        >
          <Icon size={24} />
        </div>
      </div>
      <div className="mt-4">
        <p className="text-3xl font-bold text-text-primary">{value}</p>
        <p className="text-sm font-medium text-text-secondary mt-1">{label}</p>
        <p className="text-xs text-text-muted mt-0.5">{subtext}</p>
      </div>
    </div>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}

function StatusIcon({ status }: { status: string | null }) {
  switch (status) {
    case "completed":
      return <CheckCircle2 size={16} className="text-emerald-400" />;
    case "in_progress":
      return <Clock size={16} className="text-amber-400" />;
    case "contacted":
      return <Mail size={16} className="text-blue-400" />;
    default:
      return <AlertCircle size={16} className="text-accent" />;
  }
}
