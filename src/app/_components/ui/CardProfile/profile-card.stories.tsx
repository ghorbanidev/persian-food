import type { Meta, StoryObj } from "@storybook/react";
import Person1 from "../../../../../public/images/team-1.jpg"
import Person2 from "../../../../../public/images/team-2.jpg"
import Person3 from "../../../../../public/images/team-3.jpg"
import { ProfileCard } from "./profile-card";
import { TeamMember } from "./types/profile-card.types";
import { ProfileCardList } from "./profile-card-list";


const meta: Meta<typeof ProfileCard> = {
    title: "Components/ProfileCard",
    component: ProfileCard,
    tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof ProfileCard>;


const sampleMember: TeamMember = {
    name: "علی قربانی",
    role: "توسعه‌دهنده فرانت‌اند",
    image: Person1,
};

export const SingleCard: Story = {
    args: {
        member: sampleMember,
    }
};


export const CardList: StoryObj<typeof ProfileCardList> = {
    render: () => (
        <div className="container">
            <ProfileCardList
            teamMembers={[
                {
                    name: "علی قربانی",
                    role: "توسعه‌دهنده فرانت‌اند",
                    image: Person1,
                },
                {
                    name: "احمد رضایی",
                    role: "طراح UI/UX",
                    image: Person2,
                },
                {
                    name: "احمد بابایی",
                    role: "مدیر پروژه",
                    image: Person3,
                },
            ]}
        />
        </div>
    ),
};
