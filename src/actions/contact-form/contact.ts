"use server"

import { ApiResponse, OperationResult } from "@/types/operation-result";
import { serverActionWrapper } from "../server-action-wrapper";
import { createData } from "@/core/http-service/http-service";
import { ContactFormValues } from "@/app/_components/forms/contact-form/types/contact-form.types";

export async function contactAction(
    prevState: OperationResult<ApiResponse<string>> | null,
    formData: FormData
) {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const subject = formData.get("subject") as string;
    const text = formData.get("text") as string;

    return serverActionWrapper(
        async () => await createData<ContactFormValues, ApiResponse<string>>(
            "contact-us",
            {
                name,
                email,
                subject,
                text
            }))
}