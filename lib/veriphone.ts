import "server-only";

export type PhoneLookup = { valid: boolean; type: string | null };

export async function lookupPhone(e164: string): Promise<PhoneLookup | null> {
  const key = process.env.VERIPHONE_API_KEY;
  if (!key) return null;

  try {
    const response = await fetch(`https://api.veriphone.io/v3/verify?phone=${encodeURIComponent(e164)}`, {
      headers: { Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(3000),
      cache: "no-store",
    });
    if (!response.ok) return null;

    const data = await response.json();
    if (typeof data.phone_valid !== "boolean") return null;

    return { valid: data.phone_valid, type: typeof data.phone_type === "string" ? data.phone_type : null };
  } catch {
    return null;
  }
}
