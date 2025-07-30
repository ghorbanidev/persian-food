import Image from "next/image";
import { ContactForm } from "../_components/forms/contact-form";
import MapWrapper from "../_components/ui/map/map-wrapper";
import BGHero from "../../../public/images/hero-bg.jpg";
import { contactCardData } from './_components/contact-card/data/contact-card.data';
import { ContactCard } from "./_components/contact-card/contact-card";

export default function ContactPage() {
    return (
        <div className="relative bg-secondary">
            {/* Hero Section */}
            <section className="relative overflow-hidden  py-24 px-6 md:px-16 lg:px-32">
                <Image
                    src={BGHero}
                    className="object-cover z-0 blur-md"
                    fill
                    priority
                    alt="hero-iamge-background"
                />
                <div className="relative z-10 text-center my-10">
                    <h1 className=" mb-5 text-4xl md:text-5xl font-extrabold text-primary">
                        تماس با ما
                    </h1>
                    <p className="mt-4 text-lg text-white max-w-2xl mx-auto">
                        خوشحال می‌شویم صدای شما را بشنویم — چه سوالی دارید یا پیشنهادی؟ اینجا در کنار شما هستیم.
                    </p>
                </div>
            </section>

            {/* Contact Cards */}
            <section className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 -mt-20 px-6 md:px-16 lg:px-32">
                {contactCardData.map((item, index) => (
                    <ContactCard
                        key={`${item.title}-${index}`}
                        Icon={item.Icon}
                        title={item.title}
                        description={item.description}
                    />
                ))}

            </section>

            {/* Contact Form & Map */}
            <div className="container my-20">
                <div className="flex flex-col lg:flex-row gap-10">
                    <div className="bg-white flex-1 py-10 px-14 rounded-3xl shadow-lg">
                        <ContactForm />
                    </div>
                    <div className="flex-1 shadow-xl rounded-2xl min-h-half-screen relative overflow-hidden">
                        <MapWrapper lat={35.700105} lng={51.400394} title="Persian Food" />
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div>
                <div className="h-1 w-2/3 mx-auto animation bg-gradient-to-r from-pink-500 via-blue-500 to-green-500 rounded-full opacity-50" />
            </div>
        </div>
    )
}


