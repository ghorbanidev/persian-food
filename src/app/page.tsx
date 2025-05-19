import Image from "next/image";
import BGHero from "../../public/images/hero-bg.jpg";
import { SwiperSlider } from "./_components/slider";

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
    </div>
  );
}
