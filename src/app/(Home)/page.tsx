import Image from "next/image";
import BGHero from "../../../public/images/hero-bg.jpg";
import { SwiperSlider } from "../_components/slider";
import { CardInfoList } from "./_components/card-info";
import TabNavigation from "../_components/tab-navigation/tab-navigation";
import { API_URL } from "@/configs/global";
import { ProductsData, ProductsResponse } from "@/types/products-data.interface";

async function getProductTabs(): Promise<ProductsData> {
  const res = await fetch(`${API_URL}/products/products-tabs`, {
    cache: "no-store",
    headers: {
      "content-type": "application/json",
      "accept": "application/json"
    }
  })

  if (res.ok) {
    const data: ProductsResponse = await res.json()
    return data.data;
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
        <div className="container">
          <h2 className="text-center font-bold text-4xl">منو محصولات</h2>
          <TabNavigation tabList={ProductsTabData.tabList} tabPanel={ProductsTabData.tabPanel} />
        </div>
      </section>
    </div>
  );
}
