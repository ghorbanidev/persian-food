import { IconEnvelope, IconMap, IconPhone } from "@/app/_components/ui/icons/icons";
import { ContactCardType } from "../types/contact-card.type";

export const contactCardData: ContactCardType[] = [
    {
        Icon: IconPhone,
        title: "تلفن تماس",
        description: "021-12345678",
    },
    {
        Icon: IconEnvelope,
        title: "ایمیل",
        description: "info@example.com",
    },
    {
        Icon: IconMap,
        title: "آدرس دفتر",
        description: "تهران، خیابان ولیعصر، کوچه گل‌رضا، پلاک 23",
    },
];
