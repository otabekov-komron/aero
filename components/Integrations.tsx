'use client';

import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import Image from 'next/image';

import 'swiper/css';
import 'swiper/css/pagination';

const integrations = [
    { name: 'Go Highway', logo: '/images/integration1.png' },
    { name: 'Amous TMS', logo: '/images/integration2.png' },
    { name: 'Trucker Cloud', logo: '/images/integration3.png' },
    { name: 'Trucker Tools', logo: '/images/integration4.png' },
    { name: 'Project44', logo: '/images/integration5.png' },
    { name: 'Discartes', logo: '/images/integration6.png' },
    { name: 'FourKites', logo: '/images/integration7.png' },
];

export default function Integrations() {
    return (
        <section className="integrations">
            <div className="container">
                <motion.div
                    className="integrations__header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2>Seamless Integrations</h2>
                    <p>Connect with the tools you already use</p>
                </motion.div>

                <motion.div
                    className="integrations__carousel"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <Swiper
                        modules={[Autoplay, Pagination]}
                        spaceBetween={60}
                        slidesPerView={2}
                        loop={true}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        speed={800}
                        pagination={{
                            clickable: true,
                            dynamicBullets: true,
                        }}
                        breakpoints={{
                            640: {
                                slidesPerView: 3,
                                spaceBetween: 40,
                            },
                            768: {
                                slidesPerView: 4,
                                spaceBetween: 50,
                            },
                            1024: {
                                slidesPerView: 5,
                                spaceBetween: 60,
                            },
                            1280: {
                                slidesPerView: 6,
                                spaceBetween: 80,
                            },
                        }}
                        className="integrations-swiper"
                    >
                        {integrations.map((integration, index) => (
                            <SwiperSlide key={index}>
                                <motion.div
                                    className="integration-card"
                                    whileHover={{ scale: 1.1, y: -10 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                >
                                    <div className="integration-logo">
                                        <Image
                                            src={integration.logo}
                                            alt={integration.name}
                                            width={120}
                                            height={60}
                                            className="integration-img"
                                        />
                                    </div>
                                </motion.div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </motion.div>
            </div>
        </section>
    );
}
