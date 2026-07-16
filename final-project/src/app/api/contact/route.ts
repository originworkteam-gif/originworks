import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { contactSubmissions } from "@/db/schema";

export async function POST(req: NextRequest) {
  try {
    const { brandName, contactName, email, projectDetails, serviceInterest, budget } =
      await req.json();

    if (!brandName || !contactName || !email || !projectDetails) {
      return NextResponse.json(
        { error: "Please fill in all required fields (Brand Name, Your Name, Email, and Project Details)" },
        { status: 400 }
      );
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address" },
        { status: 400 }
      );
    }

    // 1. Save to Database
    const [submission] = await db
      .insert(contactSubmissions)
      .values({
        brandName,
        contactName,
        email: email.toLowerCase(),
        projectDetails,
        serviceInterest: serviceInterest || "Not specified",
        budget: budget || "Not specified",
        status: "new",
        isRead: false,
      })
      .returning();

    // 2. Send email notification via Resend if API key is configured
    const resendApiKey = process.env.RESEND_API_KEY;
    const notificationEmail = "originwork.team@gmail.com";
    
    if (resendApiKey) {
      try {
        const emailResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Studio <onboarding@resend.dev>",
            to: [notificationEmail],
            subject: `🎯 New Project Inquiry: ${brandName}`,
            html: `
              <!DOCTYPE html>
              <html>
              <head>
                <style>
                  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #120509; color: #fceee0; padding: 40px 20px; }
                  .container { max-width: 600px; margin: 0 auto; background: #1c0a0f; border-radius: 16px; border: 1px solid #3d1722; overflow: hidden; }
                  .header { background: linear-gradient(135deg, #280f16 0%, #1c0a0f 100%); padding: 32px; border-bottom: 1px solid #3d1722; }
                  .header h1 { margin: 0; font-size: 24px; color: #e89ba2; }
                  .header p { margin: 8px 0 0; color: #d8b4bc; font-size: 14px; }
                  .content { padding: 32px; }
                  .field { margin-bottom: 24px; }
                  .field label { display: block; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #9e737c; margin-bottom: 8px; }
                  .field p { margin: 0; color: #fceee0; font-size: 16px; }
                  .details { background: #120509; border-radius: 12px; padding: 20px; border: 1px solid #3d1722; white-space: pre-wrap; line-height: 1.6; }
                  .cta { display: inline-block; background: #e89ba2; color: #120509; padding: 14px 28px; border-radius: 12px; text-decoration: none; font-weight: 600; margin-top: 16px; }
                  .footer { padding: 24px 32px; border-top: 1px solid #3d1722; text-align: center; color: #9e737c; font-size: 12px; }
                </style>
              </head>
              <body>
                <div class="container">
                  <div class="header">
                    <h1>New Project Inquiry</h1>
                    <p>You've received a new submission from your website</p>
                  </div>
                  <div class="content">
                    <div class="field">
                      <label>Brand / Restaurant</label>
                      <p>${brandName}</p>
                    </div>
                    <div class="field">
                      <label>Contact Person</label>
                      <p>${contactName}</p>
                    </div>
                    <div class="field">
                      <label>Email</label>
                      <p><a href="mailto:${email}" style="color: #e89ba2;">${email}</a></p>
                    </div>
                    <div class="field">
                      <label>Service Interest</label>
                      <p>${serviceInterest || "General Inquiry"}</p>
                    </div>
                    <div class="field">
                      <label>Budget Range</label>
                      <p>${budget || "Not specified"}</p>
                    </div>
                    <div class="field">
                      <label>Project Details</label>
                      <div class="details">${projectDetails}</div>
                    </div>
                    <a href="mailto:${email}?subject=Re: Your Project Inquiry - ${brandName}" class="cta">
                      Reply to ${contactName}
                    </a>
                  </div>
                  <div class="footer">
                    <p>This email was sent from your Studio website contact form.</p>
                    <p>Submission ID: #${submission.id}</p>
                  </div>
                </div>
              </body>
              </html>
            `,
          }),
        });

        if (!emailResponse.ok) {
          console.error("Resend API error:", await emailResponse.text());
        }
      } catch (emailError) {
        console.error("Failed to send email via Resend:", emailError);
        // Don't fail the request if email fails - submission is already saved
      }
    } else {
      // Log to console when Resend is not configured
      console.log("═══════════════════════════════════════════════════════════");
      console.log("📬 NEW PROJECT SUBMISSION RECEIVED");
      console.log("═══════════════════════════════════════════════════════════");
      console.log(`To: ${notificationEmail}`);
      console.log(`Brand: ${brandName}`);
      console.log(`Contact: ${contactName} <${email}>`);
      console.log(`Service: ${serviceInterest || "General"}`);
      console.log(`Budget: ${budget || "Not specified"}`);
      console.log(`Details: ${projectDetails}`);
      console.log(`Submission ID: #${submission.id}`);
      console.log("═══════════════════════════════════════════════════════════");
      console.log("💡 To enable email notifications, add RESEND_API_KEY to your environment variables");
      console.log("═══════════════════════════════════════════════════════════");
    }

    return NextResponse.json({
      success: true,
      message: "Your project inquiry has been received! Our team will reach out shortly.",
      submissionId: submission.id,
    });
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      { error: "Failed to submit form. Please try again or email us directly at originwork.team@gmail.com" },
      { status: 500 }
    );
  }
}
