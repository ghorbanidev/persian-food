import { ButtonHTMLAttributes } from "react";
import { ComponentBase } from "../../types/component-base.type";
import { LoadingBehavior } from "../../types/loading-behavior.type";

export type ButtonShape = "default" | "wide" | "full" | "rounded" | "square" | "circle";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ComponentBase & LoadingBehavior & {
    isOutline?: boolean;
    shape?: ButtonShape;
    isLink?: boolean;
}