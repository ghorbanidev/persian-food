"use client"

import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { SetAddressType } from "./_types/address-props.type"
import { getAddresses } from "@/actions/cart"
import type { Address } from "@/types/addresses.interface"
import { Loading } from "@/app/_components/ui/loading"

export default function Address({ setAddressId }: { setAddressId: SetAddressType }) {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["addresses"],
        queryFn: getAddresses,
        staleTime: 1000 * 60 * 10,
    })

    if (isLoading) {
        return <Loading variant="primary" />
    }

    if (isError || data?.isSuccess == false) {
        return (
            <div className="text-error">
                خطا در دریافت آدرس‌ها: {error instanceof Error ? error.message : "خطای ناشناخته"}
            </div>
        )
    }

    const addresses: Address[] = Array.isArray(data?.response) ? data.response : []


    if (addresses.length === 0) {
        return (
            <Link href="/profile/addresses" className="text-primary">
                ایجاد آدرس
            </Link>
        )
    }

    return (
        <div className="flex items-center justify-between gap-2">
            <div>انتخاب آدرس :</div>
            <select
                onChange={(e) => setAddressId(e.target.value)}
                style={{ width: "200px" }}
                className="border-2 border-primary rounded-md px-2"
                defaultValue="انتخاب آدرس"
            >
                <option disabled>انتخاب آدرس</option>
                {addresses.map((address) => (
                    <option key={address.id} value={address.id}>
                        {address.title}
                    </option>
                ))}
            </select>
        </div>
    )
}
