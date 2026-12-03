import { createServerFn } from "@tanstack/react-start";
import { registrationSchema } from "./registration-schema";
import { events } from "@/config/events";

export type RegisterResult =
  | { ok: true; registrationId: string }
  | { ok: false; error: string };

export const submitRegistration = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => registrationSchema.parse(d))
  .handler(async ({ data }): Promise<RegisterResult> => {
    const url = process.env["APPS_SCRIPT_URL"];
    const secret = process.env["APPS_SCRIPT_SECRET"];
    if (!url || !secret) {
      return { ok: false, error: "Registrations are not open yet: the organisers have not connected the Google Sheet." };
    }
    const ev = events.find((e) => e.id === data.eventId)!;
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ secret, ...data, eventName: ev.title, eventCode: ev.code, teamMin: ev.teamSize.min, teamMax: ev.teamSize.max }),
        redirect: "follow",
      });
      const text = await res.text();
      if (!res.ok) {
        console.error(`Apps Script failed [${res.status}]: ${text.slice(0, 500)}`);
        return { ok: false, error: "The registration server is unavailable. Please try again shortly." };
      }
      let json: { ok?: boolean; registrationId?: string; error?: string };
      try { json = JSON.parse(text); } catch {
        console.error(`Apps Script returned non-JSON: ${text.slice(0, 500)}`);
        return { ok: false, error: "The registration server sent an unexpected reply. Please contact the organisers." };
      }
      if (json.ok && json.registrationId) return { ok: true, registrationId: json.registrationId };
      return { ok: false, error: json.error ?? "Registration failed. Please try again." };
    } catch (e) {
      console.error("Apps Script request error", e);
      return { ok: false, error: "Could not reach the registration server. Check your connection and retry." };
    }
  });
