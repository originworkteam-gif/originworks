import { NextResponse } from "next/server";
import { db } from "@/db";
import { contactSubmissions, projects, users } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { count, eq, sql } from "drizzle-orm";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || !session.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get total submissions
    const [totalSubmissions] = await db
      .select({ count: count() })
      .from(contactSubmissions);

    // Get unread submissions
    const [unreadSubmissions] = await db
      .select({ count: count() })
      .from(contactSubmissions)
      .where(eq(contactSubmissions.isRead, false));

    // Get submissions by status
    const submissionsByStatus = await db
      .select({
        status: contactSubmissions.status,
        count: count(),
      })
      .from(contactSubmissions)
      .groupBy(contactSubmissions.status);

    // Get total projects
    const [totalProjects] = await db
      .select({ count: count() })
      .from(projects);

    // Get published projects
    const [publishedProjects] = await db
      .select({ count: count() })
      .from(projects)
      .where(eq(projects.isPublished, true));

    // Get total users
    const [totalUsers] = await db
      .select({ count: count() })
      .from(users);

    // Get recent submissions (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const [recentSubmissions] = await db
      .select({ count: count() })
      .from(contactSubmissions)
      .where(sql`${contactSubmissions.createdAt} >= ${sevenDaysAgo}`);

    return NextResponse.json({
      stats: {
        totalSubmissions: totalSubmissions.count,
        unreadSubmissions: unreadSubmissions.count,
        recentSubmissions: recentSubmissions.count,
        totalProjects: totalProjects.count,
        publishedProjects: publishedProjects.count,
        totalUsers: totalUsers.count,
        submissionsByStatus,
      },
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    return NextResponse.json(
      { error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}
