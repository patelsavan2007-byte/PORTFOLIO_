import express from "express";
import { rateLimit } from "express-rate-limit";

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function createApp(inbox) {
  const app = express();
  app.disable("x-powered-by");
  app.use((_req, res, next) => {
    res.set("X-Content-Type-Options", "nosniff");
    res.set("Referrer-Policy", "strict-origin-when-cross-origin");
    next();
  });

  const limit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
      error: "Too many attempts. Try again in 15 minutes or email me directly.",
    },
  });

  app.post(
    "/api/contact",
    limit,
    express.json({ limit: "20kb" }),
    (req, res) => {
      if (!req.is("application/json")) {
        return res
          .status(415)
          .json({ error: "Please use the contact form to send a message." });
      }
      const name = clean(req.body?.name);
      const email = clean(req.body?.email);
      const message = clean(req.body?.message);
      if (!name || name.length > 80 || /[\r\n\0]/.test(name)) {
        return res
          .status(400)
          .json({ error: "Enter your name using up to 80 characters." });
      }
      if (
        email.length > 254 ||
        !/^[^\s@<>]+@[^\s@<>.]+(?:\.[^\s@<>.]+)+$/.test(email)
      ) {
        return res
          .status(400)
          .json({ error: "Please check your email address." });
      }
      if (!message || message.length > 3000 || message.includes("\0")) {
        return res
          .status(400)
          .json({ error: "Enter a message of up to 3,000 characters." });
      }
      inbox.save({ name, email, message });
      res.status(201).json({ saved: true });
    },
  );
  app.use("/api", (_req, res) =>
    res.status(404).json({ error: "Unknown endpoint." }),
  );
  app.use("/api", (error, _req, res, _next) => {
    if (error.status >= 400 && error.status < 500) {
      return res
        .status(error.status)
        .json({ error: "Check your message and try again." });
    }
    console.error("Contact storage error", error.code);
    res.status(500).json({
      error: "Could not save your message. Please email me directly.",
    });
  });
  return app;
}
