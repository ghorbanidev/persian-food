import Image from "next/image";
import BGHero from "../../../public/images/hero-bg.jpg";
import { SwiperSlider } from "../_components/slider";
import { CardInfoList } from "./_components/card-info";

export default function Home() {
  return (
    <div>
      <div className="relative min-h-screen-3/4">
        <Image
          src={BGHero}
          className="object-cover z-0"
          fill
          priority
          alt="hero-iamge-background"
        />
        <SwiperSlider />
      </div>
      {/* Home Info Section */}
      <section className="py-16 bg-white dark:bg-black">
        <div className="container">
          <div className="flex flex-wrap -mx-4">
            <CardInfoList />
          </div>
        </div>
      </section>
    </div>
  );
}
