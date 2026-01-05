import { z } from "zod";

export const SuccessfulResultSchema = z.object({
  success: z.boolean().optional(),
  result: z.boolean().optional(),
});

export type SuccessfulResult = z.infer<typeof SuccessfulResultSchema>;

export const ErrorSchema = z.object({
  error: z.string(),
});

export type Error = z.infer<typeof ErrorSchema>;