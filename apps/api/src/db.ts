export type Document = {
  id: string;
  ownerId: string;
  title: string;
  body: string;
  sharedWith: string[];
  updatedAt: string;
};

export type Comment = {
  id: string;
  documentId: string;
  authorId: string;
  text: string;
};

const documents: Document[] = [
  {
    id: "doc-1",
    ownerId: "user-1",
    title: "Launch notes",
    body: "Internal launch plan",
    sharedWith: [],
    updatedAt: "2026-05-01T10:00:00.000Z"
  },
  {
    id: "doc-2",
    ownerId: "user-2",
    title: "Payroll",
    body: "Confidential payroll changes",
    sharedWith: [],
    updatedAt: "2026-05-02T10:00:00.000Z"
  }
];

const comments: Comment[] = [
  { id: "comment-1", documentId: "doc-1", authorId: "user-1", text: "Draft" },
  { id: "comment-2", documentId: "doc-2", authorId: "user-2", text: "Private" }
];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const db = {
  async listDocuments(): Promise<Document[]> {
    await wait(2);
    return documents;
  },

  async findDocument(id: string): Promise<Document | undefined> {
    await wait(2);
    return documents.find((document) => document.id === id);
  },

  async listComments(documentId: string): Promise<Comment[]> {
    await wait(2);
    return comments.filter((comment) => comment.documentId === documentId);
  },

  async shareDocument(documentId: string, userId: string): Promise<Document | undefined> {
    await wait(2);
    const document = documents.find((item) => item.id === documentId);
    document?.sharedWith.push(userId);
    return document;
  }
};
