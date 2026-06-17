import dotenv from "dotenv";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { getSignupHealth, isValidEmail, submitEarlyAccessSignup } from "./lib/early-access";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, ".env.local") });
dotenv.config();

const app = express();
app.disable("x-powered-by");

const port = Number(process.env.PORT ?? 8787);
const distDir = path.join(__dirname, "dist");

app.use(express.json({ limit: "16kb" }));

app.post("/api/early-access", async (req, res) => {
  const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";

  if (!email) {
    res.status(400).json({ error: "Email is required." });
    return;
  }

  if (!isValidEmail(email)) {
    res.status(400).json({ error: "Please provide a valid email address." });
    return;
  }

  try {
    const result = await submitEarlyAccessSignup({
      email,
      ipAddress: req.ip ?? null,
      userAgent: req.get("user-agent") ?? null,
    });

    res.status(200).json({ ok: true, alreadySubscribed: result.alreadySubscribed });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to save your email right now.";
    const isConfigError = message.includes("not configured");

    console.error("Failed to save early-access signup", error);
    res.status(isConfigError ? 500 : 500).json({
      error: isConfigError ? message : "Unable to save your email right now.",
    });
  }
});

app.get("/api/health", (_req, res) => {
  res.status(200).json(getSignupHealth());
});

app.use((err: unknown, _req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (err instanceof SyntaxError && "body" in err) {
    res.status(400).json({ error: "Invalid JSON payload." });
    return;
  }

  next(err);
});

app.use(express.static(path.join(__dirname, "public")));
app.use(express.static(distDir));

app.get("*", (_req, res) => {
  res.sendFile(path.join(distDir, "index.html"), (error) => {
    if (error) {
      res.status(404).send("Build output not found. Run `npm run build` first.");
    }
  });
});

app.listen(port, () => {
  console.log(`Devaix server running on http://localhost:${port}`);
  console.log(`Health: ${JSON.stringify(getSignupHealth())}`);
});
