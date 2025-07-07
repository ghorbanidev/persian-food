"use server"

import { API_URL } from "@/configs/global";
import { OperationResult } from "@/types/operation-result";

export async function contactAction(
    formState: OperationResult<string> | null,
    formData: FormData
): Promise<OperationResult<string>> {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const subject = formData.get("subject") as string;
    const text = formData.get("message") as string;

    const res = await fetch(`${API_URL}/contact-us`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "accept": "application/json"
        },

        body: JSON.stringify({
            name,
            email,
            subject,
            text
        })
    });

    const data = await res.json();
    console.log("Contact Action Response:", data);


    if (data.status === "success") {
        return {
            status: data.status,
            message: "پیام شما با موفقیت ارسال شد!",
            data: null
        }
    } else {
        return {
            status: data.status,
            message: "خطا در ارسال پیام. لطفا دوباره تلاش کنید.",
            data: null
        }
    }
}