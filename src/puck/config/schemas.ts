import { z } from "zod";
/**
 * Page data schema (root)
 */
export const pageDataSchema = z.object({
  root: z.any(), // Puck internal structure
});
