import { ComponentBase } from "@/app/_components/types/component-base.type";
import { TextareaHTMLAttributes } from "react";

type InputVariant = "flat" | "bordered" | "underlined" | "faded";

export type TextareaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> & Omit<ComponentBase, "variant"> & {
    label?: string;
    variant?: InputVariant;
    error?: boolean;
    errorMessage?: string;
    helperText?: string;
    direction?: "rtl" | "ltr";
}
