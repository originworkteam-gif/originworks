"use client";

import { useState } from "react";
import { Save, Mail, Key, Globe, Bell, Shield } from "lucide-react";

export default function SettingsPage() {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    // Simulate save
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-3xl font-semibold text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-1">
          Configure your studio admin panel
        </p>
      </div>

      {/* Email Settings */}
      <div className="burgundy-glass rounded-2xl border border-border overflow-hidden">
        <div className="p-6 border-b border-border flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
            <Mail size={20} />
          </div>
          <div>
            <h2 className="font-semibold text-text-primary">
              Email Notifications
            </h2>
            <p className="text-sm text-text-muted">
              Configure where form submissions are sent
            </p>
          </div>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-text-muted mb-2">
              Notification Email
            </label>
            <input
              type="email"
              defaultValue="originwork.team@gmail.com"
              className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-accent"
            />
            <p className="text-xs text-text-muted mt-2">
              All form submissions will be sent to this email address
            </p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="emailNotify"
              defaultChecked
              className="w-4 h-4 rounded border-border bg-bg text-accent focus:ring-accent"
            />
            <label htmlFor="emailNotify" className="text-sm text-text-secondary">
              Send email notifications for new submissions
            </label>
          </div>
        </div>
      </div>

      {/* API Keys */}
      <div className="burgundy-glass rounded-2xl border border-border overflow-hidden">
        <div className="p-6 border-b border-border flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
            <Key size={20} />
          </div>
          <div>
            <h2 className="font-semibold text-text-primary">API Keys</h2>
            <p className="text-sm text-text-muted">
              External service integrations
            </p>
          </div>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-text-muted mb-2">
              Resend API Key (for email delivery)
            </label>
            <input
              type="password"
              placeholder="re_xxxxxxxxxxxxx"
              className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-accent"
            />
            <p className="text-xs text-text-muted mt-2">
              Get your API key from{" "}
              <a
                href="https://resend.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                resend.com
              </a>
            </p>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-text-muted mb-2">
              Google OAuth Client ID
            </label>
            <input
              type="text"
              placeholder="xxxxx.apps.googleusercontent.com"
              className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-accent"
            />
          </div>
        </div>
      </div>

      {/* Site Settings */}
      <div className="burgundy-glass rounded-2xl border border-border overflow-hidden">
        <div className="p-6 border-b border-border flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Globe size={20} />
          </div>
          <div>
            <h2 className="font-semibold text-text-primary">Site Settings</h2>
            <p className="text-sm text-text-muted">General website settings</p>
          </div>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-text-muted mb-2">
              Site URL
            </label>
            <input
              type="url"
              placeholder="https://yourdomain.com"
              className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-accent"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-text-muted mb-2">
              Site Title
            </label>
            <input
              type="text"
              defaultValue="Studio — Websites, Ad Creative & Film for Brands"
              className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-accent"
            />
          </div>
        </div>
      </div>

      {/* Admin Users */}
      <div className="burgundy-glass rounded-2xl border border-border overflow-hidden">
        <div className="p-6 border-b border-border flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center text-violet-400">
            <Shield size={20} />
          </div>
          <div>
            <h2 className="font-semibold text-text-primary">Admin Access</h2>
            <p className="text-sm text-text-muted">
              Emails with admin dashboard access
            </p>
          </div>
        </div>
        <div className="p-6">
          <div>
            <label className="block text-xs uppercase tracking-wider text-text-muted mb-2">
              Admin Email Addresses
            </label>
            <textarea
              defaultValue="originwork.team@gmail.com"
              placeholder="One email per line"
              rows={3}
              className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-accent resize-none"
            />
            <p className="text-xs text-text-muted mt-2">
              Users with these emails will automatically get admin access when
              they sign up or log in
            </p>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <p className="text-sm text-text-muted">
          {saved && (
            <span className="text-emerald-400">✓ Settings saved successfully</span>
          )}
        </p>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-accent text-bg font-semibold rounded-xl px-6 py-3 text-sm hover:bg-accent-hover transition-colors disabled:opacity-50"
        >
          <Save size={16} />
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>

      {/* Setup Instructions */}
      <div className="burgundy-glass rounded-2xl border border-border overflow-hidden">
        <div className="p-6 border-b border-border flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
            <Bell size={20} />
          </div>
          <div>
            <h2 className="font-semibold text-text-primary">
              Setup Instructions
            </h2>
            <p className="text-sm text-text-muted">
              Environment variables to configure
            </p>
          </div>
        </div>
        <div className="p-6">
          <div className="bg-bg rounded-xl p-4 font-mono text-xs text-text-secondary overflow-x-auto">
            <pre className="whitespace-pre-wrap">
{`# Database (Supabase PostgreSQL)
DATABASE_URL=postgresql://postgres.[ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres

# App URL
NEXT_PUBLIC_APP_URL=https://yourdomain.com

# Session Secret (any random 32+ char string)
JWT_SECRET=your-super-secret-key-here

# Google OAuth (optional)
GOOGLE_CLIENT_ID=xxxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxx

# Email Notifications (optional)
RESEND_API_KEY=re_xxxxx`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
