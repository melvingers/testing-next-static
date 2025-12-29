import { z } from "zod";
import type { Data } from "@measured/puck";

export const puckDataSchema = z.object({
  root: z.object({
    props: z.object({
      title: z.string().optional(),
      description: z.string().optional(),
      content: z.array(z.any()).optional(),
    }),
  }),
  content: z.array(z.any()),
});

export function validatePuckData(data: unknown): Data {
  return puckDataSchema.parse(data);
}
