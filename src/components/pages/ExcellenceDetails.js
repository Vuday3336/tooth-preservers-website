"use client";
import { useState, useEffect } from "react";
import Head from "next/head";
import BreadCrumb from "../../components/common/BreadCrumb";
import { ASSET_URL, CLIENT_URL } from "../../services/api";
import {  getourtreatments } from "@/services/api";
import "../../app/globals.css";
import AppointmentFormDetail from "./AppointmentFormDetail";
import { AppointmentSection } from "../home/Home";
import FormatHtml from "../FormatHtml";
import Link from "next/link";

const ExcellenceDetails = ({ serviceId, tags }) => {
  const [services, setServices] = useState([]);
  const [activeItem, setActiveItem] = useState("");
  const [breadCrumb, setBreadCrumb] = useState([])

  useEffect(() => {
  

    const fetchServices = async () => {
      try {
        const fetchourtreatments = await getourtreatments(
          "", 
          "", 
          "&fields[]=slug_name&fields[]=image&fields[]=name"
        );
        setServices(fetchourtreatments.data);
        setActiveItem(tags[0]?.name || ""); // Set first item as active by default
        setBreadCrumb([
              { href: "/ourtreatments", title: "Our Treatments" },
              { href: tags[0].slug_name, title: tags[0]?.name },

            ])
      } catch (error) {
        console.error("Error fetching treatments:", error);
      }
    };

    // fetchDetails();
    fetchServices();
  }, [serviceId]);

  return (
    <>
      <Head>
        <title>{tags[0]?.page_tittle}</title>
        <meta name="description" content={tags[0]?.page_description} />
        <meta name="keywords" content={tags[0]?.page_keywords} />
        <link
          rel="canonical"
          href={`${CLIENT_URL}/ourtreatments/${tags[0]?.slug_name}`}
        />
      </Head>
      <div className="excellence-details">
      <div className="hidden">
        <h1>
          {tags[0].h1}
          </h1>
          <h2>
          {tags[0].h2}
          </h2>
      </div>
        {/* Banner Section */}
        <div className="md:mt-24 lg:mt-24 lg:pt-10 xl:mt-24">
          <div className="relative">
            <div className="lg:h-[450px] relative">
            <img
              src={`${ASSET_URL}${tags[0]?.banner_image}`}
              alt="Banner Image"
              layout="responsive"
              className="w-full h-full object-cover"
            />
             <div className="absolute inset-0 bg-black opacity-50"></div>
             <div className="absolute top-1/2 left-1/2 lg:left-5 xl:left-1/2 transform -translate-y-1/2 -translate-x-1/2 lg:-translate-x-0 xl:-translate-x-1/2 text-white z-1">
              <h2 className="uppercase text-sm md:text-2xl xl:text-3xl font-semibold">
                {tags[0]?.name}
              </h2>
            </div>
            </div>
          
          <div className="py-10 lg:py-0 md:mx-40 lg:mx-0 lg:absolute top-10 right-0 xl:right-20 xl:top-10 xl:ml-40 xl:mt-5 mobile-gap-x ">
          <AppointmentFormDetail />
          </div>
          </div>

        </div>

        <div>
          <BreadCrumb linkData={breadCrumb} />
          <section className="mb-10">
            <DentalTreatmentMenu services={services} item={tags[0]} activeItem={activeItem} setActiveItem={setActiveItem} />
          </section>
          <section className="mb-20">
            <AppointmentSection />
          </section>
        </div>
      </div>
    </>
  );
};

export default ExcellenceDetails;

// Updated DentalTreatmentMenu Component
const DentalTreatmentMenu = ({ services,item, activeItem, setActiveItem }) => {
  return (
    <div className="flex flex-col lg:flex-row w-full min-h-screen max-w-7xl container mobile-gap-x">
      {/* Left Menu */}
      <div
        className="lg:w-1/4 order-2 lg:order-1 shadow-lg rounded-md my-3"
        style={{ background: "linear-gradient(180deg, #000D4B 0%, #277A00 100%)" }}
      >
        <button
           className="rounded w-full text-left px-3 py-2 border-b transition-colors duration-200 treatments-menu text-white bg-blue-gradient" 
         >
           {item.name}
         </button>
        {services.map((service) => (
          service.name !== activeItem && (
         <Link key={service.slug_name} href={`/ourtreatments/${service.slug_name}`} passHref>
         <button
           className={`rounded w-full text-left px-3 py-2 border-b transition-colors duration-200 treatments-menu text-white ${
             activeItem === service.name ? "bg-blue-gradient" : ""
           }`}
         >
           {service.name}
         </button>
       </Link>
          )
        ))}
      </div>

      {/* Right Content */}
      <div className="lg:w-3/4 order-1 lg:order-2">
        <div className="p-6">
          <h2 className="text-2xl font-semibold text-highlight mb-4">{activeItem}</h2>
          <div className="prose max-w-none services-desc">
          <FormatHtml htmlString={item?.description} />
          </div>
        </div>
      </div>
    </div>
  );
};




export const Loader = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-75">
      {/* Simple spinner */}
      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
};

