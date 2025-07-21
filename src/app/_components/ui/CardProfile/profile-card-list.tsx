import { ProfileCard } from "./profile-card";
import { ProfileCardListProps } from "./types/profile-card.types";


export function ProfileCardList({ teamMembers }: ProfileCardListProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {teamMembers.map((member, index) => (
                <ProfileCard key={index} member={member} />
            ))}
        </div>
    );
}
