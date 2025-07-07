import { IconShoppingCart } from "../../ui/icons/icons"
import { HeaderUserSection } from "./header-user-section"
import { TopNavigation } from "./top-navigation"


export const DesktopMenu: React.FC = () => {
    return (
        <div className="hidden lg:flex lg:flex-5/12 items-center justify-between">
            <TopNavigation />
            <div className="flex items-center gap-4">
                <IconShoppingCart className="size-8 text-primary hover:text-primary-hover transition-colors duration-300 cursor-pointer" />
                <HeaderUserSection />
            </div>
        </div>
    )
}