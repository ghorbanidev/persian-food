import { FieldValues, get } from "react-hook-form"
import { Textarea } from "../../ui/textarea";
import { FormTextareaProps } from "./types/form-textarea.types";

const FormTextarea = <TFormValues extends FieldValues>({
    name,
    register,
    rules,
    errors,
    ...rest
}: FormTextareaProps<TFormValues>) => {

    const error = get(errors, name)
    const hasError = !!error;

    return (
        <Textarea
            {...register(name, rules)}
            {...rest}
            error={hasError}
            errorMessage={error?.message}
        />
    )
}

export default FormTextarea;