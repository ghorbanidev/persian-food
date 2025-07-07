"use client"

import { NavigationMenuItem } from "@/types/navigation-menu-item.types";
import Link from "next/link";
import { usePathname } from "next/navigation";


export const TopNavigation: React.FC = () => {
    const menuItems: NavigationMenuItem[] = [
        { title: "صفحه اصلی", href: "/" },
        { title: "منو", href: "/menu" },
        { title: " درباره ما", href: "/about" },
        { title: " تماس با ما", href: "/contact" },
    ];

    const pathname = usePathname();

    return (
        <ul className={"text-center flex flex-col lg:flex-row gap-8 p-4 max-h-96 md:max-h-52 overflow-y-auto"}>
            {menuItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                    <li key={`navigation-${item.href}`}>
                        <Link
                            href={item.href}
                            className={`${isActive ? "text-primary" : "text-white"} hover:text-primary-hover transition-colors duration-300`}
                        >
                            {item.title}
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}