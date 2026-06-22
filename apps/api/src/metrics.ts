import type { Request, Response, NextFunction } from "express";

type RequestRecord = {
  method: string;
  path: string;
  authorization?: string;
  body: unknown;
  timestamp: number;
};

export const requestHistory: RequestRecord[] = [];

export function recordRequest(req: Request, _res: Response, next: NextFunction): void {
  requestHistory.push({
    method: req.method,
    path: req.path,
    authorization: req.header("authorization"),
    body: req.body,
    timestamp: Date.now()
  });
  next();
}
