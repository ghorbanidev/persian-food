"use client";

import classNames from "classnames";
import { Size } from "../../types/size.type";
import { TextareaProps } from "./types/textarea-props.type";


const TextareaSizeClasses: Record<Size, string> = {
    tiny: "textarea-size-xs",
    small: "textarea-size-sm",
    normal: "textarea-size-md",
    large: "textarea-size-lg",
};

const LabelSizeClasses: Record<Size, string> = {
    tiny: "textarea-label-size-xs",
    small: "textarea-label-size-sm",
    normal: "textarea-label-size-md",
    large: "textarea-label-size-lg",
};

export const Textarea: React.FC<TextareaProps> = ({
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
}) => {
    const textareaClass = classNames(
        "peer",
        "textarea-base",
        TextareaSizeClasses[size],
        `textarea-variant-${variant}`,
        {
            "textarea-error": error,
            "textarea-disabled": disabled,
        },
        className
    );

    const labelClass = classNames(
        "textarea-label",
        direction === "rtl" ? "textarea-label-rtl" : "textarea-label-ltr",
        LabelSizeClasses[size],
        {
            "textarea-label-error": error,
            "textarea-label-disabled": disabled,
            "textarea-label-variant-faded": variant === "faded",
            "textarea-label-variant-bordered": variant === "bordered",
        }
    );

    const containerClass = classNames(
        "textarea-container",
        direction === "rtl" ? "text-right" : "text-left"
    );

    return (
        <div className={containerClass}>
            <textarea
                {...props}
                placeholder=" "
                disabled={disabled}
                className={textareaClass}
                dir={direction}
            />
            {label && <label className={labelClass}>{label}</label>}

            <div className="textarea-helper">
                {error && errorMessage ? (
                    <p className="text-sm text-error">{errorMessage}</p>
                ) : helperText ? (
                    <p className="text-sm text-neutral-dark">{helperText}</p>
                ) : null}
            </div>
        </div>
    );
};
