"use client"

import { Button } from "../button";
import { Textarea } from "../form/textarea";
import { Input } from "../input";

export const ContactForm = () => {
    return (
        <form className="flex-1 flex flex-col justify-between space-y-6">
            <Input
                type="text"
                label="نام شما"
                variant="underlined"
                size="normal"
                direction="rtl"
            />
            <Input
                type="email"
                label="ایمیل شما"
                variant="underlined"
                size="normal"
                direction="rtl"
            />
            <Textarea
                label="پیام شما"
                variant="underlined"
                size="normal"
                direction="rtl"
            />
            <div className="text-left">
                <Button type="submit" variant="primary" shape="circle">
                    ارسال پیام
                </Button>
            </div>
        </form>
    );
}