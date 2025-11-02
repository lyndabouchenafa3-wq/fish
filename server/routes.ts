import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSubmissionSchema, updateSubmissionSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/submissions", async (req, res) => {
    try {
      const validatedData = insertSubmissionSchema.parse(req.body);
      const submission = await storage.createSubmission(validatedData);
      res.json(submission);
    } catch (error) {
      res.status(400).json({ error: "Invalid submission data" });
    }
  });

  app.get("/api/submissions", async (req, res) => {
    try {
      const submissions = await storage.getAllSubmissions();
      res.json(submissions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch submissions" });
    }
  });

  app.patch("/api/submissions/:id", async (req, res) => {
    try {
      const validatedData = updateSubmissionSchema.parse(req.body);
      const updated = await storage.updateSubmission(req.params.id, validatedData);
      if (updated) {
        res.json(updated);
      } else {
        res.status(404).json({ error: "Submission not found" });
      }
    } catch (error) {
      res.status(400).json({ error: "Invalid update data" });
    }
  });

  app.delete("/api/submissions/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteSubmission(req.params.id);
      if (deleted) {
        res.json({ success: true });
      } else {
        res.status(404).json({ error: "Submission not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to delete submission" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
