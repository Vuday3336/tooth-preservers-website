'use client';
import banner from "../../assets/images/banners/ourtreatments.png";
import rootcanal  from "../../assets/images/rootcannal.png";

import BreadCrumb from "../common/BreadCrumb";
import { AppointmentSection } from "../home/Home";
import Heading from "../common/Heading";
import { ASSET_URL, getourtreatments } from "@/services/api";
import { useEffect, useState } from "react";

const Ourtreatments = () => {

  const breadCrumb = [
    { href: "/ourtreatments", title: "Our Treatments" },
  ];

  return (
    <div>
      <div className="hidden">
        <h1>Affordable Dental Treatment in Gachibowli </h1>
        <h2>Best Dental Services in Gachibowli</h2>
      </div>
      <div className="">
      <section className="md:mt-24 lg:mt-24 lg:pt-10 xl:mt-24 ">
        <img src={banner.src} alt="our treatments banner" className="w-full " data-aos="zoom-in" />
      </section>
      <div>
        <BreadCrumb linkData={breadCrumb}/>
      </div>
      <div className="max-w-5xl container">
        <div className="mt-6">
        <Heading text={"Our Treatments"} center={true} bgsize="180px"/>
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
export default Ourtreatments;




const SpecialitiesGrid = () => {

  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch data from the API
        let fetchourtreatments = await getourtreatments("","","&fields[]=slug_name&fields[]=image&fields[]=name");
        // Set the fetched data to state
        setServices(fetchourtreatments.data);
      } catch (error) {
        // Handle errors if any
        console.error('Error fetching treatments:', error);
      }
    };

    fetchData();
  }, []); // The empty dependency array ensures this runs once on mount

  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 lg:gap-10 gap-5">
      {services.map((service, index) => (
        <a
          key={index}
          data-aos="zoom-in"
          className="rounded-lg shadow-3xl text-center relative  bg-[#1E84B5]"
          href={`/ourtreatments/${service.slug_name}`}
        >
          <div className="m-2">
            <img
              src={ASSET_URL + service.image}
              alt={service.name}
              className="object-contain rounded-lg w-100 h-100"
            />
          </div>
          <p className="mb-2 text-white font-medium">{service.name}</p>
        </a>
      ))}
    </div>
  );
};

