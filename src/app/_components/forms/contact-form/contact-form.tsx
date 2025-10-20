"use client"

import { Button } from "../../ui/button";
import { useForm } from "react-hook-form";
import FormInput from './../../form-elements/input-form/form-input';
import { ContactFormValues } from "./types/contact-form.types";
import { contactSchema } from "./types/contact-form.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormTextarea } from "../../form-elements";
import { useActionState, useEffect, useTransition } from "react";
import { contactAction } from "@/actions/contact-form/contact";
import { useNotificationStore } from "@/stores/notification.store";

export const ContactForm = () => {

    const [formState, action] = useActionState(contactAction, null);
    const [isPending, startTransition] = useTransition();

    const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormValues>({
        mode: "all",
        resolver: zodResolver(contactSchema)
    })

    const showNotification = useNotificationStore(
        (state) => state.showNotification
    );

    useEffect(() => {
        if (formState) {
            if (formState?.isSuccess === true) {
                reset(); // Reset the form on success
                // Handle success, e.g., show a success message
                showNotification({
                    message: "پیام با موفقیت ارسال شد",
                    type: "success",
                });
            } else {
                // Handle error, e.g., show an error message
                showNotification({
                    message: "خطا در ارسال پیام",
                    type: "error",
                });
            }
        }
    }, [formState, reset, showNotification]);

    const onSubmit = (data: ContactFormValues) => {
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("email", data.email);
        formData.append("subject", data.subject);
        formData.append("text", data.text);

        startTransition(() => {
            action(formData);
        });
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex-1 flex flex-col justify-between space-y-6">
            <FormInput<ContactFormValues>
                type="text"
                label="نام"
                variant="underlined"
                size="normal"
                direction="rtl"
                autoComplete="off"
                register={register}
                name="name"
                errors={errors}
            />

            <FormInput<ContactFormValues>
                type="email"
                label="ایمیل"
                variant="underlined"
                size="normal"
                direction="rtl"
                autoComplete="off"
                register={register}
                name="email"
                errors={errors}
            />

            <FormInput<ContactFormValues>
                type="text"
                label="موضوع"
                variant="underlined"
                size="normal"
                direction="rtl"
                autoComplete="off"
                register={register}
                name="subject"
                errors={errors}
            />

            <FormTextarea<ContactFormValues>
                register={register}
                name="text"
                errors={errors}
                minLength={10}
                maxLength={1000}
                label="پیام شما"
                variant="underlined"
                size="normal"
                direction="rtl"
                autoComplete="off"
            />

            <div className="text-left">
                <Button type="submit" isLoading={isPending} loadingText="در حال ارسال پیام" loadingType="spinner" isDisabled={isPending} variant="primary" shape="circle">
                    ارسال پیام
                </Button>
            </div>
        </form>
    )

}