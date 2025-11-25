import React, { useState } from "react";
import {
  IconBrandInstagram,
  IconBrandTwitterFilled,
  IconBrandFacebookFilled,
  IconPlus,
} from "@tabler/icons-react";

import linkedin from "../../assets/images/icons/linkedin.png";
import youtube from "../../assets/images/icons/youtube.png";
import logo from "../../assets/images/logo.png";
import Image from "next/image";
import { handleFormSubmit, handleInpChange } from "../common/EnquireFormHandle";

const inputData = [
  {
    type: "text",
    placeholder: "Name",
    required: true,
    value: "name",
    name: "name",
  },
  {
    type: "tel",
    placeholder: "Phone Number",
    required: true,
    value: "phonenumber",
    name: "phonenumber",
  },
  {
    type: "email",
    placeholder: "Email ID",
    value: "email",
    name: "email",
  },
];

const FooterContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    doctor: "",
    email: "",
    phonenumber: "",
    date: "",
    datetime: "",
    message: "",
  });

  const handleChange = (e) => {
    handleInpChange(e, formData, setFormData);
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
    });
  };

  return (
    <div className="flex items-center justify-center" id="footerContact">
      <div className="bg-white rounded-xl p-4 py-8 shadow-lg w-full max-w-md">
        <h1 className="text-4xl font-semibold text-center text-black">
          Contact <span className="text-highlight">us</span>
        </h1>
        <p className="text-center text-gray-600">Let&apos;s get in touch!</p>
        <form className="space-y-6 text-black" onSubmit={handleSubmit}>
          {inputData.map((input, index) => (
            <input
              key={index}
              type={input.type}
              placeholder={input.placeholder}
              required={input.required}
              value={formData[input.value]}
              name={input.name}
              className="w-full border-b border-gray-300 p-2 outline-none focus:border-black"
              onChange={handleChange}
              min={input.min}
              id={input.id}
            />
          ))}
          <textarea
            onChange={handleChange}
            name="message"
            value={formData.message}
            placeholder="Write Your Enquiry"
            className="w-full border border-gray-300 p-2 outline-none h-[70px] focus:border-black rounded"
          ></textarea>
          <button className="bg-highlight rounded-full flex p-0.5 min-h-[40px] items-center font-medium mx-auto">
            <IconPlus className="bg-white text-black rounded-full h-[38px] w-[38px] p-2" />
            <span className="text-white px-2">Submit</span>
          </button>
        </form>
        <div className="flex justify-center">
          <img src={logo.src} alt="Sri Swastha Logo" className="h-16" />
        </div>
        <div className="flex justify-center space-x-4">
          <a
            target="_blank"
            href="https://www.facebook.com/profile.php?id=61561366373070"
            className="text-white bg-black hover:bg-highlight rounded-full w-[40px] h-[40px] flex justify-center items-center"
          >
            <IconBrandFacebookFilled stroke={0.5} size={24} />
          </a>
          <a
            target="_blank"
            href="https://www.instagram.com/sriswasthaclinics/"
            className="text-black w-[40px] h-[40px] hover:bg-highlight hover:text-white rounded-full flex justify-center items-center"
          >
            <IconBrandInstagram size={24} />
          </a>
          <a
            target="_blank"
            href="https://x.com/sriswastha"
            className="bg-black text-white rounded-full w-[40px] hover:bg-highlight h-[40px] flex justify-center items-center"
          >
            <IconBrandTwitterFilled size={24} />
          </a>
          <a
            target="_blank"
            href="https://www.linkedin.com/company/sri-swastha-ent-and-gastro-liver-clinics/"
            className="text-white hover:text-gray-900 rounded-full hover:bg-highlight w-[40px] h-[40px] flex justify-center items-center"
          >
            <Image src={linkedin} width={20} height={15} />
          </a>
          <a
            target="_blank"
            href="https://www.youtube.com/channel/UCU1GzDFIK4do3CDS_A-KaMw"
            className="bg-black hover:text-gray-900 rounded-full hover:bg-highlight w-[40px] h-[40px] flex justify-center items-center"
          >
            <Image src={youtube} width={20} height={15} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default FooterContactForm;
