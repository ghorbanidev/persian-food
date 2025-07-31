export type CardInfoItem = {
    Icon: React.ComponentType<React.SVGProps<SVGElement>>;
    title: string;
    desc: string;
};

export type cardInfoDataType = CardInfoItem[];