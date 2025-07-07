import { z } from "zod";
import { contactSchema } from "./contact-form.schema";

export type ContactFormValues = z.infer<typeof contactSchema>;