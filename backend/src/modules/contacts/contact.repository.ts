//backend/src/modules/contacts/contact.repository.ts

import { prisma } from "../../config/database.js";
import type { ContactBody } from "./contact.schema.js";

export async function createContactRequest(data: ContactBody) {
  return prisma.contactRequest.create({
    data: {
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      service: data.service,
      propertyType: data.propertyType,
      postalCode: data.postalCode,
      city: data.city,
      message: data.message,
      privacyAccepted: data.privacyAccepted,
    },
  });
}