'use client';
import banner from "../assets/images/banners/beforeafter.jpeg";

import BreadCrumb from "./common/BreadCrumb";
import { AppointmentSection } from "./home/Home";
import Heading from "./common/Heading";
import { ASSET_URL, getbeforeafter, getourtreatments } from "@/services/api";
import { useEffect, useState } from "react";

const BeforeAfter = () => {

  const breadCrumb = [
    { href: "/before-after", title: "Before - After" },
  ];

  return (
    <div>
      <div className="">
      <section className="md:mt-24 lg:mt-24 lg:pt-10 xl:mt-24 ">
        <img src={banner.src} alt="our treatments banner" className="w-full " data-aos="zoom-in" />
      </section>
      <div>
        <BreadCrumb linkData={breadCrumb}/>
      </div>
      <div className="max-w-5xl container">
        <div className="mt-6">
        <Heading text={"Before - After"} center={true} bgsize="180px"/>
        </div>
       </div>
<div className="container mobile-gap-x max-w-7xl my-10">
    <SpecialitiesGrid/>
</div>
          <div className="mb-20">
            <AppointmentSection/>
          </div>
      </div>
    </div>
  );
};
export default BeforeAfter;




const SpecialitiesGrid = () => {

  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch data from the API
        let fetchdata = await getbeforeafter();
        // Set the fetched data to state
        setServices(fetchdata.data);
      } catch (error) {
        // Handle errors if any
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []); // The empty dependency array ensures this runs once on mount

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:gap-10 gap-5">
      {services.map((service, index) => (
        <a
          key={index}
          data-aos="zoom-in"
          className="rounded-lg shadow-3xl text-center relative  bg-[#1E84B5]"
          href={`#`}
        >
          <div className="m-2">
            <img
              src={ASSET_URL + service.image}
              alt={"before after image"}
              className="object-contain rounded-lg w-100 h-[400px]"
            />
          </div>
        </a>
      ))}
    </div>
  );
};

