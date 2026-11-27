// Server-side plan resolution. Site admins (user_roles.role = 'admin') get every feature.
export type Tier = "free" | "pro" | "business";
const ACTIVE = ["active", "trialing", "past_due"];

export async function getTier(admin: any, userId: string): Promise<{ tier: Tier; isAdmin: boolean }> {
  const { data: role } = await admin.from("user_roles").select("role")
    .eq("user_id", userId).eq("role", "admin").maybeSingle();
  if (role) return { tier: "business", isAdmin: true };
  const { data: sub } = await admin.from("subscriptions").select("plan, status")
    .eq("user_id", userId).order("created_at", { ascending: false }).limit(1).maybeSingle();
  if (sub && ACTIVE.includes(sub.status) && (sub.plan === "pro" || sub.plan === "business")) {
    return { tier: sub.plan, isAdmin: false };
  }
  return { tier: "free", isAdmin: false };
}

export const atLeast = (tier: Tier, need: Tier) =>
  ["free", "pro", "business"].indexOf(tier) >= ["free", "pro", "business"].indexOf(need);
