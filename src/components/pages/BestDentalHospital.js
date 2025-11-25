"use client";


import abuotdental from "../../assets/images/about/about-dental.png";
import banner from "../../assets/images/landing/besthospital_banner.png";
import bestDental from "../../assets/images/landing/best_dental.png";
import kalyanicard from "../../assets/images/landing/kalyani_card.png";
import ourdoctorsbg from "../../assets/images/landing/ourdoctorsbg.png";
import bgdots from "../../assets/images/landing/bgdots.png";
import patientsafety from "../../assets/images/landing/patient-safety.png";
import googlereviews from "../../assets/images/landing/google-reviews.png";
import bookappointment from "../../assets/images/landing/book-appointment.png";
import clinictimings from "../../assets/images/landing/clinic-timings.png";
import paymentmode from "../../assets/images/landing/payment-mode.png";
import supportbg from "../../assets/images/landing/supportbg.png";
import support from "../../assets/images/landing/support.png";
import experience from "../../assets/images/landing/experience.png";
import dentists from "../../assets/images/landing/dentists.png";
import ourdoctorsvinay from "../../assets/images/about/drvinay.jpeg";




import { AppointmentSection, ServicesSection, testimonials } from "../home/Home";
import AppointmentFormDetail from "./AppointmentFormDetail";

import { useEffect, useState } from "react";
import { getDoctorInfo } from "@/services/api";
import CallUs from "../footer/CallUs";
import NewAppointments from "../banners/NewAppointments";
import Image from "next/image";
import Heading from "../common/Heading";
import OurClinic from "../OurClinic";




const BestDentalHospital = ({ page,doctor }) => {

  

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

      <div className="md:mt-24 lg:mt-24 lg:pt-10 xl:mt-24 relative">
        <img
          src={banner.src}
          alt="banner"
          className="w-full"
        />
        <div className="py-10 lg:py-0 md:mx-40 lg:mx-0 lg:absolute top-10 xl:top-40 xl:ml-40 lg:mt-5 xl:mt-10 mobile-gap-x ">
        <AppointmentFormDetail />
        </div>
      </div>




      <div className="container max-w-3xl">
        <h2 className="text-xl text-center pt-10 font-medium mb-10">Sri SAi Tooth Preservers at affordable prices - Now, Let&apos;s find the best dental hospital 
        near me for affordable pricing.</h2>
      </div>

      <div className="bg-[#EFF8FF]">
      <div className="container max-w-7xl mobile-gap-x mx-auto px-4 py-4 ">
      <div className="flex flex-col lg:flex-row items-center ">
        <div className="lg:w-1/2 lg:pr-12 mb-8 lg:mb-0">
          <h1 className="text-4xl md:text-5xl lg:text-6xl mb-4">
            <span className="text-[#267602]">Best</span>
            <br />
            <span className="text-black font-semibold">Dental Hospital</span>
            <br />
            <span className="text-black">in Hyderabad</span>
          </h1>
          <p >
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
            been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer
            took a galley of type and scrambled it to make a type specimen book. It has survived not only
            five centuries, but also the leap into electronic typesetting, remaining essentially
            unchanged.
          </p>
          <h2>What is Lorem Ipsum?</h2>
          <p >
            It is a long established fact that a reader will be distracted by the readable content of a page
            when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less
            normal distribution of letters, as opposed to using &apos;Content here, content here&apos;, making it
            look like readable English.
          </p>
          <h2 >Why do we use it?</h2>
          <p >
            Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text,
            and a search for &apos;lorem ipsum&apos; will uncover many web sites still in their infancy.
          </p>
        </div>
        <div className="md:w-1/2">
          <img
            src={bestDental.src}
            alt="Smiling dentist in a dental office"
           
          />
        </div>
      </div>
    </div>
    </div>


    <section>
        <img src={abuotdental.src} alt="about dental"/>
      </section>



    <div className="py-10" style={{ backgroundImage: `url(${ourdoctorsbg.src})`,    backgroundPosition: 'center', }}>
      <div className="container mobile-gap-x max-w-7xl">
    <Heading text={"Meet Our Doctors"} center={true} bgsize="250px"/>

<div className="md:flex flex-col lg:flex-row " >
<div className=" mx-auto bg-white rounded-xl shadow-blog  my-10 overflow-hidden">
      <div className="md:flex relative">
      <div className=" md:shrink-0 md:absolute md:top-1/2 md:-translate-y-1/2 md:transform md:w-[160px]">
          <img
            src={ourdoctorsvinay.src}
            alt="Doctor's profile picture"
            className="h-48 mx-auto mt-2 md:mt-0 object-contain"
            />
        </div>
        <div className="p-4 m-2 md:ml-20" style={{background: "linear-gradient(270deg, #FFFFFF 0%, #D8F3E6 100%)"}}>
          <div className="md:ml-20">
          <div className="uppercase tracking-wide text-lg text-orange-500 font-semibold">Dr. V. Vinay</div>
          <p className="block mt-1 text-base leading-tight font-medium text-[#39657D] border-[#858585] border-b-2 pb-2">
            MDS Conservative Dentist And <br/> Endodontist (Root Canal Specialist)
          </p>
          <p className="mt-2 text-[#858585]">Experience: 10 years</p>
          <div className="mt-2 flex items-center text-[#858585]">
          <svg width="18" height="26" viewBox="0 0 18 26" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 12.35C8.14752 12.35 7.32995 12.0076 6.72716 11.3981C6.12436 10.7886 5.78571 9.96195 5.78571 9.1C5.78571 8.23805 6.12436 7.4114 6.72716 6.8019C7.32995 6.19241 8.14752 5.85 9 5.85C9.85248 5.85 10.67 6.19241 11.2728 6.8019C11.8756 7.4114 12.2143 8.23805 12.2143 9.1C12.2143 9.5268 12.1311 9.94941 11.9696 10.3437C11.8081 10.738 11.5713 11.0963 11.2728 11.3981C10.9744 11.6999 10.62 11.9393 10.2301 12.1026C9.84008 12.2659 9.42211 12.35 9 12.35ZM9 0C6.61305 0 4.32387 0.958747 2.63604 2.66533C0.948211 4.37191 0 6.68653 0 9.1C0 15.925 9 26 9 26C9 26 18 15.925 18 9.1C18 6.68653 17.0518 4.37191 15.364 2.66533C13.6761 0.958747 11.3869 0 9 0Z" fill="#FF4B64"/>
</svg>

            <span className="pl-3">Hyderabad, Ts</span>
          </div>
          <div className="mt-4 flex flex-col sm:flex-row gap-2">
          <a href="/dr-vinay">
            <button className="px-4 py-1 border border-black text-[#858585] rounded-lg hover:bg-teal-50 transition duration-300 flex items-center justify-center">
              View Profile
              <svg className="ml-2" width="15" height="11" viewBox="0 0 15 11" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_356_7977)">
