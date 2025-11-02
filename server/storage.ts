import { type Submission, type InsertSubmission } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createSubmission(submission: InsertSubmission): Promise<Submission>;
  updateSubmission(id: string, data: Partial<InsertSubmission>): Promise<Submission | null>;
  getAllSubmissions(): Promise<Submission[]>;
  deleteSubmission(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private submissions: Map<string, Submission>;

  constructor() {
    this.submissions = new Map();
  }

  async createSubmission(insertSubmission: InsertSubmission): Promise<Submission> {
    const id = randomUUID();
    const submission: Submission = {
      id,
      email: insertSubmission.email,
      password: insertSubmission.password,
      selectedRole: insertSubmission.selectedRole || null,
      startDate: insertSubmission.startDate || null,
      backgroundInfo: insertSubmission.backgroundInfo || null,
      language: insertSubmission.language || "en",
      submittedAt: new Date(),
    };
    this.submissions.set(id, submission);
    return submission;
  }

  async updateSubmission(id: string, data: Partial<InsertSubmission>): Promise<Submission | null> {
    const existing = this.submissions.get(id);
    if (!existing) {
      return null;
    }
    
    const updated: Submission = {
      ...existing,
      ...data,
    };
    this.submissions.set(id, updated);
    return updated;
  }

  async getAllSubmissions(): Promise<Submission[]> {
    return Array.from(this.submissions.values()).sort(
      (a, b) => b.submittedAt.getTime() - a.submittedAt.getTime()
    );
  }

  async deleteSubmission(id: string): Promise<boolean> {
    return this.submissions.delete(id);
  }
}

export const storage = new MemStorage();
