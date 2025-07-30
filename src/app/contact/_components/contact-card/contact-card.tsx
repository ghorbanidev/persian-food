import { ContactCardType } from "./types/contact-card.type";

export const ContactCard = ({ Icon, title, description }: ContactCardType) => {
    return (
        <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center text-center transition-all hover:-translate-y-1 hover:shadow-xl duration-300">
            <div className="p-4 bg-neutral rounded-full mb-4">
                <Icon className="text-primary" />
            </div>
            <h3 className="font-bold text-lg text-black">{title}</h3>
            <p className="text-neutral-dark text-sm mt-2">{description}</p>
        </div>
    );
}
