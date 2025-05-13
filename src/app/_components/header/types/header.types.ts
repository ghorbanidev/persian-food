type MobileNavigationMenu = {
    isMenuOpen: boolean;
    onClose?: () => void;
    onToggle?: () => void;
}


export type MobileMenuProps = Omit<MobileNavigationMenu, "onToggle">;