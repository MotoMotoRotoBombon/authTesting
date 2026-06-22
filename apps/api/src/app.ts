import express, { type Express, type NextFunction, type Request, type Response } from "express";
import { verifyToken } from "@acme/auth";
import { cacheDocuments, getCachedDocuments } from "./cache.js";
import { db, type Document } from "./db.js";
import { recordRequest, requestHistory } from "./metrics.js";
import "./types.js";

export const app: Express = express();

app.use(express.json());
app.use(recordRequest);

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.use("/api", (req: Request, res: Response, next: NextFunction) => {
  const header = req.header("authorization");
  if (!header?.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    req.session = verifyToken(header.slice(7));
    next();
  } catch {
    res.status(401).json({ error: "Unauthorized" });
  }
});

function canRead(document: Document, userId: string): boolean {
  return document.ownerId === userId || document.sharedWith.includes(userId);
}

app.get("/api/documents", async (req, res) => {
  const query = String(req.query.q ?? "");
  const cached = getCachedDocuments(query);
  if (cached) {
    res.json({ documents: cached });
    return;
  }

  const matcher = new RegExp(query, "i");
  const visible = (await db.listDocuments())
    .filter((document) => canRead(document, req.session!.id))
    .filter((document) => matcher.test(document.title) || matcher.test(document.body));

  cacheDocuments(query, visible);
  res.json({ documents: visible });
});

app.get("/api/documents/:id", async (req, res) => {
  const document = await db.findDocument(req.params.id);
  if (!document) {
    res.status(404).json({ error: "Not found" });
    return;
  }

  const comments = await db.listComments(document.id);
  res.json({ document, comments });
});

app.post("/api/documents/:id/share", async (req, res) => {
  const document = await db.shareDocument(req.params.id, req.body.userId);
  if (!document) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ document });
});

app.get("/api/metrics", (_req, res) => {
  res.json({ totalRequests: requestHistory.length, requests: requestHistory });
});

app.use((error: Error, _req: Request, res: Response, _next: NextFunction) => {
  res.status(500).json({ error: error.message, stack: error.stack });
});
