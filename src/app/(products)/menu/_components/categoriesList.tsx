"use client"

import { useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import { CategoryItem } from "./_types/categoriy.type"
import { getCategories } from "@/actions/product"
import { Loading } from "@/app/_components/ui/loading"

export const CategoriesList = () => {

    const pathName = usePathname()
    const router = useRouter()
    const searchParams = useSearchParams()

    const [activeCategory, setActiveCategory] = useState<string | null>(
        searchParams.get("category") || null
    )

    function handleClick(categoryId: string) {
        const params = new URLSearchParams(searchParams)
        params.set("category", categoryId)
        params.delete("page")
        router.replace(`${pathName}?${params.toString()}`)
        setActiveCategory(categoryId)
    }

    const { data, isLoading } = useQuery({
        queryKey: ["categories"],
        queryFn: getCategories,
        staleTime: 1000 * 60 * 60,
        gcTime: 1000 * 60 * 30,
    })

    return (
        <div className="mt-5 w-full max-w-xs">
            <div className="text-sm font-medium text-secondary mb-3">دسته بندی</div>
            <ul>
                {data?.response && data.response.map((category: CategoryItem) => (
                    <li
                        key={category.id}
                        onClick={() => handleClick(category.id)}
                        className={`cursor-pointer list-item px-2 py-1 rounded transition ${activeCategory === category.id
                            ? "text-primary font-semibold"
                            : "text-secondary hover:text-primary"
                            }`}
                    >
                        {category.name}
                    </li>
                ))}
            </ul>

            {isLoading && (
                <Loading />
            )}
        </div>
    )
}
