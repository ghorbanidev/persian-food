import { IconShoppingCart } from "../../ui/icons/icons"
import { HeaderUserSection } from "./header-user-section"
import { TopNavigation } from "./top-navigation"
import { MobileMenuProps } from "./types/header.types"

export const MobileMenu: React.FC<MobileMenuProps> = ({ isMenuOpen, onClose }) => {
    return (
        <>
            {/* Overlay for the sidebar menu */}
            <div
                className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
                onClick={onClose}
            ></div>

            {/* Sidebar menu itself */}
            <div className={`fixed top-0 left-0 z-50 h-full w-64 bg-secondary text-black shadow-xl pt-20 md:pt-5 px-6 flex flex-col gap-14 transition-transform duration-300 ease-in-out ${isMenuOpen ? "translate-x-0" : "-translate-x-full"} lg:hidden`}>

                {/* Close button for the sidebar menu */}
                <button onClick={onClose} className="absolute bottom-6 right-4 shadow-md cursor-pointer bg-white size-8 rounded-lg text-black flex items-center justify-center text-1xl w-10/12">
                    بستن منو
                </button>
                <TopNavigation />
                <div className="flex items-center justify-center gap-4">
                    <IconShoppingCart className="size-8 text-primary hover:text-primary-hover transition-colors duration-300 cursor-pointer" />
                    <HeaderUserSection />
                </div>
            </div>
        </>
    )
}