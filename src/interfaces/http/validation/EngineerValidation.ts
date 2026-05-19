import { z } from 'zod';

/**
 * Engineer Validation Schemas
 * Input validation for engineer-related requests
 */

export const createEngineerSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name too long'),
  email: z.string().email('Invalid email format'),
});

export const incrementCounterSchema = z.object({
  activityDescription: z.string().max(500, 'Description too long').optional(),
});

export type CreateEngineerInput = z.infer<typeof createEngineerSchema>;
export type IncrementCounterInput = z.infer<typeof incrementCounterSchema>;
