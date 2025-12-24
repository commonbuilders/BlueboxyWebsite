import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactRequestSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/contact-requests", async (req, res) => {
    const result = insertContactRequestSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.errors });
    }
    const contactRequest = await storage.createContactRequest(result.data);
    return res.status(201).json(contactRequest);
  });

  const httpServer = createServer(app);

  return httpServer;
}
