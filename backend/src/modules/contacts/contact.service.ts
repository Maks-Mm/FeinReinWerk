//backend/src/modules/contacts/contact.service.ts

import type { ContactBody } from "./contact.schema.js";
import { createContactRequest } from "./contact.repository.js";

export async function submitContact(data: ContactBody) {
  // 1. Zuerst speichern (darf nie verloren gehen)
  const saved = await createContactRequest(data);

  // 2. E-Mail kommt in der nächsten Phase
  // await sendContactNotification(saved);

  return {
    id: saved.id,
    createdAt: saved.createdAt,
  };
}