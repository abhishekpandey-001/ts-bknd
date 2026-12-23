export const ROLES = {
  admin: "admin",
  visitor: "visitor",
  creator: "creator",
} as const;

export type UserRole = (typeof ROLES)[keyof typeof ROLES];