<g clip-path="url(#clip1_356_7977)">
<g clip-path="url(#clip2_356_7977)">
<path d="M14.8004 5.96267L10.0276 10.4627C9.89901 10.5798 9.72677 10.6446 9.54801 10.6431C9.36921 10.6416 9.19821 10.5741 9.07179 10.4549C8.9454 10.3356 8.8737 10.1744 8.87211 10.0059C8.87057 9.83729 8.93931 9.67491 9.06351 9.55367L12.6724 6.15102H0.681823C0.500996 6.15102 0.327569 6.08331 0.199702 5.96275C0.071835 5.84219 0 5.67869 0 5.50817C0 5.33768 0.071835 5.17418 0.199702 5.05362C0.327569 4.93306 0.500996 4.86531 0.681823 4.86531H12.6724L9.06351 1.46268C8.99837 1.40338 8.94643 1.33244 8.91069 1.25401C8.87499 1.17558 8.85617 1.09122 8.85536 1.00586C8.85459 0.920505 8.87181 0.835858 8.9061 0.756852C8.94039 0.677847 8.99104 0.606071 9.05503 0.545711C9.11906 0.485352 9.19517 0.437617 9.279 0.405293C9.36279 0.37297 9.45257 0.356705 9.54309 0.357446C9.63364 0.358188 9.72309 0.375923 9.80627 0.409614C9.88946 0.443306 9.96471 0.492279 10.0276 0.553679L14.8004 5.05367C14.9282 5.17422 15 5.33772 15 5.50817C15 5.67865 14.9282 5.84211 14.8004 5.96267Z" fill="#646464"/>
</g>
</g>
</g>
<defs>
<clipPath id="clip0_356_7977">
<rect width="15" height="11" fill="white"/>
</clipPath>
<clipPath id="clip1_356_7977">
<rect width="15" height="11" fill="white"/>
</clipPath>
<clipPath id="clip2_356_7977">
<rect width="15" height="10.2857" fill="white" transform="translate(0 0.357422)"/>
</clipPath>
</defs>
</svg>

            </button>
            </a>
            <a href="/bookappointment">
            <button className="px-4 py-1 bg-highlight font-medium text-white rounded-lg transition duration-300 flex items-center justify-center">
              Make An Appointment
              <svg className="ml-2" width="15" height="11" viewBox="0 0 15 11" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_356_7973)">
