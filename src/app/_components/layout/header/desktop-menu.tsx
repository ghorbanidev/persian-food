import { useCartStore } from "@/stores/cart.store";
import { IconShoppingCart } from "../../ui/icons/icons"
import { HeaderUserSection } from "./header-user-section"
import { TopNavigation } from "./top-navigation"
import Link from 'next/link';


export const DesktopMenu: React.FC = () => {

    const productCount = useCartStore((state) => state.cart.length);

    return (
        <div className="hidden lg:flex lg:flex-5/12 items-center justify-between">
            <TopNavigation />
            <div className="flex items-center gap-4">
                <Link href="/cart">
                    <div className="relative">
                        {
                            productCount >= 1 &&
                            <span className="absolute -top-4 left-5 inline-flex items-center rounded-full bg-primary/80 px-2 py-1 text-xs font-medium text-white inset-ring inset-ring-primary/90">{productCount}</span>
                        }
                        <IconShoppingCart className="size-8 text-primary hover:text-primary-hover transition-colors duration-300 cursor-pointer" />
                    </div>
                </Link>
                <HeaderUserSection />
            </div>
        </div>
    )
}