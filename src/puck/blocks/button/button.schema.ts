import { z } from "zod";
import { ColorSchema } from "../shared/fields/color-picker/color-picker.schema";
import {
  IconLeftSchema,
  IconRightSchema,
} from "../shared/fields/icon/icon.schema";

const SizeSchema = z.enum(["sm", "md", "lg"]);
const TargetSchema = z.enum(["_self", "_blank"]);

/**
 * Button schema
 */
export const PuckButtonSchema = z.object({
  label: z.string().min(1, "Label is required"),

  href: z.url("Invalid URL").optional().or(z.literal("")),

  target: TargetSchema.optional().default("_self"),

  size: SizeSchema.default("md"),
  fullWidth: z.boolean().default(false),
  disabled: z.boolean().default(false),

  bgColor: ColorSchema.default("#2563eb"),
  textColor: ColorSchema.default("#ffffff"),
  hoverBgColor: ColorSchema.default("#1d4ed8"),

  iconLeft: IconLeftSchema.default("none"),
  iconRight: IconRightSchema.default("arrow-right"),
});

export type PuckButtonProps = z.infer<typeof PuckButtonSchema>;
