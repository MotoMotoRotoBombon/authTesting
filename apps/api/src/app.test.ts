import request from "supertest";
import { describe, expect, it } from "vitest";
import { createToken } from "@acme/auth";
import { app } from "./app.js";

const userOneToken = createToken({ id: "user-1", role: "user" });

describe("document API", () => {
  it("rejects requests without a token", async () => {
    await request(app).get("/api/documents").expect(401);
  });

  it("lists documents belonging to the user", async () => {
    const response = await request(app)
      .get("/api/documents")
      .set("authorization", `Bearer ${userOneToken}`)
      .expect(200);

    expect(response.body.documents).toHaveLength(1);
    expect(response.body.documents[0].id).toBe("doc-1");
  });

  it("loads a document and comments", async () => {
    const response = await request(app)
      .get("/api/documents/doc-1")
      .set("authorization", `Bearer ${userOneToken}`)
      .expect(200);

    expect(response.body.document.title).toBe("Launch notes");
    expect(response.body.comments).toHaveLength(1);
  });

  it("returns health without authentication", async () => {
    const response = await request(app).get("/health").expect(200);
    expect(response.body).toEqual({ status: "ok" });
  });
});
