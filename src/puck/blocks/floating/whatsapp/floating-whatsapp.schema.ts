import { z } from "zod";
import { ColorSchema } from "../../shared/fields/color-picker/color-picker.schema";

export const PuckFloatingWhatsappSchema = z.object({
  phone: z.string().min(8, "Invalid phone number").default("15551234567"), // country code required

  message: z.string().optional().default("Hello!"),

  bgColor: ColorSchema.default("#25D366"),

  size: z.number().min(40).max(80).default(56),

  visible: z.boolean().default(true),
});

export type PuckFloatingWhatsappProps = z.infer<
  typeof PuckFloatingWhatsappSchema
>;
