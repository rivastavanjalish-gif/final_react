import request from "supertest";
import { beforeAll, describe, expect, it } from "vitest";
import { app } from "../app";

describe("Express API transport", () => {
  beforeAll(() => {
    process.env.APP_URL ||= "http://localhost:3000";
    process.env.AUTH_SECRET ||= "disposable-transport-test-credential";
    process.env.DATABASE_URL ||= "postgres://localhost/unused";
  });
  it("serves the live probe with the original no-store contract", async () => {
    const result = await request(app).get("/api/health/live");
    expect(result.status).toBe(200);
    expect(result.headers["cache-control"]).toBe("no-store");
    expect(result.body).toEqual({status:"ok"});
  });
  it("rejects an account write from an unrelated origin before querying the database", async () => {
    const result = await request(app).post("/api/auth/register").set("Origin","https://example.invalid").send({});
    expect(result.status).toBe(403);
    expect(result.body.error.code).toBe("ORIGIN_REJECTED");
  });
  it("preserves separate CSRF and callback cookies in Auth.js responses", async () => {
    const result=await request(app).get("/api/auth/csrf");
    expect(result.status).toBe(200);
    expect(result.body.csrfToken).toBeTruthy();
    expect(result.headers["set-cookie"]).toHaveLength(2);
  });
});
