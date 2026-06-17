import { isValidEmail, submitEarlyAccessSignup } from "../lib/early-access";

function json(body: unknown, init?: ResponseInit) {
  return Response.json(body, init);
}

export default {
  async fetch(request: Request) {
    if (request.method !== "POST") {
      return json({ error: "Method not allowed." }, { status: 405 });
    }

    let payload: unknown;

    try {
      payload = await request.json();
    } catch {
      return json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const email =
      typeof payload === "object" && payload !== null && "email" in payload && typeof payload.email === "string"
        ? payload.email.trim()
        : "";

    if (!email) {
      return json({ error: "Email is required." }, { status: 400 });
    }

    if (!isValidEmail(email)) {
      return json({ error: "Please provide a valid email address." }, { status: 400 });
    }

    const forwardedFor = request.headers.get("x-forwarded-for");
    const ipAddress = forwardedFor ? forwardedFor.split(",")[0]?.trim() ?? null : null;
    const userAgent = request.headers.get("user-agent");

    try {
      const result = await submitEarlyAccessSignup({
        email,
        ipAddress,
        userAgent,
      });

      return json({ ok: true, alreadySubscribed: result.alreadySubscribed });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to save your email right now.";
      const isConfigError = message.includes("not configured");

      console.error("Failed to save early-access signup", error);

      return json(
        {
          error: isConfigError ? message : "Unable to save your email right now.",
        },
        { status: 500 },
      );
    }
  },
};
