import { z } from "zod";
import { textSchema } from "../text.schema";
import { ColorSchema } from "../../shared/fields/color-picker/color-picker.schema";

export const PuckHeadingPropsSchema = z.object({
  text: textSchema.default("Lorem ipsum"),
  level: z.enum(["h1", "h2", "h3", "h4", "h5", "h6"]).default("h1"),
  color: ColorSchema.default("#000000"),
  align: z.enum(["left", "center", "right"]).default("left"),
  weight: z.enum(["normal", "medium", "bold"]).default("bold"),
  transform: z.enum(["none", "uppercase", "lowercase"]).default("none"),
  marginBottom: z.number().min(0).max(128).default(16),
});

export type PuckHeadingProps = z.infer<typeof PuckHeadingPropsSchema>;
