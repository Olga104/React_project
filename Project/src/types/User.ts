import { z } from 'zod';

export const UserSchema = z.object({
  name: z.string(),
  surname: z.string(),
  email: z.email(),
  favorites: z.array(z.string())
});

export type User = z.infer<typeof UserSchema>;

export const UserPartialSchema = z.object({
  name: z.string().optional(),
  surname: z.string().optional(),
  email: z.email().optional(),
  favorites: z.array(z.string()).optional(),
});

export type UserPartial = z.infer<typeof UserPartialSchema>;