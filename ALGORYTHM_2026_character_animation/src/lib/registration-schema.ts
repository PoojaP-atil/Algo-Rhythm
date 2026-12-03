import { z } from "zod";
import { events } from "@/config/events";

export const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year", "Postgraduate"] as const;

const name = z.string().trim().min(2, "Enter a full name").max(80, "Name is too long")
  .regex(/^[\p{L} .'-]+$/u, "Use letters, spaces, dots or hyphens only");
const email = z.string().trim().toLowerCase().email("Enter a valid email address").max(120);
const mobile = z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number");

export const memberSchema = z.object({ name, email, mobile });

export const registrationSchema = z
  .object({
    eventId: z.string().min(1, "Select an event"),
    participantName: name,
    collegeName: z.string().trim().min(2, "Enter your college name").max(150),
    department: z.string().trim().min(2, "Enter your department").max(80),
    year: z.enum(YEARS, { message: "Select your year of study" }),
    email,
    mobile,
    registrationType: z.enum(["individual", "team"]),
    teamName: z.string().trim().max(60).optional().default(""),
    members: z.array(memberSchema).max(10).default([]),
    consent: z.literal(true, { message: "You must accept the privacy notice" }),
  })
  .superRefine((d, ctx) => {
    const ev = events.find((e) => e.id === d.eventId);
    if (!ev) {
      ctx.addIssue({ code: "custom", path: ["eventId"], message: "Unknown event" });
      return;
    }
    const { min, max } = ev.teamSize;
    if (d.registrationType === "individual") {
      if (min > 1) ctx.addIssue({ code: "custom", path: ["registrationType"], message: `This event needs a team of ${min}–${max}` });
      if (d.members.length > 0) ctx.addIssue({ code: "custom", path: ["members"], message: "Individual entries have no team members" });
      return;
    }
    if (max < 2) ctx.addIssue({ code: "custom", path: ["registrationType"], message: "This event is individual only" });
    if (d.teamName.length < 2) ctx.addIssue({ code: "custom", path: ["teamName"], message: "Enter a team name" });
    const size = d.members.length + 1;
    if (size < Math.max(min, 2) || size > max)
      ctx.addIssue({ code: "custom", path: ["members"], message: `Team size must be ${Math.max(min, 2)}–${max} including you` });
    const emails = [d.email, ...d.members.map((m) => m.email)];
    const phones = [d.mobile, ...d.members.map((m) => m.mobile)];
    if (new Set(emails).size !== emails.length) ctx.addIssue({ code: "custom", path: ["members"], message: "Each team member needs a different email" });
    if (new Set(phones).size !== phones.length) ctx.addIssue({ code: "custom", path: ["members"], message: "Each team member needs a different mobile number" });
  });

export type RegistrationInput = z.input<typeof registrationSchema>;
export type Registration = z.output<typeof registrationSchema>;
