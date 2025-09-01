import { z } from "zod";

export const verifySchema = z.object({
    otp: z
        .string()
        .regex(/^[0-9]{6}$/, {
            message: "کد ورود باید دقیقا ۶ رقم باشد و فقط شامل اعداد باشد",
        }),
    login_token: z.string().optional(),
});
