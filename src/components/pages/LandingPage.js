"use client";

import kalyaniprapurna from "../../assets/images/landing/kalyani-prapurna.png";
import drvinay from "../../assets/images/landing/dr-vinay.png";

import aboutBg from "../../assets/images/landing/bgdots.png";
import training from "../../assets/images/landing/training.png";
import kalyani from "../../assets/images/landing/kalyani.png";
import vinay from "../../assets/images/home/drvinay.jpeg";
import heartbeat from "../../assets/images/landing/heartbeat.png";
import performing from "../../assets/images/landing/performing.png";
import Heading from "../common/Heading";
import TestimonialSlide from "../TestimonialSlide";
import { AppointmentSection, ServicesSection, testimonials } from "../home/Home";
import AppointmentFormDetail from "./AppointmentFormDetail";
import HealthTalks from "../common/HealthTalks";
import BlogsSection from "../common/BlogsSection";
import { useEffect, useState } from "react";
import { getDoctorInfo } from "@/services/api";
import FormatHtml from "../FormatHtml";
import blog from "../../assets/images/home/backgrounds/blog.png";





const LandingPage = ({ page,doctor }) => {

  

  const [isOpen, setIsOpen] = useState(false);
  const [doctorDetails, setDoctorDetails] = useState([]);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };
  // useEffect(() => {
  //   setIsOpen(accordionOpen);
  // }, [accordionOpen]);

  useEffect(() => {
    const fetchDoctors = async (id) => {
      try {
        const res = await getDoctorInfo(id);
        setDoctorDetails(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchDoctors(doctor);
  }, []);

  return (
    <div>
<div className="hidden">
  {page === "dr-vinay" ? (
    <>
      <h1>Best Endodontist in Gachibowli</h1>
      <h2>Famous Dentist in Gachibowli</h2>
    </>
  ) : (
    <>
      <h1>Best Cosmetic Dentist in Gachibowli</h1>
      <h2>Best Dentist in Gachibowli</h2>
    </>
  )}
</div>

      <div className="md:mt-24 lg:mt-24 lg:pt-10 xl:mt-24 relative">
        <img
          src={page === "kalyani-prapurna" ? kalyaniprapurna.src : drvinay.src}
          alt="banner"
          className="w-full"
        />
        <div className="py-10 lg:py-0 md:mx-40 lg:mx-0 lg:absolute top-10 xl:top-40 xl:ml-40 lg:mt-5 xl:mt-10 mobile-gap-x ">
        <AppointmentFormDetail doctor={page === "kalyani-prapurna" ? 1 : 2}/>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 max-w-7xl container mobile-gap-x gap-10 py-10" style={{ backgroundImage: `url(${aboutBg.src})` }}>
        <div className="col-span-6 md:col-span-5 order-2 lg:order-1">
          <img className="md:h-[500px]" src={page === "kalyani-prapurna" ? kalyani.src : vinay.src} />
        </div>
        <div className="col-span-7 order-1 lg:order-2">
          <Heading
            text={"About"}
          />
          <div className="space-y-2 mb-4">
            <h2 className="text-2xl font-semibold text-[#1B5718]">
              {/* {page === "kalyani-prapurna" ? "Dr. S . Kalyani Prapurna" : "Dr. V. Vinay"} */}
              {doctorDetails?.name}
            </h2>
            <p className="font-medium text-lg">
              {/* {page === "kalyani-prapurna" ? "MDS" : "MD, DM"} */}
              {doctorDetails?.designation}
            </p>
            {/* <p className="font-medium text-lg">Conservative Dentist And Endodontist <br/> (Root Canal Specialist)</p> */}
          </div>
          {/* {page === "kalyani-prapurna" ?    (<div className="space-y-5">
            <p>
            MDS, MOI, Periodontist and Implantologist (laser and cosmetic gum surgeon) graduated from NTR
University of health sciences(Vijayawada) and specialized in the field of Laser gum and cosmetic
surgeries from Rajiv Gandhi Institute of health sciences (Bangalore), later pursued a fellowship in
Implantology from ASIAN INSTITUTE OF ADVANCED DENTISTRY(MEDVARISITY HONGKONG).</p><p>
Apart from being a Topper in the undertaken subjects in post-graduation, her research work includes
7 publications in both Indian and International journals. Also been a mentor to many young MDS
aspirants to join their dream colleges across the country.</p><p>
Dr. Kalyani specializes in the prevention, diagnosis, and treatment of diseases that affect the gums,
supporting structures, and bones surrounding the teeth. Normal circumstances she treats include
gingivitis (gum inflammation) and periodontitis (gum disease), also performs various surgical
procedures, for example, gum grafts, pocket reduction surgery, and bone grafting to restore and
maintain the health of the gums and supporting structures and help to provide a stable foundation
to the attachment of artificial teeth, like crowns or dentures.</p><p>
Being an Implantologist she specializes in the placement and restoration of dental implants.
Implantologists have skills in evaluating a patient&#39;s oral health, determining the suitability of dental
implants, and planning and performing implant surgeries, also playing a crucial role in the
restoration and maintenance of dental implants.
            </p>
          </div>) : (
            <div className="space-y-5">
              <p>
            MDS, MOI, Periodontist and Implantologist (laser and cosmetic gum surgeon) graduated from NTR
University of health sciences(Vijayawada) and specialized in the field of Laser gum and cosmetic
surgeries from Rajiv Gandhi Institute of health sciences (Bangalore), later pursued a fellowship in
Implantology from ASIAN INSTITUTE OF ADVANCED DENTISTRY(MEDVARISITY HONGKONG).</p><p>
Apart from being a Topper in the undertaken subjects in post-graduation, her research work includes
7 publications in both Indian and International journals. Also been a mentor to many young MDS
aspirants to join their dream colleges across the country.</p><p>
Dr. Kalyani specializes in the prevention, diagnosis, and treatment of diseases that affect the gums,
supporting structures, and bones surrounding the teeth. Normal circumstances she treats include
gingivitis (gum inflammation) and periodontitis (gum disease), also performs various surgical
procedures, for example, gum grafts, pocket reduction surgery, and bone grafting to restore and
maintain the health of the gums and supporting structures and help to provide a stable foundation
to the attachment of artificial teeth, like crowns or dentures.</p><p>
Being an Implantologist she specializes in the placement and restoration of dental implants.
Implantologists have skills in evaluating a patient&#39;s oral health, determining the suitability of dental
implants, and planning and performing implant surgeries, also playing a crucial role in the
restoration and maintenance of dental implants.
            </p>
</div>
          )} */}
          {doctorDetails ? (
                      <FormatHtml
                        htmlString={`<p className="mb-5 text-content">${doctorDetails?.about?.replace(
                          /\n/g,
                          "</p>\n<p className='mb-5 text-content'>"
                        )}</p>`}
                      />
                    ) : (
                      ""
                    )}
        </div>
      </div>
      <div
        className="bg-cover mt-5"
        style={{ backgroundImage: `url(${training.src})` }}
      >
<div className="max-w-7xl container flex flex-col lg:flex-row py-10 gap-10 mobile-gap-x">
      {/* Left Column */}
      <div className="w-full lg:w-5/12 text-white space-y-10">
        <h3 className="text-2xl font-medium">
          Specialised Training Are As Below:
        </h3>
        <div className="space-y-5">
        { page === "kalyani-prapurna" ? ( <ul className="list-disc ps-6">
            <li>
            Lorem Ipsum is simply dummy text
            </li>
            <li>
            Lorem Ipsum is simply dummy text
            </li>
            <li>
            Lorem Ipsum is simply dummy text
            </li>
           
          </ul>) : ( <ul className="list-disc ps-6">
            <li>
            Lorem Ipsum is simply dummy text
            </li>
            <li>
            Lorem Ipsum is simply dummy text
            </li>
            <li>
            Lorem Ipsum is simply dummy text
            </li>
          </ul>)}
        </div>
      </div>
      {/* Right Column */}
      <div className="w-full lg:w-7/12 grid md:grid-cols-2 gap-4 md:gap-8">

            <div
              className="bg-white rounded flex items-center p-5 space-x-5 flex-none   md:w-auto"
            >
              <img
                src={heartbeat.src}
                alt="Heartbeat Icon"
                className="w-12 h-12"
              />
              <p>Expertise and Qualifications</p>
            </div>
            <div
              className="bg-white rounded flex items-center p-5 space-x-5 flex-none   md:w-auto"
            >
              <img
                src={heartbeat.src}
                alt="Heartbeat Icon"
                className="w-12 h-12"
              />
              <p>Innovative Treatments</p>
            </div>
            <div
              className="bg-white rounded flex items-center p-5 space-x-5 flex-none   md:w-auto"
            >
              <img
                src={heartbeat.src}
                alt="Heartbeat Icon"
                className="w-12 h-12"
              />
              <p>Patient-Centered Care</p>
            </div>
            <div
              className="bg-white rounded flex items-center p-5 space-x-5 flex-none   md:w-auto"
            >
              <img
                src={heartbeat.src}
                alt="Heartbeat Icon"
                className="w-12 h-12"
              />
              <p>Proven Results</p>
            </div>
      </div>
    </div>
      </div>
      <div
        style={{ backgroundImage: `url(${aboutBg.src})` }}
        className="bg-no-repeat bg-cover"
      >
        <div id="qualification" className="max-w-7xl container mobile-gap-x pt-10">
        <div
                  dangerouslySetInnerHTML={{
                    __html: doctorDetails?.qualification,
                  }}
                />
      </div>
      {/* <div className="max-w-7xl container mobile-gap-x pt-10">
      <h2 className="text-[#054F59] text-lg font-medium mb-2">
      Qualification
      </h2>
      <ul className="list-disc ps-6 mb-4">
        <li>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</li>
        <li>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</li>
        <li>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</li>

      </ul>
      </div>
      <div className="max-w-7xl container mobile-gap-x">
      <h2 className="text-[#054F59] text-lg font-medium mb-2">
      Experience
      </h2>
      <ul className="list-disc ps-6 mb-4">
        <li>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</li>
        <li>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</li>
        <li>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</li>

      </ul>
      </div>
      <div className="max-w-7xl container mobile-gap-x">
      <h2 className="text-[#054F59] text-lg font-medium mb-2">
      publications
      </h2>
      <ul className="list-disc ps-6 mb-4">
        <li>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</li>
        <li>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</li>
        <li>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</li>

      </ul>
      </div>
      <div className="max-w-7xl container mobile-gap-x pb-10">
      <h2 className="text-[#054F59] text-lg font-medium mb-2">
      Awards and Honors
      </h2>
      <ul className="list-disc ps-6 mb-4">
        <li>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</li>
        <li>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</li>
        <li>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</li>

      </ul>
      </div> */}
      </div>
      <div>
        <ServicesSection/>
      </div>
      <div className="bg-[#F6FFF7]">
      <div className=" mobile-gap-x max-w-7xl  container py-16">
        <Heading text={`frequently asked questions`} center={true} bgsize="180px"/>
<div className="max-w-3xl mx-auto space-y-5">
  {page === "dr-vinay" ? (
    <>
      <div className="relative shadow rounded py-3 ps-16 pe-3">
        <div className="absolute top-[-10px] left-[-10px]">
          <div className="relative">
            <img src={performing.src} alt="Performing" />
            <p className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white font-medium text-2xl">
              1
            </p>
          </div>
        </div>
        <Accordion 
        title={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"}
        content={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"}
        />
      </div>
      <div className="relative shadow rounded py-3 ps-16 pe-3">
        <div className="absolute top-[-10px] left-[-10px]">
          <div className="relative">
            <img src={performing.src} alt="Performing" />
            <p className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white font-medium text-2xl">
              2
            </p>
          </div>
        </div>
        <Accordion 
        title={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"}
        content={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"}
        />
      </div>
      <div className="relative shadow rounded py-3 ps-16 pe-3">
        <div className="absolute top-[-10px] left-[-10px]">
          <div className="relative">
            <img src={performing.src} alt="Performing" />
            <p className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white font-medium text-2xl">
              3
            </p>
          </div>
        </div>
        <Accordion 
        title={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"}
        content={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"}
        />
      </div>
      <div className="relative shadow rounded py-3 ps-16 pe-3">
        <div className="absolute top-[-10px] left-[-10px]">
          <div className="relative">
            <img src={performing.src} alt="Performing" />
            <p className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white font-medium text-2xl">
              4
            </p>
          </div>
        </div>
        <Accordion 
        title={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"}
        content={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"}
        />
      </div>
    </>
  ) : (
    <>
      <div className="relative shadow rounded py-3 ps-16 pe-3">
        <div className="absolute top-[-10px] left-[-10px]">
          <div className="relative">
            <img src={performing.src} alt="Performing" />
            <p className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white font-medium text-2xl">
              1
            </p>
          </div>
        </div>
        <Accordion 
        title={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"}
        content={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"}
        />
       </div>
      <div className="relative shadow rounded py-3 ps-16 pe-3">
        <div className="absolute top-[-10px] left-[-10px]">
          <div className="relative">
            <img src={performing.src} alt="Performing" />
            <p className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white font-medium text-2xl">
              2
            </p>
          </div>
        </div>
        <Accordion 
        title={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"}
        content={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"}
        />
      </div>
      <div className="relative shadow rounded py-3 ps-16 pe-3">
        <div className="absolute top-[-10px] left-[-10px]">
          <div className="relative">
            <img src={performing.src} alt="Performing" />
            <p className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white font-medium text-2xl">
              3
            </p>
          </div>
        </div>
        <Accordion 
        title={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"}
        content={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"}
        />
      </div>
      <div className="relative shadow rounded py-3 ps-16 pe-3">
        <div className="absolute top-[-10px] left-[-10px]">
          <div className="relative">
            <img src={performing.src} alt="Performing" />
            <p className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white font-medium text-2xl">
              4
            </p>
          </div>
        </div>
        <Accordion 
        title={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"}
        content={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,"}
        />
      </div>

    </>
  )}
</div>

      </div>
      </div>
<section style={{ backgroundImage: `url(${aboutBg.src})` }}>
<HealthTalks/>

</section>

      {/* testimonials section  */}
      <div id="homeTestimonials" className="pt-10 bg-[#F6FFF7]">
        <div
          className="testimonial max-w-7xl container pt-10 pb-20 mobile-gap-x bg-no-repeat bg-center"
        //   style={{ backgroundImage: `url(${testimonialsBg.src})` }}
        >
          <Heading text={"Testimonials"} center={true} />
          <p className="text-center mb-8 font-medium">
            Let Your Voice Be Heard!
            <br />
            “Your feedback is the key to unlocking better healthcare for you
            <br />
            and future patients, so share your experience
            <br />
          </p>
          <div className="flex flex-col justify-center relative">
            <TestimonialSlide testimonials={testimonials} />
          </div>
        </div>
      </div>

   

      <section className="bg-[#F6FFF7] pb-10 lg:bg-left-300 xl:bg-left-150 2xl:bg-left-0" style={{ backgroundImage: `url(${blog.src})` }}>
        <BlogsSection />
        </section>
      <div className="mb-20">
        <AppointmentSection />
      </div>
    </div>
  );
};
export default LandingPage;




export const Accordion = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="accordion">
      <div className="accordion-header" onClick={toggleAccordion}>
        <div className="w-full flex justify-between py-2 font-medium text-base items-center">
          <span>{title}</span>
          <span className="rounded-full text-white">
            {isOpen ? (
              <svg
                width="15"
                height="4"
                viewBox="0 0 15 4"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M14.081 0.634999V3.176H0.914V0.634999H14.081Z" fill="black" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M17.701 10.209H10.672V17.337H7.867V10.209H0.871V7.668H7.867V0.506998H10.672V7.668H17.701V10.209Z" fill="black" />
              </svg>
            )}
          </span>
        </div>
      </div>
      {isOpen && (
        <div className="accordion-content pb-2 font-light">{content}</div>
      )}
    </div>
  );
};

