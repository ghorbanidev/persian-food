import Image from "next/image";
import BGHero from "../../../public/images/hero-bg.jpg";
import AboutImg from "../../../public/images/about-img.png";
import { SwiperSlider } from "../_components/features/slider";
import { CardInfoList } from "./_components/card-info";
import TabNavigation from "../_components/features/tab-navigation/tab-navigation";
import { API_URL } from "@/configs/global";
import { ProductsData } from "@/types/products-data.interface";
import { Button } from "../_components/ui/button";
import MapWrapper from '../_components/ui/map/map-wrapper';
import { ContactForm } from '../_components/forms/contact-form/contact-form';
import { ApiResponse } from "@/types/operation-result";

async function getProductTabs(): Promise<ProductsData> {
  const res = await fetch(`${API_URL}/products/products-tabs`, {
    next: { revalidate: 60 * 60 * 1 }, // 1 hour
    headers: {
      "content-type": "application/json",
      "accept": "application/json"
    }
  })

  if (res.ok) {
    const data: ApiResponse<ProductsData> = await res.json()
    return data.data!;
  } else {
    throw new Error(`مشکل در دریافت اطلاعات کد ${res.status}`)
  }
}

export default async function Home() {

  const ProductsTabData = await getProductTabs()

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
      <section className="py-16">
        <div className="container">
          <div className="flex flex-wrap -mx-4">
            <CardInfoList />
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section>
        <div className="container flex flex-col items-center justify-center py-16">
          <h2 className="text-center font-bold text-4xl">منو محصولات</h2>
          <TabNavigation tabList={ProductsTabData?.tabList} tabPanel={ProductsTabData?.tabPanel} />
          <Button variant="primary" shape="circle" className="mt-10">مشاهده بیشتر</Button>
        </div>
      </section>

      {/* About Section */}
      <section className="relative overflow-hidden py-16 bg-secondary">
        <div className="pointer-events-none absolute left-1/2 -top-48 aspect-square w-10/12 -translate-x-1/2 rounded-full opacity-10 blur-3xl transition-transform duration-200 bg-info"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="container flex flex-col sm:flex-row items-center">
            <div className="w-full md:w-1/2 mb-8 md:mb-0 flex justify-center relative z-20">
              <Image
                src={AboutImg}
                alt="About Image"
                width={445}
                height={500}
              />
            </div>

            <div className="w-full md:w-1/2">
              <div className="text-right">
                <h2 className="text-1xl lg:text-4xl text-white font-bold mb-4">لورم ایپسوم متن</h2>
                <p className="text-white leading-loose mb-6">
                  لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.
                  چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز
                  و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد. کتاب‌های زیادی در شصت و سه درصد گذشته، حال و آینده
                  شناخت فراوان جامعه و متخصصان را می‌طلبد تا با نرم‌افزارها شناخت.
                </p>
                <Button variant="primary" shape="circle">مشاهده بیشتر</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <div className="container my-20">
        <h2 className="text-center font-bold text-4xl mb-10">فرم تماس با ما</h2>
        <div className="flex flex-col lg:flex-row gap-10">
          <ContactForm />
          <div className="flex-1 shadow-xl min-h-half-screen rounded-lg overflow-hidden relative">
            <MapWrapper lat={35.700105} lng={51.400394} title="Persian Food" />
          </div>
        </div>
      </div>
    </div>
  );
}
