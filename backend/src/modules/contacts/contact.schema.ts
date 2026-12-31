//backend/src/modules/contacts/contact.schema.ts

import { z } from "zod";

export const contactBodySchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(255),
  phone: z.string().min(6).max(40).optional().or(z.literal("")),
  service: z.string().min(2).max(120),
  propertyType: z.string().min(2).max(80),
  postalCode: z.string().min(4).max(12),
  city: z.string().min(2).max(100),
  message: z.string().min(10).max(4000),
  privacyAccepted: z.literal(true),
});

export type ContactBody = z.infer<typeof contactBodySchema>;