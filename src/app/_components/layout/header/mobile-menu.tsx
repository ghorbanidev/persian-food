"use client"

import { useRouter } from "next/navigation"
import { Button } from "../../ui/button"
import { IconShoppingCart } from "../../ui/icons/icons"
import { HeaderUserSection } from "./header-user-section"
import { TopNavigation } from "./top-navigation"
import { MobileMenuProps } from "./types/header.types"


export const MobileMenu: React.FC<MobileMenuProps> = ({ isMenuOpen, onClose }) => {

    const router = useRouter()

    return (
        <>
            {/* Overlay for the sidebar menu */}
            <div
                className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
                onClick={onClose}
            ></div>

            {/* Sidebar menu itself */}
            <div className={`fixed top-0 left-0 z-50 h-full w-64 bg-secondary text-black shadow-xl pt-20 md:pt-5 px-6 flex flex-col justify-between gap-14 md:gap-6 transition-transform duration-300 ease-in-out ${isMenuOpen ? "translate-x-0" : "-translate-x-full"} lg:hidden`}>

                <TopNavigation />
                <div>
                    <div className="flex items-center justify-center flex-col gap-4 mb-28 md:mb-20">
                        <Button variant="primary" size="normal" shape="full" onClick={() => router.push("/cart")}>
                            <span>سبد خرید</span>
                            <IconShoppingCart className="size-8 text-white hover:text-primary-hover transition-colors duration-300 cursor-pointer" />
                        </Button>
                        <HeaderUserSection />
                    </div>
                    {/* Close button for the sidebar menu */}
                    <button onClick={onClose} className="absolute bottom-6 right-6 shadow-md cursor-pointer bg-white size-8 rounded-lg text-black flex items-center justify-center text-1xl w-10/12">
                        بستن منو
                    </button>
                </div>
            </div>
        </>
    )
}