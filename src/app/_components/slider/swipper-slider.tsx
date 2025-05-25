'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { slides } from './data/slides-data';
import { Button } from '../button';
import 'swiper/css';
import 'swiper/css/pagination';

export const SwiperSlider = () => {
    return (
        <section className="relative z-10 py-56 container">
            <div>
                <Swiper
                    modules={[Pagination, Autoplay]}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 3000 }}
                    loop
                    className="text-white swiper-container"
                >
                    {slides.map((slide, index) => (
                        <SwiperSlide key={index}>
                            <div className="max-w-xl mb-20">
                                <h2 className="text-4xl font-bold mb-4">{slide.title}</h2>
                                <p className="text-sm mb-6 leading-relaxed">{slide.text}</p>
                                <Button variant='primary' shape='circle'>سفارش</Button>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}
