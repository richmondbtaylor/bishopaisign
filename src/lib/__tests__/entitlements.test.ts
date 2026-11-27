// @vitest-environment node
import { describe, it, expect } from "vitest";
import { atLeast } from "../../../supabase/functions/_shared/entitlements";

describe("plan tiers", () => {
  it("free cannot use Pro features", () => expect(atLeast("free", "pro")).toBe(false));
  it("pro cannot use Business features", () => expect(atLeast("pro", "business")).toBe(false));
  it("business (and admins, resolved as business) get everything", () => expect(atLeast("business", "pro")).toBe(true));
});
