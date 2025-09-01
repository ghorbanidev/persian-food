import { z } from 'zod';

export const signInSchema = z.object({
    cellphone: z.string()
        .regex(/^09[0-9]{9}$/, {
            message: 'شماره موبایل باید 11 رقم باشد و فرمت آن صحیح باشد'
        })
})