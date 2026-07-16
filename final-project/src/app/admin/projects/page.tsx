"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  X,
  Save,
  GripVertical,
} from "lucide-react";
import Image from "next/image";

interface Project {
  id: number;
  slug: string;
  title: string;
  client: string;
  tag: string;
  description: string | null;
  imageUrl: string | null;
  isPublished: boolean | null;
  displayOrder: number;
  createdAt: string;
}

const defaultProject: Partial<Project> = {
  title: "",
  client: "",
  tag: "Website · 2024",
  description: "",
  imageUrl: "/images/project-1.jpg",
  slug: "",
  isPublished: true,
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/admin/projects");
      const data = await res.json();
      if (res.ok) {
        setProjects(data.projects);
      }
    } catch (error) {
      console.error("Failed to fetch projects:", error);
    } finally {
      setLoading(false);
    }
  };

  const saveProject = async () => {
    if (!editingProject) return;
    setSaving(true);

    try {
      const url = isNew
        ? "/api/admin/projects"
        : `/api/admin/projects/${editingProject.id}`;
      const method = isNew ? "POST" : "PATCH";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingProject),
      });

      if (res.ok) {
        fetchProjects();
        setEditingProject(null);
        setIsNew(false);
      }
    } catch (error) {
      console.error("Failed to save project:", error);
    } finally {
      setSaving(false);
    }
  };

  const deleteProject = async (id: number) => {
    if (!confirm("Are you sure you want to delete this project?")) return;

    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setProjects((prev) => prev.filter((p) => p.id !== id));
      }
    } catch (error) {
      console.error("Failed to delete project:", error);
    }
  };

  const togglePublish = async (project: Project) => {
    try {
      const res = await fetch(`/api/admin/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: !project.isPublished }),
      });
      if (res.ok) {
        setProjects((prev) =>
          prev.map((p) =>
            p.id === project.id ? { ...p, isPublished: !p.isPublished } : p
          )
        );
      }
    } catch (error) {
      console.error("Failed to toggle publish:", error);
    }
  };

  const openNewProject = () => {
    setEditingProject({ ...defaultProject });
    setIsNew(true);
  };

  const openEditProject = (project: Project) => {
    setEditingProject({ ...project });
    setIsNew(false);
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  };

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
            Projects (CMS)
          </h1>
          <p className="text-text-secondary mt-1">
            Manage your portfolio case studies
          </p>
        </div>
        <button
          onClick={openNewProject}
          className="flex items-center gap-2 bg-accent text-bg font-semibold rounded-xl px-5 py-2.5 text-sm hover:bg-accent-hover transition-colors"
        >
          <Plus size={18} /> Add Project
        </button>
      </div>

      {/* Projects List */}
      <div className="space-y-4">
        {projects.length === 0 ? (
          <div className="burgundy-glass rounded-2xl p-12 text-center border border-border">
            <p className="text-text-secondary mb-4">No projects yet</p>
            <button
              onClick={openNewProject}
              className="text-accent hover:text-accent-hover font-medium"
            >
              Create your first project →
            </button>
          </div>
        ) : (
          projects.map((project) => (
            <div
              key={project.id}
              className="burgundy-glass rounded-xl border border-border hover:border-border-light transition-all overflow-hidden"
            >
              <div className="flex items-center gap-4 p-4">
                <div className="text-text-muted cursor-grab">
                  <GripVertical size={20} />
                </div>

                <div className="relative w-24 h-16 rounded-lg overflow-hidden bg-bg-elevated flex-shrink-0">
                  {project.imageUrl && (
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-text-primary truncate">
                      {project.title}
                    </h3>
                    {!project.isPublished && (
                      <span className="px-2 py-0.5 rounded text-xs bg-amber-500/20 text-amber-400 border border-amber-500/30">
                        Draft
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-text-secondary">{project.client}</p>
                  <p className="text-xs text-text-muted mt-0.5">{project.tag}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => togglePublish(project)}
                    className={`p-2 rounded-lg transition-colors ${
                      project.isPublished
                        ? "text-emerald-400 hover:bg-emerald-500/10"
                        : "text-text-muted hover:bg-bg-elevated"
                    }`}
                    title={project.isPublished ? "Unpublish" : "Publish"}
                  >
                    {project.isPublished ? (
                      <Eye size={18} />
                    ) : (
                      <EyeOff size={18} />
                    )}
                  </button>
                  <button
                    onClick={() => openEditProject(project)}
                    className="p-2 rounded-lg text-text-muted hover:text-accent hover:bg-accent/10 transition-colors"
                    title="Edit"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => deleteProject(project.id)}
                    className="p-2 rounded-lg text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Edit Modal */}
      {editingProject && (
        <div className="fixed inset-0 bg-bg/80 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div className="bg-bg-card border border-border rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-xl font-semibold text-text-primary">
                {isNew ? "New Project" : "Edit Project"}
              </h2>
              <button
                onClick={() => {
                  setEditingProject(null);
                  setIsNew(false);
                }}
                className="p-2 rounded-lg text-text-muted hover:bg-bg-elevated transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-text-muted mb-2">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    value={editingProject.title || ""}
                    onChange={(e) => {
                      const title = e.target.value;
                      setEditingProject({
                        ...editingProject,
                        title,
                        slug: isNew ? generateSlug(title) : editingProject.slug,
                      });
                    }}
                    placeholder="A digital dining room"
                    className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-text-muted mb-2">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    value={editingProject.client || ""}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        client: e.target.value,
                      })
                    }
                    placeholder="Brasserie Noir"
                    className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-text-muted mb-2">
                    Tag (Type · Year) *
                  </label>
                  <input
                    type="text"
                    value={editingProject.tag || ""}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        tag: e.target.value,
                      })
                    }
                    placeholder="Website · 2024"
                    className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-text-muted mb-2">
                    URL Slug *
                  </label>
                  <input
                    type="text"
                    value={editingProject.slug || ""}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        slug: e.target.value,
                      })
                    }
                    placeholder="brasserie-noir"
                    className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-text-muted mb-2">
                  Image URL
                </label>
                <input
                  type="text"
                  value={editingProject.imageUrl || ""}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      imageUrl: e.target.value,
                    })
                  }
                  placeholder="/images/project-1.jpg"
                  className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent"
                />
                {editingProject.imageUrl && (
                  <div className="mt-3 relative w-full h-48 rounded-xl overflow-hidden bg-bg-elevated">
                    <Image
                      src={editingProject.imageUrl}
                      alt="Preview"
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-text-muted mb-2">
                  Description
                </label>
                <textarea
                  value={editingProject.description || ""}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      description: e.target.value,
                    })
                  }
                  placeholder="Brief description of the project..."
                  rows={3}
                  className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent resize-none"
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isPublished"
                  checked={editingProject.isPublished ?? true}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      isPublished: e.target.checked,
                    })
                  }
                  className="w-4 h-4 rounded border-border bg-bg text-accent focus:ring-accent"
                />
                <label
                  htmlFor="isPublished"
                  className="text-sm text-text-secondary"
                >
                  Publish this project (visible on the website)
                </label>
              </div>
            </div>

            <div className="p-6 border-t border-border flex justify-end gap-3">
              <button
                onClick={() => {
                  setEditingProject(null);
                  setIsNew(false);
                }}
                className="px-5 py-2.5 rounded-xl text-sm font-medium text-text-secondary hover:bg-bg-elevated transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={saveProject}
                disabled={
                  saving ||
                  !editingProject.title ||
                  !editingProject.client ||
                  !editingProject.slug
                }
                className="flex items-center gap-2 bg-accent text-bg font-semibold rounded-xl px-5 py-2.5 text-sm hover:bg-accent-hover transition-colors disabled:opacity-50"
              >
                <Save size={16} />
                {saving ? "Saving..." : "Save Project"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
