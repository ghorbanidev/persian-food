"use client"

import { getSession, useSession } from "next-auth/react"
import { Button } from "../../ui/button"
import { useRouter } from "next/navigation"
import { IconLogOut } from "../../ui/icons/icons"
import { logout } from "@/actions/auth"
import { useActionState, useEffect, useTransition } from "react"
import { useNotificationStore } from "@/stores/notification.store"

export const HeaderUserSection: React.FC = () => {
    const router = useRouter()
    const { data: session } = useSession()

    const [logOutState, action] = useActionState(logout, undefined);
    const [isPending, startTransition] = useTransition();

    const showNotification = useNotificationStore(
        (state) => state.showNotification
    );


    useEffect(() => {
        if (logOutState?.isSuccess) {
            showNotification({
                message: "شما با موفقیت خارج شدید",
                type: "success",
            });

            const fetchSession = async () => await getSession();
            fetchSession();
        }
    }, [logOutState, showNotification]);


    function logOutAction() {
        startTransition(async () => {
            await action();
        });
    }

    return (
        session?.user ? (
            <div className="flex items-center border rounded-lg border-primary lg:border-none w-full">
                <Button
                    onClick={() => router.push("/profile")}
                    className="flex justify-center items-center"
                    type="button"
                    size="normal"
                    variant="primary"
                    shape="full"
                >
                    {session.user?.name}
                </Button>

                <form action={logOutAction} className="flex items-center justify-center">
                    <Button size="normal" shape="full" isDisabled={isPending} onClick={logOutAction} type="button">
                        <p className="md:hidden">خروج</p>
                        <IconLogOut className="hidden md:inline size-8 text-white lg:text-primary hover:text-primary-hover transition-colors duration-300 cursor-pointer" />
                    </Button>
                </form>
            </div>
        ) : (
            <Button
                onClick={() => router.push("/signin")}
                className="flex justify-center items-center"
                type="button"
                size="normal"
                variant="primary"
                shape="full"
            >
                ورود
            </Button>
        )
    )

}

