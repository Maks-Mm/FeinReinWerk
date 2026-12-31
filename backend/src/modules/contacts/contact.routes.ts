//backend/src/modules/contacts/contact.routes.ts

import type { FastifyInstance } from "fastify";
import { contactBodySchema } from "./contact.schema.js";
import { submitContact } from "./contact.service.js";

export async function contactRoutes(app: FastifyInstance) {
  app.post("/api/contact", async (request, reply) => {
    const parsed = contactBodySchema.safeParse(request.body);

    if (!parsed.success) {
      return reply.status(400).send({
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      });
    }

    try {
      const result = await submitContact(parsed.data);
      return reply.status(201).send({
        success: true,
        data: result,
      });
    } catch (err) {
      request.log.error(err);
      return reply.status(500).send({
        error: "Could not save contact request",
      });
    }
  });
}