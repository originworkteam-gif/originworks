import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { asc } from "drizzle-orm";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || !session.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const allProjects = await db
      .select()
      .from(projects)
      .orderBy(asc(projects.displayOrder));

    return NextResponse.json({ projects: allProjects });
  } catch (error) {
    console.error("Admin projects error:", error);
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session || !session.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { title, client, tag, description, imageUrl, slug, isPublished } = body;

    if (!title || !client || !tag || !slug) {
      return NextResponse.json(
        { error: "Title, client, tag, and slug are required" },
        { status: 400 }
      );
    }

    const [project] = await db
      .insert(projects)
      .values({
        title,
        client,
        tag,
        description: description || "",
        imageUrl: imageUrl || "/images/project-1.jpg",
        slug,
        isPublished: isPublished ?? true,
      })
      .returning();

    return NextResponse.json({ project });
  } catch (error) {
    console.error("Create project error:", error);
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}
