import z from "zod";

export const textSchema = z.string().min(0);
export const optionalTextSchema = z.string().optional();
