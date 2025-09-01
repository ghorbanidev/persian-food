import { Button } from '@/app/_components/ui/button';
import FormInput from './../../../_components/form-elements/input-form/form-input';
import { useActionState, useEffect, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { SignIn } from '../types/signin.types';
import { signInSchema } from '../types/signin.schema';
import { signInAction } from '@/actions/auth';
import { useNotificationStore } from '@/stores/notification.store';


export const SignInForm = () => {

    const {
        register,
        handleSubmit,
        formState: { errors },
        getValues,
    } = useForm<SignIn>({
        mode: "all",
        resolver: zodResolver(signInSchema),
    });

    const [formState, action] = useActionState(signInAction, null);
    const [isPending, startTransition] = useTransition();

    const router = useRouter();

    const showNotification = useNotificationStore(
        (state) => state.showNotification
    );
    

    useEffect(() => {
        if (formState && !formState.isSuccess && formState.error) {
            showNotification({
                // FIXME : message value should be refactor
                // message: formState.error?.errors!,
                message: typeof formState.error?.errors === "string"
                    ? formState.error.errors
                    : Object.values(formState.error?.errors || {})
                        .flat()
                        .join("، "),
                type: "error",
            });
        } else if (formState && formState.isSuccess) {
            sessionStorage.setItem("login_token", JSON.stringify(formState.response?.login_token));

            showNotification({
                message: "کد تایید به شماره شما ارسال شد",
                type: "info",
            });

            router.push("/verify");
        }
    }, [
        formState,
        showNotification,
        router,
        getValues
    ]);

    const onSubmit = (data: SignIn) => {
        const formData = new FormData();
        formData.append("cellphone", data.cellphone);

        startTransition(async () => {
            await action(formData);
        });
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
        >
            <div className="relative">
                <FormInput
                    type="tel"
                    label="تلفن همراه"
                    variant="bordered"
                    size="normal"
                    direction="rtl"
                    register={register}
                    name="cellphone"
                    errors={errors}
                />
            </div>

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
                دریافت کد ورود
            </Button>
        </form>
    )
}