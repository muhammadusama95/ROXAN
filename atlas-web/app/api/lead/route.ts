import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validation";

/**
 * Lead intake — server-side. Validates with the shared schema, drops honeypot
 * hits, and forwards to the CRM/webhook using a SERVER-ONLY token (never
 * exposed to the client). Returns generic errors (no internal detail leaked).
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 422 });
  }

  // Honeypot filled → pretend success, drop silently.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const endpoint = process.env.LEAD_INTAKE_ENDPOINT;
  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(process.env.LEAD_INTAKE_TOKEN
            ? { authorization: `Bearer ${process.env.LEAD_INTAKE_TOKEN}` }
            : {}),
        },
        body: JSON.stringify({ ...parsed.data, source: "website-book" }),
      });
      if (!res.ok) throw new Error(`intake ${res.status}`);
    } catch {
      return NextResponse.json({ ok: false, error: "intake_failed" }, { status: 502 });
    }
  }

  return NextResponse.json({ ok: true });
}
