"use client"

import { useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/app/_components/ui/button"
import { Input } from "@/app/_components/ui/input"
import { IconClose, IconSearch } from '@/app/_components/ui/icons/icons';

export default function Search() {
    const [term, setTerm] = useState<string>("")
    const pathName = usePathname()
    const router = useRouter()
    const searchParams = useSearchParams()

    function handleSearch(remove: boolean): void {
        const params = new URLSearchParams(searchParams)

        params.delete("page")

        if (remove) {
            params.delete("search")
            setTerm("")
        } else {
            params.set("search", term)
        }

        router.replace(`${pathName}?${params.toString()}`)
    }

    return (
        <div className="w-full max-w-md">
            <div className="flex justify-start">
                <span className="block text-sm font-medium text-secondary">
                    جستجو
                </span>
                {/* Clear Search Icon */}
                {searchParams.has("search") && (
                    <button
                        onClick={() => handleSearch(true)}
                        className="text-error hover:text-error-hover"
                    >
                        <IconClose />
                    </button>
                )}
            </div>

            <div className="relative flex items-center">

                <Input variant="underlined" direction="rtl" type="search" value={term} onChange={(e) => setTerm(e.target.value)} />

                {/* Search Button */}
                <Button
                    onClick={() => term !== "" && handleSearch(false)}
                    className="absolute left-1 top-2"
                    variant="primary"
                    shape="square"
                    size="small"
                >
                    <IconSearch />
                </Button>
            </div>
        </div>
    )
}
