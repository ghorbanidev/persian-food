export type CardInfoItem = {
    Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    title: string;
    desc: string;
};

export type cardInfoDataType = CardInfoItem[];