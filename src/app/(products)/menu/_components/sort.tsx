"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { ProductSort } from "./_types/product-sort.type"


export default function Sort() {
    
    const pathName = usePathname()
    const router = useRouter()
    const searchParams = useSearchParams()

    function handleClick(type: ProductSort) {
        const params = new URLSearchParams(searchParams)
        params.set("sortBy", type)
        params.delete("page")
        router.replace(`${pathName}?${params.toString()}`)
    }

    return (
        <div className="mt-5 w-full max-w-md">
            <label className="block mb-3 text-sm font-medium text-secondary">
                مرتب سازی
            </label>

            <div className="space-y-3">
                {/* بیشترین قیمت */}
                <label className="flex items-center gap-2 cursor-pointer">
                    <input
                        defaultChecked={
                            searchParams.has("sortBy") &&
                            searchParams.get("sortBy") === "max"
                        }
                        onClick={() => handleClick("max")}
                        type="radio"
                        name="sortBy"
                    />
                    <span className="text-sm text-secondary">بیشترین قیمت</span>
                </label>

                {/* کمترین قیمت */}
                <label className="flex items-center gap-2 cursor-pointer">
                    <input
                        defaultChecked={
                            searchParams.has("sortBy") &&
                            searchParams.get("sortBy") === "min"
                        }
                        onClick={() => handleClick("min")}
                        type="radio"
                        name="sortBy"
                    />
                    <span className="text-sm text-secondary">کمترین قیمت</span>
                </label>

                {/* پرفروش‌ترین */}
                <label className="flex items-center gap-2 cursor-pointer">
                    <input
                        defaultChecked={
                            searchParams.has("sortBy") &&
                            searchParams.get("sortBy") === "bestseller"
                        }
                        onClick={() => handleClick("bestseller")}
                        type="radio"
                        name="sortBy"
                    />
                    <span className="text-sm text-secondary">پرفروش‌ترین</span>
                </label>

                {/* با تخفیف */}
                <label className="flex items-center gap-2 cursor-pointer">
                    <input
                        defaultChecked={
                            searchParams.has("sortBy") &&
                            searchParams.get("sortBy") === "sale"
                        }
                        onClick={() => handleClick("sale")}
                        type="radio"
                        name="sortBy"
                    />
                    <span className="text-sm text-secondary">با تخفیف</span>
                </label>
            </div>
        </div>
    )
}
