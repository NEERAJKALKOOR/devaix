const supabaseTimeoutMs = 10000;

export type EarlyAccessEntryInsert = {
  email: string;
  normalized_email: string;
  submitted_at: string;
  source: string;
  ip_address: string | null;
  user_agent: string | null;
};

function getSupabaseConfig() {
  const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/rest\/v1\/?$/, "");
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const earlyAccessTable = process.env.SUPABASE_EARLY_ACCESS_TABLE ?? "early_access";
  const supabaseRestUrl = supabaseUrl ? `${supabaseUrl}/rest/v1` : null;

  return {
    earlyAccessTable,
    supabaseConfigured: Boolean(supabaseRestUrl && supabaseServiceRoleKey),
    supabaseRestUrl,
    supabaseServiceRoleKey,
  };
}

export function isValidEmail(value: string) {
  return /\S+@\S+\.\S+/.test(value);
}

function withTimeout(signal?: AbortSignal) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), supabaseTimeoutMs);

  if (signal) {
    signal.addEventListener("abort", () => controller.abort(), { once: true });
  }

  return {
    signal: controller.signal,
    cleanup: () => clearTimeout(timeout),
  };
}

async function supabaseRequest(pathname: string, init: RequestInit) {
  const { supabaseRestUrl, supabaseServiceRoleKey } = getSupabaseConfig();

  if (!supabaseRestUrl || !supabaseServiceRoleKey) {
    throw new Error("Supabase is not configured");
  }

  const { signal, cleanup } = withTimeout(init.signal);

  try {
    return await fetch(`${supabaseRestUrl}${pathname}`, {
      ...init,
      signal,
      headers: {
        apikey: supabaseServiceRoleKey,
        Authorization: `Bearer ${supabaseServiceRoleKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
        ...(init.headers ?? {}),
      },
    });
  } finally {
    cleanup();
  }
}

export function getSignupHealth() {
  const { supabaseConfigured, earlyAccessTable } = getSupabaseConfig();

  return {
    ok: true,
    signupStorage: supabaseConfigured ? "supabase" : "unconfigured",
    table: earlyAccessTable,
  };
}

export async function submitEarlyAccessSignup(input: {
  email: string;
  ipAddress: string | null;
  userAgent: string | null;
}) {
  const { earlyAccessTable, supabaseConfigured } = getSupabaseConfig();

  if (!supabaseConfigured) {
    throw new Error("Signup service is not configured yet. Add Supabase environment variables first.");
  }

  const email = input.email.trim();
  const normalizedEmail = email.toLowerCase();

  const existingSignupResponse = await supabaseRequest(
    `/${earlyAccessTable}?select=id&normalized_email=eq.${encodeURIComponent(normalizedEmail)}&limit=1`,
    { method: "GET", headers: { Prefer: "count=exact" } },
  );

  if (!existingSignupResponse.ok) {
    throw new Error(await existingSignupResponse.text());
  }

  const existingSignup = (await existingSignupResponse.json()) as Array<{ id: number }>;

  if (existingSignup.length > 0) {
    return { alreadySubscribed: true };
  }

  const payload: EarlyAccessEntryInsert = {
    email,
    normalized_email: normalizedEmail,
    submitted_at: new Date().toISOString(),
    source: "landing-page",
    ip_address: input.ipAddress,
    user_agent: input.userAgent,
  };

  const insertResponse = await supabaseRequest(`/${earlyAccessTable}`, {
    method: "POST",
    body: JSON.stringify(payload),
  });

  if (!insertResponse.ok) {
    const errorText = await insertResponse.text();
    if (errorText.includes("duplicate key") || errorText.includes("23505")) {
      return { alreadySubscribed: true };
    }

    throw new Error(errorText);
  }

  return { alreadySubscribed: false };
}
