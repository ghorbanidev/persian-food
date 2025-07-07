import { FieldValues, get } from "react-hook-form"
import { FormInputProps } from "./types/form-input.types"
import { Input } from "../../ui/input";

const FormInput = <TFormValues extends FieldValues>({
    name,
    register,
    rules,
    errors,
    ...rest
}: FormInputProps<TFormValues>) => {

    const error = get(errors, name)
    const hasError = !!error;

    return (
        <Input
            {...register(name, rules)}
            {...rest}
            error={hasError}
            errorMessage={error?.message}
        />
    )
}

export default FormInput