<g clip-path="url(#clip1_356_7973)">
<g clip-path="url(#clip2_356_7973)">
<path d="M14.8004 5.96267L10.0276 10.4627C9.89901 10.5798 9.72677 10.6446 9.54801 10.6431C9.36921 10.6416 9.19821 10.5741 9.07179 10.4549C8.9454 10.3356 8.8737 10.1744 8.87211 10.0059C8.87057 9.83729 8.93931 9.67491 9.06351 9.55367L12.6724 6.15102H0.681823C0.500996 6.15102 0.327569 6.08331 0.199702 5.96275C0.071835 5.84219 0 5.67869 0 5.50817C0 5.33768 0.071835 5.17418 0.199702 5.05362C0.327569 4.93306 0.500996 4.86531 0.681823 4.86531H12.6724L9.06351 1.46268C8.99837 1.40338 8.94643 1.33244 8.91069 1.25401C8.87499 1.17558 8.85617 1.09122 8.85536 1.00586C8.85459 0.920505 8.87181 0.835858 8.9061 0.756852C8.94039 0.677847 8.99104 0.606071 9.05503 0.545711C9.11906 0.485352 9.19517 0.437617 9.279 0.405293C9.36279 0.37297 9.45257 0.356705 9.54309 0.357446C9.63364 0.358188 9.72309 0.375923 9.80627 0.409614C9.88946 0.443306 9.96471 0.492279 10.0276 0.553679L14.8004 5.05367C14.9282 5.17422 15 5.33772 15 5.50817C15 5.67865 14.9282 5.84211 14.8004 5.96267Z" fill="white"/>
</g>
</g>
</g>
<defs>
<clipPath id="clip0_356_7973">
<rect width="15" height="11" fill="white"/>
</clipPath>
<clipPath id="clip1_356_7973">
<rect width="15" height="11" fill="white"/>
</clipPath>
<clipPath id="clip2_356_7973">
<rect width="15" height="10.2857" fill="white" transform="translate(0 0.357422)"/>
</clipPath>
</defs>
</svg>

            </button>
            </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className=" mx-auto bg-white rounded-xl shadow-blog overflow-hidden lg:my-10 mr-4">
      <div className="md:flex relative">
        <div className=" md:shrink-0 md:absolute md:top-1/2 md:-translate-y-1/2 md:transform">
          <img
            src={kalyanicard.src}
            alt="Doctor's profile picture"
            className="h-48 mx-auto mt-2 md:mt-0"
          />
        </div>
        <div className="p-4 m-2 md:ml-20" style={{background: "linear-gradient(270deg, #FFFFFF 0%, #D8F3E6 100%)"}}>
          <div className="md:ml-20">
          <div className="uppercase tracking-wide text-lg text-orange-500 font-semibold">Dr. S.Kalyani Prapurna</div>
          <p className="block mt-1 text-base leading-tight font-medium text-[#39657D] border-[#858585] border-b-2 pb-2">
          MDS MOI Periodontist and Implantologist <br/> (Laser And Cosmetic Gum Surgeon)
          </p>
          <p className="mt-2 text-[#858585]">Experience: 10 years</p>
          <div className="mt-2 flex items-center text-[#858585]">
          <svg width="18" height="26" viewBox="0 0 18 26" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 12.35C8.14752 12.35 7.32995 12.0076 6.72716 11.3981C6.12436 10.7886 5.78571 9.96195 5.78571 9.1C5.78571 8.23805 6.12436 7.4114 6.72716 6.8019C7.32995 6.19241 8.14752 5.85 9 5.85C9.85248 5.85 10.67 6.19241 11.2728 6.8019C11.8756 7.4114 12.2143 8.23805 12.2143 9.1C12.2143 9.5268 12.1311 9.94941 11.9696 10.3437C11.8081 10.738 11.5713 11.0963 11.2728 11.3981C10.9744 11.6999 10.62 11.9393 10.2301 12.1026C9.84008 12.2659 9.42211 12.35 9 12.35ZM9 0C6.61305 0 4.32387 0.958747 2.63604 2.66533C0.948211 4.37191 0 6.68653 0 9.1C0 15.925 9 26 9 26C9 26 18 15.925 18 9.1C18 6.68653 17.0518 4.37191 15.364 2.66533C13.6761 0.958747 11.3869 0 9 0Z" fill="#FF4B64"/>
