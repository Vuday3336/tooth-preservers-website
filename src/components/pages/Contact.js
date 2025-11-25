"use client"
import {  useEffect, useState } from "react";


import banner from "../../assets/images/banners/contact.png";
import contact_form from "../../assets/images/banners/contact_form.png";

import doctor from "../../assets/images/contact-doctor.png";
import BreadCrumb from "../common/BreadCrumb";
import { doctorsList, getourtreatments, googleMapUrl, specialities } from "@/services/api";
import { handleFormSubmit, handleInpChange } from "../common/EnquireFormHandle";
import SocialIcons from "../header/SocialIcons";
import aboutBg from "../../assets/images/landing/bgdots.png";


function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}
export default function Contact() {
  const breadCrumb = [
    { href: "/contact", title: "Contact Us" },
  ];
  const [formData, setFormData] = useState({
    name: "",
    doctor: "",
    email: "",
    phonenumber: "",
    date: "",
    datetime: "",
    message: "",
    speciality:""
  });

  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch data from the API
        let fetchourtreatments = await getourtreatments("","","&fields[]=id&fields[]=name");
        // Set the fetched data to state
        setServices(fetchourtreatments.data);
      } catch (error) {
        // Handle errors if any
        console.error('Error fetching treatments:', error);
      }
    };

    fetchData();
  }, []); // The empty dependency array ensures this runs once on mount

  const handleChange = (e) => {
    handleInpChange(e, formData, setFormData);
  };

  const handleSpecialityChange = (e) => {
    const spec = Number(e.target.value);
    setFormData({
      ...formData,
      speciality: {key:e.target.value,"collection":"our_treatments"}
    })
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    const phoneNumberPattern = /^[0-9]{10}$/; // Simple pattern for a 10-digit phone number

    if (!phoneNumberPattern.test(formData.phonenumber)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    handleFormSubmit(e, formData);

    // Clear form after submission
    setFormData({
      name: "",
      doctor: "",
      email: "",
      phonenumber: "",
      date: "",
      datetime: "",
      message: "",
      speciality: ''
    });
  };
  return (
    <div style={{ backgroundImage: `url(${aboutBg.src})` }}>
      <div className="md:mt-24 lg:mt-24 lg:pt-10 xl:mt-24 ">
        <img src={banner.src} className="w-full " />
      </div>
      <div>
        <BreadCrumb linkData={breadCrumb} />
      </div>
      <div className="mobile-gap-x flex flex-col lg:flex-row w-full max-w-5xl m-auto my-20 lg:my-20">
      <div className="w-full lg:w-[60%] h-64 md:h-[500px]  bg-gray-300">
        <div className="w-full h-full  flex items-center justify-center text-gray-500">
        <iframe src={googleMapUrl}
          className="w-full h-full" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
     </div>
      </div>
      <div className="w-full lg:w-[40%] mt-4 md:mt-0 lg:mx-8 p-8 flex flex-col justify-between shadow-md">
        <div>
          <p>Contact</p>
          <h2 className="text-2xl lg:text-3xl font-normal mb-4 border-b-2 border-[#21C06366] pb-4 ">Contact Us</h2>
          <p className="mb-10"> Reach out to us for any inquiries or support.
          
            Our dedicated team is here to assist you with all your healthcare needs.
          </p>
          <div className="space-y-4">
            <p className="flex items-start">
              <svg className="w-10  h-10 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              1-13/2, 2nd Floor, Gachibowli Rd, Above ICICI Bank, P Janardhan Reddy Nagar, Gachibowli, Hyderabad
            </p>
            <p className="flex items-center">
              <svg className="w-5 h-5 mr-2 " fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
             <a href="tel:+917207271198">+91 72072 71198</a> 
            </p>
            <p className="flex items-center border-b-2 border-[#21C06366] pb-10 ">
              <svg className="w-5 h-5 mr-2 " fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
             <a href="mailto:toothpreservers@gmail.com">toothpreservers@gmail.com</a> 
            </p>
          
          </div>
        </div>
        <div >
        <div className="flex justify-start pl-4 pt-4">
         <SocialIcons color={"black"}/>

              </div>
        </div>
      </div>
    </div>
      <div>
        <img src={contact_form.src}/>
      </div>
      <div className="mx-5">
      <div className="container max-w-5xl bg-white m-auto top-[-40px] md:top-[-50px] lg:top-[-80px]  my-6 p-10 rounded shadow relative bottom-0 ">
        
        <div className="">
        <p>Talk to us</p>

          <h3 className="text-xl lg:text-2xl font-medium  mb-8 border-b-2 border-[#21C06366] pb-2 ">
          Let&apos;s Talk to Us
          </h3>
          <div>
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-12"
            >
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <div>
                    <input
                      required
                      placeholder="Name"
                      type="text"
                      name="name"
                      id="first-name"
                      autoComplete="given-name"
                      className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-gray-300 placeholder:text-gray-400 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div>
                  <input
                    required
                    placeholder="Phone Number"
                    type="tel"
                    name="phonenumber"
                    id="phone-number"
                    autoComplete="tel"
                    className="block w-full rounded-md border-0  py-2 px-3.5 text-gray-900 shadow-sm ring-1 ring-gray-300 placeholder:text-gray-400 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <div>
                    <input
                      placeholder="Email"
                      type="email"
                      name="email"
                      id="email"
                      autoComplete="email"
                      className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-gray-300 placeholder:text-gray-400 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div>
                  <div>
                    {/* <label for="speciality" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Select an option</label> */}
                    <select
                      name="speciality"
                      required
                      onChange={handleSpecialityChange}
                      id="speciality"
                      className="ring-1 border-0 ring-gray-300 text-gray-900 text-sm rounded-lg  block w-full p-2.5 placeholder:text-gray-400 dark:border-gray-600 dark:placeholder-gray-400  focus:ring-indigo-600 bg-white"
                    >
                      <option value="">-Select Speciality-</option>
                      {
                        services?.map((spec, index) => (
                          <option className="text-black" value={spec?.id} key={spec?.id}> {spec.name}</option>
                        ))
                      }
                    </select>
                  </div>
                </div>
                <div>
                  <div>
                    <select
                      name="doctor"
                      required
                      id="doctor"
                      className="bg-white border-0 ring-gray-300 ring-1 text-gray-900 text-sm rounded-lg block w-full p-2.5 placeholder:text-gray-400 dark:border-gray-600 dark:placeholder-gray-400   focus:ring-indigo-600"
                      onChange={handleChange}
                    >
                      <option value="">-Select Doctor-</option>
                      {doctorsList?.map((doctor) => {
                        return (
                          <option key={doctor?.value} value={doctor?.value}>
                            {doctor.name}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <div>
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-gray-300 placeholder:text-gray-400 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
                      onChange={handleChange}
                      defaultValue={""}
                      placeholder="message"
                    />
                  </div>
                </div>
              </div>
              <div className="mt-5 flex justify-center">
                <button className="rounded-full bg-[#29B473] block px-20 py-2.5 text-center font-medium text-white shadow-sm  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      </div>
      {/* <div>
        <iframe src={googleMapUrl}
          className="w-full h-[600px]" allowfullscreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
      </div> */}
    </div>
  );
}



