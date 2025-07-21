import Image from "next/image";
import { ProfileCardProps } from "./types/profile-card.types";


export function ProfileCard({ member }: ProfileCardProps) {
    return (
        <div className="flex items-center justify-center flex-col bg-white p-6 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 max-w-sm">
            <div className="relative flex size-28 mx-auto my-10">
                <Image
                    src={member.image}
                    alt={member.name}
                    layout="fill"
                    className="relative rounded-full object-cover z-10"
                />
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
            </div>
            <h3 className="text-xl font-semibold text-primary">{member.name}</h3>
            <p className="text-sm text-secondary mt-1">{member.role}</p>
        </div>
    );
}

