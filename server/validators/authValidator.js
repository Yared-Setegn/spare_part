/**
 * Auth Validation Schemas
 */

import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    name: z.string()
      .min(1, 'Name is required')
      .max(50, 'Name cannot exceed 50 characters')
      .trim(),
    email: z.string()
      .email('Please provide a valid email')
      .toLowerCase()
      .trim(),
    password: z.string()
      .min(6, 'Password must be at least 6 characters')
      .max(100, 'Password cannot exceed 100 characters'),
    role: z.enum(['user', 'admin']).optional().default('user')
  })
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string()
      .email('Please provide a valid email')
      .toLowerCase()
      .trim(),
    password: z.string()
      .min(1, 'Password is required')
  })
});


