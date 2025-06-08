import { CardInfoItem } from "./card-info.types";


export const CardInfo = ({ Icon, title, desc }: CardInfoItem) => {
  return (
    <div
      className="w-full sm:w-1/2 md:w-1/3 px-4 mb-8 hover:scale-105 hover:-translate-y-3 transition-transform duration-300 ease-in-out"
    >
      <div className="rounded-2xl shadow-lg text-center p-6 bg-white dark:bg-dark h-full hover:border hover:border-primary ">
        <div className="size-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-black">
          <Icon className="text-white" />
        </div>
        <p className="font-bold text-black dark:text-white mb-5">
          {title}
        </p>
        <p className="leading-8 lg:text-lg text-black dark:text-gray-300">
          {desc}
        </p>
      </div>
    </div>
  );
}
