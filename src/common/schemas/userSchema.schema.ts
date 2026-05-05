import { z } from 'zod';

export const UserSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 chars').max(10),
  email: z.string().email('Invalid Email'),
  age: z.number().int().positive(),
});

export type UserType = z.infer<typeof UserSchema>;
