import { StaticImageData } from "next/image";

export type TeamMember = {
    name: string;
    role: string;
    image: string | StaticImageData;
};

export type ProfileCardProps = {
    member: TeamMember;
};


export type ProfileCardListProps = {
    teamMembers: TeamMember[];
};