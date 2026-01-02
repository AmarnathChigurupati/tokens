import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.auth.connect.path, async (req, res) => {
    try {
      const input = api.auth.connect.input.parse(req.body);
      
      // In a real app, we would verify the signature here.
      // For this MVP, we accept the connection request.
      
      const user = await storage.createUser(input);
      res.json(user);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.post(api.auth.disconnect.path, (req, res) => {
    // For a stateless JWT/Session setup, we'd clear cookies here.
    // Since we are simulating with local storage on frontend for this MVP,
    // we just return success.
    res.json({ message: "Disconnected" });
  });

  return httpServer;
}
