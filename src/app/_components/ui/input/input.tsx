"use client";

import classNames from "classnames";
import { Size } from "../../types/size.type";
import { InputProps } from "./types/input.type";
import { forwardRef } from "react";

const InputSizeClasses: Record<Size, string> = {
    tiny: "input-size-xs",
    small: "input-size-sm",
    normal: "input-size-md",
    large: "input-size-lg",
}

const LabelSizeClasses: Record<Size, string> = {
    tiny: "input-label-size-xs",
    small: "input-label-size-sm",
    normal: "input-label-size-md",
    large: "input-label-size-lg",
}

export const Input: React.FC<InputProps> = forwardRef<HTMLInputElement, InputProps>(({
    label,
    variant = "flat",
    size = "normal",
    error = false,
    errorMessage,
    helperText,
    direction = "ltr",
    disabled = false,
    className,
    ...props
}, ref) => {

    const inputClass = classNames(
        "peer",
        "input-base",
        { [`${InputSizeClasses[size]}`]: size },
        `input-variant-${variant}`,
        error && "input-error",
        disabled && "input-disabled",
        className
    );

    const labelClass = classNames(
        "input-label",
        direction === "rtl" ? "input-label-rtl" : "input-label-ltr",
        error && "input-label-error",
        disabled && "input-label-disabled",
        { [`${LabelSizeClasses[size]}`]: size },
        variant === "faded" && "input-label-variant-faded",
        variant === "bordered" && "input-label-variant-bordered"
    );

    const containerClass = classNames(
        "input-container",
        direction === "rtl" ? "text-right" : "text-left"
    );

    return (
        <div className={containerClass}>
            <input
                ref={ref}
                {...props}
                placeholder=" "
                disabled={disabled}
                className={inputClass}
                dir={direction}
            />
            {label && <label className={labelClass}>{label}</label>}

            <div className="input-helper">
                {error && errorMessage ? (
                    <p className="text-sm text-error">{errorMessage}</p>
                ) : helperText ? (
                    <p className="text-sm text-neutral-dark">{helperText}</p>
                ) : null}
            </div>
        </div>
    );
})

Input.displayName = "Input";