import { TextareaProps } from "@/app/_components/ui/textarea/types/textarea-props.type";
import { DeepMap, FieldError, FieldValues, Path, RegisterOptions, UseFormRegister } from "react-hook-form";

export type FormTextareaProps<TFormValues extends FieldValues> = Omit<TextareaProps, "name"> & {
    register: UseFormRegister<TFormValues>,
    name: Path<TFormValues>,
    rules?: RegisterOptions<TFormValues, Path<TFormValues>>
    errors?: Partial<DeepMap<TFormValues, FieldError>>
}