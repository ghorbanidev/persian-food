import { CardInfo } from "./card-info";
import { cardInfoData } from "./data/card-info-data";

export const CardInfoList = () => {
    return (
        <>
            {cardInfoData.map(({ Icon: Icon, title, desc }, idx) => (
                <CardInfo
                    key={idx}
                    Icon={Icon}
                    title={title}
                    desc={desc}
                />
            ))}
        </>
    );
};
