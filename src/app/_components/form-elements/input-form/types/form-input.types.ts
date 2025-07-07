import { InputProps } from "@/app/_components/ui/input/types/input.type";
import { DeepMap, FieldError, FieldValues, Path, RegisterOptions, UseFormRegister } from "react-hook-form";

export type FormInputProps<TFormValues extends FieldValues> = Omit<InputProps, "name"> & {
    register: UseFormRegister<TFormValues>,
    name: Path<TFormValues>,
    rules?: RegisterOptions<TFormValues, Path<TFormValues>>
    errors?: Partial<DeepMap<TFormValues, FieldError>>
}