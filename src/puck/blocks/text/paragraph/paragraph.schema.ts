import { z } from "zod";
import { textSchema } from "../text.schema";
import { ColorSchema } from "../../shared/fields/color-picker/color-picker.schema";

export const PuckParagraphPropsSchema = z.object({
  text: textSchema.default("Lorem ipsum dolor sit amet."),
  color: ColorSchema.default("#000000"),
  align: z.enum(["left", "center", "right"]).default("left"),
  weight: z.enum(["normal", "medium"]).default("normal"),
  transform: z.enum(["none", "uppercase", "lowercase"]).default("none"),
  marginBottom: z.number().min(0).max(128).default(16),
});

export type PuckParagraphProps = z.infer<typeof PuckParagraphPropsSchema>;
