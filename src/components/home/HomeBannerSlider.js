import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import "../../assets/styles/slider.css";
import banner1 from "../../assets/images/home/banners/banner-1.png";
import BookingForm from "./BookingForm";

export default function HomeBannerSlider() {
  const swiperRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    if (swiperRef.current && swiperRef.current.swiper) {
      const swiper = swiperRef.current.swiper;
      swiper.params.navigation.prevEl = prevRef.current;
      swiper.params.navigation.nextEl = nextRef.current;
      swiper.navigation.init();
      swiper.navigation.update();
    }
  }, []);

  const handleInteractionStart = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.autoplay.stop();
    }
  };

  const handleInteractionEnd = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.autoplay.start();
    }
  };

  return (
    <>
      <div className="relative">
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Autoplay]}
          navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
          // autoplay={{ delay: 3000, disableOnInteraction: false }}
          speed={1000}
          loop={true}
          slidesPerView={1}
          className="mx-auto"
        >
          <SwiperSlide>
            <div
              className="relative"
              onMouseEnter={handleInteractionStart}
              onMouseLeave={handleInteractionEnd}
            >
              <img src={banner1.src} className="w-full h-full" />
              <div >
              <BookingForm handleInteractionEnd={handleInteractionEnd} handleInteractionStart={handleInteractionStart} fromBanner={true} />
              </div> 
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <img src={banner1.src} className="w-full h-full" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={banner1.src} className="w-full h-full" />
          </SwiperSlide>
        </Swiper>

        {/* Custom Arrow Buttons */}
        <div
          ref={prevRef}
          className="hidden lg:block custom-arrow lg:left-[60px] xl:left-[120px] bottom-10 transform -translate-y-1/2 cursor-pointer absolute z-[1]"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 28 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12.4926 0.351915C12.6011 0.463355 12.6871 0.595697 12.7458 0.741363C12.8045 0.887031 12.8347 1.04317 12.8347 1.20086C12.8347 1.35855 12.8045 1.51469 12.7458 1.66036C12.6871 1.80603 12.6011 1.93836 12.4926 2.0498L3.98349 10.8002L26.8334 10.8002C27.1428 10.8002 27.4395 10.9266 27.6583 11.1517C27.8771 11.3767 28 11.6819 28 12.0001C28 12.3184 27.8771 12.6236 27.6583 12.8486C27.4395 13.0736 27.1428 13.2001 26.8334 13.2001L3.9835 13.2001L12.4926 21.9505C12.7115 22.1756 12.8345 22.481 12.8345 22.7994C12.8345 23.1178 12.7115 23.4232 12.4926 23.6484C12.2737 23.8735 11.9768 24 11.6672 24C11.3576 24 11.0607 23.8735 10.8418 23.6484L0.342156 12.8491C0.233687 12.7376 0.147638 12.6053 0.088928 12.4596C0.0302183 12.314 -5.17638e-07 12.1578 -5.24531e-07 12.0001C-5.31423e-07 11.8424 0.0302182 11.6863 0.088928 11.5406C0.147638 11.395 0.233687 11.2626 0.342156 11.1512L10.8418 0.351915C10.9502 0.240352 11.0788 0.151845 11.2205 0.0914607C11.3621 0.0310759 11.5139 -2.41064e-06 11.6672 -2.41734e-06C11.8205 -2.42404e-06 11.9723 0.0310759 12.1139 0.0914607C12.2556 0.151845 12.3842 0.240352 12.4926 0.351915Z"
              fill="white"
            />
          </svg>
        </div>
        <div
          ref={nextRef}
          className="hidden lg:block custom-arrow lg:left-[100px] xl:left-[160px] bottom-10 transform -translate-y-1/2 cursor-pointer absolute z-[1]"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 28 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15.5074 23.6481C15.3989 23.5366 15.3129 23.4043 15.2542 23.2586C15.1955 23.113 15.1653 22.9568 15.1653 22.7991C15.1653 22.6415 15.1955 22.4853 15.2542 22.3396C15.3129 22.194 15.3989 22.0616 15.5074 21.9502L24.0165 13.1998L1.16663 13.1998C0.857221 13.1998 0.560483 13.0734 0.341699 12.8483C0.122913 12.6233 1.36891e-06 12.3181 1.38282e-06 11.9999C1.39673e-06 11.6816 0.122913 11.3764 0.341699 11.1514C0.560483 10.9264 0.857221 10.7999 1.16663 10.7999L24.0165 10.7999L15.5074 2.04953C15.2885 1.82438 15.1655 1.519 15.1655 1.20059C15.1655 0.882171 15.2885 0.576797 15.5074 0.351643C15.7263 0.126489 16.0232 -5.21149e-07 16.3328 -5.0999e-07C16.6424 -4.9883e-07 16.9393 0.126489 17.1582 0.351643L27.6578 11.1509C27.7663 11.2624 27.8524 11.3947 27.9111 11.5404C27.9698 11.686 28 11.8422 28 11.9999C28 12.1576 27.9698 12.3137 27.9111 12.4594C27.8524 12.605 27.7663 12.7374 27.6578 12.8488L17.1582 23.6481C17.0498 23.7596 16.9212 23.8482 16.7795 23.9085C16.6379 23.9689 16.4861 24 16.3328 24C16.1795 24 16.0277 23.9689 15.886 23.9085C15.7444 23.8482 15.6158 23.7596 15.5074 23.6481Z"
              fill="white"
            />
          </svg>
        </div>
      </div>
    </>
  );
}