</svg>

            <span className="pl-3">Hyderabad, Ts</span>
          </div>
          <div className="mt-4 flex flex-col sm:flex-row gap-2">
            <a href="/kalyani-prapurna">
            <button className="px-4 py-1 border border-black  text-[#858585] rounded-lg hover:bg-teal-50 transition duration-300 flex items-center justify-center">
              View Profile
              <svg className="ml-2" width="15" height="11" viewBox="0 0 15 11" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_356_7977)">
<g clip-path="url(#clip1_356_7977)">
<g clip-path="url(#clip2_356_7977)">
<path d="M14.8004 5.96267L10.0276 10.4627C9.89901 10.5798 9.72677 10.6446 9.54801 10.6431C9.36921 10.6416 9.19821 10.5741 9.07179 10.4549C8.9454 10.3356 8.8737 10.1744 8.87211 10.0059C8.87057 9.83729 8.93931 9.67491 9.06351 9.55367L12.6724 6.15102H0.681823C0.500996 6.15102 0.327569 6.08331 0.199702 5.96275C0.071835 5.84219 0 5.67869 0 5.50817C0 5.33768 0.071835 5.17418 0.199702 5.05362C0.327569 4.93306 0.500996 4.86531 0.681823 4.86531H12.6724L9.06351 1.46268C8.99837 1.40338 8.94643 1.33244 8.91069 1.25401C8.87499 1.17558 8.85617 1.09122 8.85536 1.00586C8.85459 0.920505 8.87181 0.835858 8.9061 0.756852C8.94039 0.677847 8.99104 0.606071 9.05503 0.545711C9.11906 0.485352 9.19517 0.437617 9.279 0.405293C9.36279 0.37297 9.45257 0.356705 9.54309 0.357446C9.63364 0.358188 9.72309 0.375923 9.80627 0.409614C9.88946 0.443306 9.96471 0.492279 10.0276 0.553679L14.8004 5.05367C14.9282 5.17422 15 5.33772 15 5.50817C15 5.67865 14.9282 5.84211 14.8004 5.96267Z" fill="#646464"/>
</g>
</g>
</g>
<defs>
<clipPath id="clip0_356_7977">
<rect width="15" height="11" fill="white"/>
</clipPath>
<clipPath id="clip1_356_7977">
<rect width="15" height="11" fill="white"/>
</clipPath>
<clipPath id="clip2_356_7977">
<rect width="15" height="10.2857" fill="white" transform="translate(0 0.357422)"/>
</clipPath>
</defs>
</svg>

            </button>
            </a>
            <a href="/bookappointment">
            <button className="px-4 py-1 bg-highlight font-medium text-white rounded-lg transition duration-300 flex items-center justify-center">
              Make An Appointment
              <svg className="ml-2" width="15" height="11" viewBox="0 0 15 11" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_356_7973)">
