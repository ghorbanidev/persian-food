"use client"

import { PaginationLink } from "@/types/pagination.type"
import { usePathname, useRouter } from "next/navigation"


export const Pagination = ({ links }: { links: PaginationLink[] }) => {
    const pathName = usePathname()
    const router = useRouter()

    function handlePage(page: string) {
        const params = new URLSearchParams()
        params.set("page", page)
        router.replace(`${pathName}?${params.toString()}`)
    }

    if (!links || links.length === 0) return null;

    return (
        <nav className="flex justify-center mt-6">
            <ul className="flex items-center gap-2">
                {links.slice(1, -1).map((link, index) => (
                    <li key={index}>
                        <button
                            onClick={() => handlePage(link.label)}
                            className={`w-10 h-10 flex items-center justify-center rounded-full border transition-colors
                                        ${link.active
                                    ? "bg-primary text-white border-primary"
                                    : "bg-white text-secondary border-primary hover:bg-primary-hover hover:text-white hover:border-primary-hover"}`}
                        >
                            {link.label}
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
