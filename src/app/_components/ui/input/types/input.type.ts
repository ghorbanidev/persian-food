import { InputHTMLAttributes } from "react";
import { ComponentBase } from "../../../types/component-base.type";

type InputVariant = "flat" | "bordered" | "underlined" | "faded";

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & Omit<ComponentBase, "variant"> & {
    label?: string;
    variant?: InputVariant;
    error?: boolean;
    errorMessage?: string;
    helperText?: string;
    direction?: "rtl" | "ltr";
}