<g clip-path="url(#clip1_356_7973)">
<g clip-path="url(#clip2_356_7973)">
<path d="M14.8004 5.96267L10.0276 10.4627C9.89901 10.5798 9.72677 10.6446 9.54801 10.6431C9.36921 10.6416 9.19821 10.5741 9.07179 10.4549C8.9454 10.3356 8.8737 10.1744 8.87211 10.0059C8.87057 9.83729 8.93931 9.67491 9.06351 9.55367L12.6724 6.15102H0.681823C0.500996 6.15102 0.327569 6.08331 0.199702 5.96275C0.071835 5.84219 0 5.67869 0 5.50817C0 5.33768 0.071835 5.17418 0.199702 5.05362C0.327569 4.93306 0.500996 4.86531 0.681823 4.86531H12.6724L9.06351 1.46268C8.99837 1.40338 8.94643 1.33244 8.91069 1.25401C8.87499 1.17558 8.85617 1.09122 8.85536 1.00586C8.85459 0.920505 8.87181 0.835858 8.9061 0.756852C8.94039 0.677847 8.99104 0.606071 9.05503 0.545711C9.11906 0.485352 9.19517 0.437617 9.279 0.405293C9.36279 0.37297 9.45257 0.356705 9.54309 0.357446C9.63364 0.358188 9.72309 0.375923 9.80627 0.409614C9.88946 0.443306 9.96471 0.492279 10.0276 0.553679L14.8004 5.05367C14.9282 5.17422 15 5.33772 15 5.50817C15 5.67865 14.9282 5.84211 14.8004 5.96267Z" fill="white"/>
</g>
</g>
</g>
<defs>
<clipPath id="clip0_356_7973">
<rect width="15" height="11" fill="white"/>
</clipPath>
<clipPath id="clip1_356_7973">
<rect width="15" height="11" fill="white"/>
</clipPath>
<clipPath id="clip2_356_7973">
<rect width="15" height="10.2857" fill="white" transform="translate(0 0.357422)"/>
</clipPath>
</defs>
</svg>

            </button>
</a>
            </div>
          </div>
        </div>
      </div>
    </div>


    </div>
    </div>
    </div>


      <NewAppointments/>

      <section style={{ backgroundImage: `url(${bgdots.src})`}} >
        <OurClinic/>
        <div class="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 container max-w-7xl mobile-gap-x">
  <img src={clinictimings.src} alt="clinic timings" class="w-full h-auto"/>
  <img src={paymentmode.src} alt="payment mode" class="w-full h-auto"/>
  <img src={bookappointment.src} alt="book appointment" class="w-full h-auto"/>
  <img src={patientsafety.src} alt="patient safety" class="w-full h-auto"/>
  <img src={googlereviews.src} alt="google reviews" class="w-full h-auto"/>
</div>
      </section>

      <section style={{ backgroundImage: `url(${supportbg.src})`}}>
        <div className="container max-w-7xl mobile-gap-x pb-10 my-10">

        <p className="text-white text-center text-lg font-medium py-5">
        HYDERABAD&apos;S BEST DENTAL CLINICS
        </p>
        <div class="flex flex-col md:flex-row justify-center items-center">
  <img src={dentists.src} alt="dentists" class="w-[200px] h-[200px]"/>
  <img src={experience.src} alt="experience" class="w-[200px] h-[200px] mx-10 my-10 md:my-0"/>
  <img src={support.src} alt="support" class="w-[200px] h-[200px]"/>
</div>

</div>
      </section>


      <section  style={{ backgroundImage: `url(${bgdots.src})`}}>
        <CallUs/>
      </section>

      <div>
        <ServicesSection/>
      </div>


      <div className="mb-20">
        <AppointmentSection />
      </div>


    
    </div>
  );
};
export default BestDentalHospital;






export  function ProfileCard({ name, qualification, experience, location, imageUrl } = {
  name: "Dr. V. Vinay",
  qualification: "MDS Conservative Dentist And Endodontist (Root Canal Specialist)",
  experience: 10,
  location: "Hyderabad, TS",
  imageUrl: "/placeholder.svg?height=100&width=100"
}) {
  return (
    <div className="max-w-md mx-auto bg-white rounded-lg overflow-hidden shadow-lg">
      <div className="relative">
        <div className="absolute top-0 left-0 w-16 h-1 bg-teal-500"></div>
        <div className="absolute bottom-0 left-0 w-1 h-16 bg-teal-500"></div>
      </div>
      <div className="px-6 py-4">
        <div className="flex items-center">
          <Image
            className="w-24 h-24 rounded-full mr-4"
            src={imageUrl}
            alt={name}
            width={96}
            height={96}
          />
          <div>
            <h2 className="text-xl font-bold text-orange-500">{name}</h2>
            <p className="text-gray-600 text-sm">{qualification}</p>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-gray-600 text-sm">Experience: {experience} years</p>
          <div className="flex items-center mt-2 text-gray-600 text-sm">
            <span>{location}</span>
          </div>
        </div>
        <div className="mt-6 flex space-x-4">
          <button className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            View Profile
          </button>
          <button className="flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-teal-600 hover:bg-teal-700">
            Make An Appointment
          </button>
        </div>
      </div>
    </div>
  )
}