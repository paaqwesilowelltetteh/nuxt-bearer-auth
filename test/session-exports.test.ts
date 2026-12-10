import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";

vi.mock("../src/runtime/server/utils/config", () => ({
  getBearerAuthConfig: () => ({
    apiBaseUrl: "https://api.example.com",
    redisUrl: "redis://127.0.0.1:6379",
    sessionSecret: "",
    appEnv: "development",
    sessionCookie: {
      name: "nuxt_bearer_auth_session",
      devName: "nuxt_bearer_auth_session_dev",
      maxAge: 60 * 60 * 24 * 7,
      sameSite: "lax",
      secure: undefined,
      domain: undefined,
      path: "/",
    },
  }),
  getSessionCookieName: () => "nuxt_bearer_auth_session_dev",
  isProductionRuntime: () => false,
}));

import * as sessions from "../src/runtime/server/utils/sessions";

const REQUIRED = [
  "createBearerAuthSession",
  "updateBearerAuthSession",
  "getBearerAuthSession",
  "destroyBearerAuthSession",
  "destroyAllBearerAuthSessions",
  "getUserBearerAuthSessions",
  "deleteUserBearerAuthSession",
  "getBearerAuthSessionCookie",
  "requireBearerAuthSession",
] as const;

describe("public sessions subpath", () => {
  it("declares the ./server/sessions export map", () => {
    const pkg = JSON.parse(
      readFileSync(new URL("../package.json", import.meta.url), "utf8"),
    );

    expect(pkg.exports["./server/sessions"]).toEqual({
      types: "./dist/runtime/server/utils/sessions.d.ts",
      import: "./dist/runtime/server/utils/sessions.js",
    });
  });

  it("exports every helper the apps consume", () => {
    for (const name of REQUIRED) {
      expect(typeof (sessions as Record<string, unknown>)[name]).toBe(
        "function",
      );
    }
  });
});
