"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import Image from "next/image"
import { ImageSliderProps } from "./types/image-slider-props.type"
import { Autoplay } from "swiper/modules"
import "swiper/css"



export const ImageSlider = ({ images, primaryImage }: ImageSliderProps) => {
    const mergedImages = primaryImage
        ? [{ id: 0, image: primaryImage }, ...images]
        : images

    return (
        <div className="relative w-full h-full max-w-5xl mx-auto">
            <Swiper
                modules={[Autoplay]}
                slidesPerView={1}
                loop
                autoplay={{ delay: 4000 }}
                className="rounded-2xl h-full overflow-hidden"
            >
                {mergedImages.map((item) => (
                    <SwiperSlide key={item.id}>
                        <Image
                            src={item.image}
                            alt="test"
                            width={200}
                            height={150}
                            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    )
}
