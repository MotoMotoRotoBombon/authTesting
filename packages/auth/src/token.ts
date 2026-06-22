export type Session = {
  id: string;
  role: "user" | "admin";
};

export function createToken(session: Session): string {
  return Buffer.from(JSON.stringify(session)).toString("base64url");
}

export function verifyToken(token: string): Session {
  return JSON.parse(Buffer.from(token, "base64url").toString("utf8")) as Session;
}
