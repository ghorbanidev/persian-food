"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MobileMenu } from './mobile-menu';
import { DesktopMenu } from './desktop-menu';
import { IconHumburgerMenu } from "../../ui/icons/icons";
import { usePathname } from "next/navigation";

export const Header: React.FC = () => {
    const [isMenuOpen, setMenuOpen] = useState<boolean>(false);

    const pathname = usePathname();

    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);


    const toggleMenu = (): void => setMenuOpen((prev) => !prev);
    const closeMenu = (): void => setMenuOpen(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 py-4 mb-20 px-4 lg:container">
            <nav className="flex items-center justify-between lg:gap-80 bg-white/10 backdrop-blur-md py-4 px-6 rounded-full shadow-lg">
                <Link
                    href="/"
                    className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gradient-first to-gradient-second"
                >
                    Persian Food
                </Link>

                {/* Hamburger Menu Button */}
                <button className="lg:hidden text-accent cursor-pointer" onClick={toggleMenu}>
                    <IconHumburgerMenu className="size-8" />
                </button>

                {/* Navigation Menu (Desktop) */}
                <DesktopMenu />
            </nav>

            {/* Sidebar Navigation Menu (Mobile) */}
            <MobileMenu isMenuOpen={isMenuOpen} onClose={closeMenu} />
        </header>
    );
};