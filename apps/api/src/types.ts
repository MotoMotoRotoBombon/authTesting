import type { Session } from "@acme/auth";

declare global {
  namespace Express {
    interface Request {
      session?: Session;
    }
  }
}

export {};
