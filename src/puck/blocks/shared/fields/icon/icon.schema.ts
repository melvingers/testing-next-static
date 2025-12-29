import z from "zod";

export const IconLeftSchema = z.enum(["none", "arrow-left"]);
export const IconRightSchema = z.enum(["none", "arrow-right", "external"]);
