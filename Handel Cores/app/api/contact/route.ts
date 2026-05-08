import { NextResponse, type NextRequest } from "next/server";
import { sendIntakeEmail } from "@/lib/email";
import { recordSubmission } from "@/lib/payload";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;

    if (!body.name) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    await Promise.allSettled([
      sendIntakeEmail(body),
      recordSubmission(body),
    ]);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/contact]", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
