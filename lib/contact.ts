/** Address of the Rayno installation behind this site, e.g. https://api.rayno.dev. Empty: Telegram only. */
const RAYNO_API_URL = process.env.NEXT_PUBLIC_RAYNO_API_URL?.replace(/\/+$/, "");

async function post(url: string, body: Record<string, unknown>): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Sends a call request to Telegram and to the customers list of Rayno. One of them is enough, so
 * nobody is lost while the other is down. The browser calls Rayno itself, because Rayno limits
 * requests per visitor address.
 */
export async function sendCallRequest(phone: string, website: FormDataEntryValue | null): Promise<boolean> {
  const results = await Promise.all([
    post("/api/contact", { phone, website }),
    ...(RAYNO_API_URL
      ? [
          post(`${RAYNO_API_URL}/public/crm/requests`, {
            phone,
            website,
            subject: "درخواست مشاوره از rayno.dev",
          }),
        ]
      : []),
  ]);
  return results.includes(true);
}
