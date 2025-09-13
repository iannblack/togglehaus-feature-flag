import { z } from "zod";

export const FlagCreateSchema = z.object({
  key: z.string().min(2).max(64),
  description: z.string().max(240).optional(),
  enabled: z.boolean().optional(),
  tags: z.array(z.string()).default([]),
});
export type FlagCreate = z.infer<typeof FlagCreateSchema>;

export const FlagUpdateSchema = FlagCreateSchema.partial();
export type FlagUpdate = z.infer<typeof FlagUpdateSchema>;
