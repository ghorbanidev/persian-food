"use client"

import { usePathname } from "next/navigation";
import { IconEnvelope, IconFacebook, IconInstagram, IconLinkedin, IconMap, IconPhone, IconPinterest, IconTwitter } from "../../ui/icons/icons";

export const Footer = () => {

    const pathName = usePathname()

    if (pathName === "/signin" || pathName === "/verify") {
        return null;
    }

    return (
        <footer className="bg-secondary text-white pt-12 pb-6">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row md:justify-between gap-10">
                    <div className="md:w-1/3 text-center flex flex-col items-center md:mb-10">
                        <h4 className="text-2xl font-bold mb-6">تماس با ما</h4>
                        <div className="space-y-3 text-sm">
                            <a href="#" className="flex justify-center items-center gap-2 hover:text-primary transition">
                                <IconMap />
                                <span>تهران، خیابان ولیعصر، کوچه گل‌رضا، پلاک ۲۳</span>
                            </a>
                            <a href="#" className="flex justify-center items-center gap-2 hover:text-primary transition">
                                <IconPhone />
                                <p dir="ltr" className="m-0">۰۲۱-۱۲۳۴۵۶۷۸</p>
                            </a>
                            <a href="#" className="flex justify-center items-center gap-2 hover:text-primary transition">
                                <IconEnvelope />
                                <span>info@PersianFood.com</span>
                            </a>
                        </div>
                    </div>

                    <div className="md:w-1/3 text-center">
                        <h2 className="text-3xl font-bold text-white block mb-6">
                            Persian Food
                        </h2>
                        <p className="text-sm text-white mb-4 leading-relaxed">
                            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.
                        </p>
                        <div className="flex justify-center gap-2 text-xl">
                            <span className="border-2 border-brand-facebook bg-white rounded-full p-2 cursor-pointer">
                                <IconFacebook className="text-brand-facebook" />
                            </span>

                            <span className="border-2 border-brand-twitter bg-white rounded-full p-2 cursor-pointer">
                                <IconTwitter className="text-brand-twitter" />
                            </span>

                            <span className="border-2 border-brand-linkedin bg-white rounded-full p-2 cursor-pointer">
                                <IconLinkedin className="text-brand-linkedin" />
                            </span>

                            <span className="border-2 border-brand-instagram bg-white rounded-full p-2 cursor-pointer">
                                <IconInstagram className="text-brand-instagram" />
                            </span>

                            <span className="border-2 border-brand-pinterest bg-white rounded-full p-2 cursor-pointer">
                                <IconPinterest className="text-brand-pinterest font-bold" />
                            </span>
                        </div>
                    </div>

                    <div className="md:w-1/3 text-center">
                        <h4 className="text-2xl font-bold mb-6">ساعت کاری</h4>
                        <p className="text-sm text-white mb-1">هر روز</p>
                        <p className="text-sm text-white">10:00 صبح تا 12:00 شب</p>
                    </div>
                </div>

                <div className="border-t border-neutral-dark mt-10 pt-4 text-center text-sm text-neutral">
                    لورم ایپسوم متن ساختگی با تولید سادگی
                </div>
            </div>
        </footer>
    );
}