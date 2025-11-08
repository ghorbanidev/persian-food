"use client"

import { Button } from '@/app/_components/ui/button';
import FormInput from './../../../_components/form-elements/input-form/form-input';
import { useActionState, useEffect, useRef, useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { VerifyUserModel } from '../types/verify.types';
import { verifySchema } from '../types/verify.schema';
import { resendCode, verify } from '@/actions/auth';
import { getSession } from 'next-auth/react';
import { useNotificationStore } from '@/stores/notification.store';
import { Timer } from '@/app/_components/ui/timer/timer';
import { TimerRef } from '@/app/_components/ui/timer/timer.types';
import Link from 'next/link';


const getTwoMinutesFromNow = () => {
    const time = new Date();
    time.setSeconds(time.getSeconds() + 120);
    return time;
};

export const VerifyForm = () => {
    const {
        register,
        handleSubmit,
        resetField,
        formState: { errors },
    } = useForm<VerifyUserModel>({
        mode: "all",
        resolver: zodResolver(verifySchema)
    });

    const [login_token, setLoginToken] = useState<string | undefined>(undefined);
    const [showResendCode, setShowResendCode] = useState<boolean>(false);

    const [verifyState, verifyAction] = useActionState(verify, undefined);
    const [resendCodeState, resendCodeAction] = useActionState(resendCode, undefined);

    const [isPending, startTransition] = useTransition();
    const timerRef = useRef<TimerRef>(null);

    const router = useRouter();

    const showNotification = useNotificationStore(
        (state) => state.showNotification
    );


    useEffect(() => {
        const token = JSON.parse(sessionStorage.getItem("login_token")!);

        if (token) {
            setLoginToken(token);
        } else {
            router.push("/signin");
        }

        if (verifyState && !verifyState.isSuccess && verifyState.error) {
            const { error } = verifyState;

            if (error.errors && typeof error.errors === "object" && !Array.isArray(error.errors)) {
                const otpMessage = error.errors["otp"]?.[0];

                if (otpMessage) {
                    showNotification({
                        message: otpMessage,
                        type: "error",
                    });
                }
            } else if (typeof error.errors === "string") {
                showNotification({
                    message: error.errors,
                    type: "error",
                });
            } else if (error.detail) {
                showNotification({
                    message: error.detail,
                    type: "error",
                });
            }
        }
        else if (verifyState && verifyState.isSuccess) {
            const fetchSession = async () => await getSession();
            fetchSession();

            sessionStorage.removeItem("login_token");
            router.push("/");

            showNotification({
                message: "شما با موفقیت وارد شدید",
                type: "success",
            });
        }
    }, [verifyState, showNotification, router, login_token]);



    useEffect(() => {
        if (resendCodeState?.response?.login_token) {

            const newToken = resendCodeState.response.login_token;
            sessionStorage.setItem("login_token", JSON.stringify(newToken));

            setLoginToken(newToken);

            showNotification({
                message: "کد جدید برای شما ارسال شد",
                type: "info",
            });

        }
    }, [resendCodeState, showNotification]);


    const onSubmit = (data: VerifyUserModel) => {
        data.login_token = login_token
        startTransition(async () => {
            await verifyAction({
                otp: data.otp,
                login_token: data.login_token
            });
        });
    };

    const resendAuthCode = () => {
        timerRef.current?.restart(getTwoMinutesFromNow());
        setShowResendCode(false);
        resetField("otp");
        startTransition(async () => {
            await resendCodeAction(login_token!);
        });
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
        >
            <div className="relative">
                <FormInput
                    type="text"
                    label="کد ورود"
                    variant="bordered"
                    size="normal"
                    direction="rtl"
                    register={register}
                    name="otp"
                    errors={errors}
                />
            </div>

            <Timer
                ref={timerRef}
                className="mb-12"
                size="small"
                onExpire={() => { setShowResendCode(true) }}
                expiryTimestamp={getTwoMinutesFromNow()}
                showDays={false}
                showHours={false}
                variant="primary"
            />

            <div className="flex flex-col gap-4">
                <Button
                    isLink={true}
                    isDisabled={!showResendCode}
                    onClick={resendAuthCode}
                >
                    ارسال مجدد کد تایید
                </Button>

                <Button
                    variant='primary'
                    size='normal'
                    shape='full'
                    type='submit'
                    isLoading={isPending}
                    loadingText="در حال ارسال پیام"
                    loadingType="spinner"
                    isDisabled={isPending}
                >
                    ارسال کد ورود
                </Button>

                <div className="flex items-start gap-1 justify-center mt-auto">
                    <span>برای اصلاح شماره موبایل</span>
                    <Link className="text-primary text-bold" href="/signin">اینجا</Link>
                    <span>کلیک کنید</span>
                </div>
            </div>
        </form>
    )
}