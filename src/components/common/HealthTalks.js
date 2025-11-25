import Heading from "./Heading";
import calIcon from "../../assets/images/icons/calender.png";
import icon from "../../assets/images/healthTalk.png";

import logo from "../../assets/images/logo.png"
import HealthTalksTabs from "../home/HealthTalksTabs";
import { useEffect, useState } from "react";
import { useBlogData } from "@/controller/blogDataContext";
import Image from "next/image";
import DateFormat from "../DateFormat";
import { getHealthVideos } from "@/services/api";
import aboutBg from "../../assets/images/landing/bgdots.png";


const HealthTalks = () => {
  const [title, setTitle] = useState();
  const [loading, setLoading] = useState(true);
  const [mainVideo, setMainVideo] = useState([]);
  const [healthtalks, setHealthtalks] = useState([]);
  const updateMainVideo = (video) => {
    setMainVideo(video);
  };
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await getHealthVideos("");
        if (response && response.data) {
          setHealthtalks(response.data);
        }
      } catch (error) {
        console.error("Error fetching Health talks:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  useEffect(() => {
    setMainVideo(healthtalks[0]);
  }, [healthtalks]);
  return (
    <section className="mb-0">
      <div className=" md:p-16 max-sm:py-8 mobile-gap-x" style={{ backgroundImage: `url(${aboutBg.src})` }}>
        <div className="max-w-7xl container">
          <Heading text={"Health Talks"} center={true} bgsize="140px"/>
        <p className="text-base text-center md:leading-6 text-gray-600 max-w-xl m-auto aos-init aos-animate pb-4" data-aos="fade-up">Stay informed with expert insights on wellness and health topics from our specialists.
        </p>
     
        <div className="md:flex md:justify-between gap-10 items-center">
  <div className="md:w-[75%]">
    <h2 className="font-medium lg:text-2xl pb-2">{mainVideo?.title}</h2>
    <div className="mb-2 flex items-center">
      <div className="flex items-center mr-4 text-gray-500">
      <div className="w-[18px] h-[18px]">
        <img src={icon.src} className="rounded-full w-100 h-100 object-cover"/>
      </div>
      <p className="text-sm md:text-base font-medium ml-2">
      {mainVideo?.Doctor === "1"
                        ? "Dr. V. Vinay"
                        : "Dr. S.Kalyani Prapurna"}
      </p>
      </div>
      <span className="text-gray-500">|</span>
      <div className="flex items-center ml-4  text-gray-500">
      <div >
      <svg  className="mr-2" width="14" height="14" viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.4 5.4H3.6V6.6H2.4V5.4ZM10.8 2.4V10.8C10.8 11.46 10.26 12 9.6 12H1.2C0.88174 12 0.576515 11.8736 0.351472 11.6485C0.126428 11.4235 0 11.1183 0 10.8L0.00599999 2.4C0.00599999 1.74 0.534 1.2 1.2 1.2H1.8V0H3V1.2H7.8V0H9V1.2H9.6C10.26 1.2 10.8 1.74 10.8 2.4ZM1.2 3.6H9.6V2.4H1.2V3.6ZM9.6 10.8V4.8H1.2V10.8H9.6ZM7.2 6.6H8.4V5.4H7.2V6.6ZM4.8 6.6H6V5.4H4.8V6.6Z" fill="#666666"/>
</svg>

      </div>
      <DateFormat date={mainVideo?.date_created} />

      </div>

      </div>
    <iframe
      className="max-sm:h-[200px] h-[350px] w-full rounded border-8 border-highlight"
      src={mainVideo?.video_link}
      title={mainVideo?.title}
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    ></iframe>
  </div>
  <div className=" max-md:mt-4 ">
    <HealthTalksTabs
      videos={healthtalks}
      onSelectVideo={updateMainVideo}
    />
  </div>
</div>

      </div>
    </div>
    </section >
  );
};
export default HealthTalks;
